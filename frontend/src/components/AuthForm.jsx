import React from "react";
import { Link } from "react-router-dom";

const AuthForm = ({
  badge,
  title,
  subtitle,
  fields,
  primaryAction,
  helperText,
  helperLinkText,
  helperHref,
  onClickFunc,
  highlightTitle,
  highlightTagline,
  bullets = [],
}) => {
  return (
    <div className="auth-page">
      {/* <section className="auth-hero" aria-label="brand highlight">
        {badge ? <span className="hero-hint">{badge}</span> : null}
        <div>
          <h2>{highlightTitle}</h2>
          <p>{highlightTagline}</p>
        </div>
        {bullets.length ? (
          <ul className="bullet-list">
            {bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
      </section> */}

      <section className="auth-card" aria-label="authentication form">
        <div className="auth-heading">
          <span className="pill">{badge}</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>

        <form className="auth-form" onSubmit={onClickFunc}>
          {fields.map((field) => (
            <div className="field" key={field.name}>
              <label htmlFor={field.name}>{field.label}</label>
              <input
                className="input"
                id={field.name}
                name={field.name}
                type={field.type}
                inputMode={field.inputMode}
                autoComplete={field.autoComplete}
                placeholder={field.placeholder}
                required={field.required}
              />
            </div>
          ))}

          <button className="btn-primary" type="submit">
            {primaryAction}
          </button>
        </form>

        <div className="auth-footer">
          <span>{helperText}</span>{" "}
          <Link to={helperHref}>{helperLinkText}</Link>
        </div>
      </section>
    </div>
  );
};

export default AuthForm;
