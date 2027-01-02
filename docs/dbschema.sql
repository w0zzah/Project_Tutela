CREATE SCHEMA app;
CREATE SCHEMA security;

CREATE TABLE app.users (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    entra_object_id uuid NOT NULL UNIQUE,
    email           text NOT NULL,
    display_name    text NOT NULL,
    created_at      timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE app.businesses (
    id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_user_id uuid NOT NULL REFERENCES app.users (id),
    -- the only link to the security schema
    security_ref  uuid NOT NULL UNIQUE DEFAULT gen_random_uuid(),
    name          text NOT NULL,
    industry      text,
    size_band     text NOT NULL CHECK (size_band IN ('1-5', '6-19', '20-49', '50+')),
    created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE app.assignments (
    id            bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    consultant_id uuid NOT NULL REFERENCES app.users (id),
    business_id   uuid NOT NULL REFERENCES app.businesses (id),
    assigned_at   timestamptz NOT NULL DEFAULT now(),
    ended_at      timestamptz,
    CHECK (ended_at IS NULL OR ended_at >= assigned_at)
);

CREATE UNIQUE INDEX one_active_assignment
    ON app.assignments (consultant_id, business_id) WHERE ended_at IS NULL;

CREATE TABLE app.sessions (
    token_hash bytea PRIMARY KEY,
    user_id    uuid NOT NULL REFERENCES app.users (id) ON DELETE CASCADE,
    -- copied from the Entra token at sign-in; Entra stays the source of truth
    role       text NOT NULL CHECK (role IN ('client', 'consultant', 'admin')),
    created_at timestamptz NOT NULL DEFAULT now(),
    expires_at timestamptz NOT NULL
);
CREATE INDEX ON app.sessions (user_id);

CREATE TABLE app.messages (
    id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    business_id uuid NOT NULL REFERENCES app.businesses (id),
    sender_id   uuid NOT NULL REFERENCES app.users (id),
    body        text NOT NULL CHECK (char_length(body) BETWEEN 1 AND 4000),
    sent_at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ON app.messages (business_id, sent_at);

CREATE TABLE app.audit_log (
    id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id     uuid REFERENCES app.users (id),  -- null for system events
    action      text NOT NULL,
    business_id uuid REFERENCES app.businesses (id),
    created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ON app.audit_log (business_id, created_at);

-- A question's identity stays the same; its wording is versioned
CREATE TABLE security.questions (
    id   integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    code text NOT NULL UNIQUE
);

CREATE TABLE security.question_versions (
    id             integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    question_id    integer NOT NULL REFERENCES security.questions (id),
    version        integer NOT NULL,
    framework_area text NOT NULL,
    prompt         text NOT NULL,
    UNIQUE (question_id, version)
);

CREATE TABLE security.question_options (
    id                  integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    question_version_id integer NOT NULL REFERENCES security.question_versions (id),
    label               text NOT NULL,
    score               smallint NOT NULL CHECK (score >= 0),
    next_step           text,
    UNIQUE (id, question_version_id)
);

CREATE TABLE security.assessments (
    id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    business_ref uuid NOT NULL REFERENCES app.businesses (security_ref),
    started_at   timestamptz NOT NULL DEFAULT now(),
    submitted_at timestamptz,
    score        smallint CHECK (score BETWEEN 0 AND 100)
);
CREATE INDEX ON security.assessments (business_ref, submitted_at);

CREATE TABLE security.answers (
    assessment_id       uuid NOT NULL REFERENCES security.assessments (id) ON DELETE CASCADE,
    question_version_id integer NOT NULL,
    option_id           integer NOT NULL,
    PRIMARY KEY (assessment_id, question_version_id),
    -- the chosen option must belong to the question being answered
    FOREIGN KEY (option_id, question_version_id)
        REFERENCES security.question_options (id, question_version_id)
);