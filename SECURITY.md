# Security Policy

---

## Secrets & Credentials

### Never Do This
- Never put API keys, passwords, tokens, secrets, or credentials in code files
- Never put secrets in comments, logs, console output, or error messages
- Never commit `.env`, `.env.local`, or similar files to version control
- Never commit state files with secrets (Terraform, CloudFormation, etc.)

### Always Do This

**Local Development:**
- Create `.env` file with real secrets (add to `.gitignore`)
- Create `.env.example` with placeholder names — no real values
- Load `.env` in code (dotenv library, environment variables, or config loaders)

**Environment Variables:**
- Use environment variables for all sensitive data in code
- Each environment (dev, staging, prod) has its own secrets store
- CI/CD: store secrets in platform vaults (GitHub Secrets, Azure DevOps, etc.) — never in YAML

**Cloud Vaults:**
- Use cloud provider secret management (Azure Key Vault, AWS Secrets Manager, etc.)
- Access vaults with managed identities — never hardcoded credentials
- Fetch secrets at runtime, never cache them

**Rotation & Lifecycle:**
- Rotate secrets regularly (keys, tokens, connection strings)
- Track secret versions in vault
- Remove old/unused secrets

---

## Access Control

- **Principle of Least Privilege:** Every user and service has only the permissions they need
- **RBAC:** Use role-based access control on all resources
- **Time-Limited Access:** Use temporary credentials, short-lived tokens when possible
- **Audit Logging:** Log all access to sensitive resources

---

## Encryption

**In Transit:**
- All network communication over HTTPS/TLS
- No unencrypted credentials over network

**At Rest:**
- Sensitive data encrypted with AES-256 or better
- Keys stored separately from encrypted data
- Database encryption enabled

---

## Network Security

- Use firewalls and network policies to restrict access
- Private endpoints for internal services
- VPN or bastion hosts for admin access
- Regular network security audits

---

## Data Protection

- Regular backups with encryption
- Backup tested for recoverability
- Data retention policies defined and enforced
- GDPR/compliance requirements identified and met

---

## Incident Response

- Know who to contact if a security issue is discovered
- Have a plan for revoking compromised credentials
- Document lessons learned from incidents
- Post-mortem process for security failures

---

## Compliance & Auditing

- [List relevant standards: HIPAA, PCI-DSS, SOC 2, GDPR, etc.]
- Regular security audits and penetration testing
- Dependency scanning for vulnerabilities
- Code review process includes security checks
