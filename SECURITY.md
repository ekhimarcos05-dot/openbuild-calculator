# Security

The application has no server-side accounts or API keys. Treat exported backups and PDFs as potentially private because they contain user-entered project information.

Report vulnerabilities through the repository's private vulnerability reporting feature if available. If unavailable, open an issue asking for a private reporting channel without publishing exploit details or sensitive information. Do not post customer records or credentials.

Keep the app served over HTTPS in production. Review any future dependencies, external requests or storage changes carefully. Imported names are escaped before HTML rendering. JSON imports are size-limited and validated; unknown properties are discarded.
