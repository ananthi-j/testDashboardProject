export default[
{
"test_id": "NFT-001",
"test_name": "User Deletion – Bulk",
"status": "Passed",
"environment": "Staging",
"region": "US-East",
"timestamp": "2025-07-15T10:45:00Z",
"duration_ms": 1350,
"triggered_by": "alice@example.com",
"logs": "Bulk user deletion started...\nAll records removed successfully.",
"steps": [
{ "step": "Send delete request", "status": "Success" },
{ "step": "DB cleanup", "status": "Success" },
{ "step": "Audit log write", "status": "Success" }
]
},
{
"test_id": "NFT-002",
"test_name": "User Creation – API",
"status": "Failed",
"environment": "Production",
"region": "EU-West",
"timestamp": "2025-07-15T11:00:00Z",
"duration_ms": 2200,
"triggered_by": "bob@example.com",
"logs": "Failed to insert user record.\nDuplicate email error.",
"steps": [
{ "step": "Input validation", "status": "Success" },
{ "step": "Insert into DB", "status": "Failed" }
]
},
{
"test_id": "NFT-003",
"test_name": "Login Rate Limit",
"status": "Passed",
"environment": "Staging",
"region": "US-West",
"timestamp": "2025-07-15T11:15:00Z",
"duration_ms": 980,
"triggered_by": "carol@example.com",
"logs": "Rate limit enforced after 5 attempts.",
"steps": [
{ "step": "Simulate 5 login attempts", "status": "Success" },
{ "step": "Expect 429 response", "status": "Success" }
]
},
{
"test_id": "NFT-004",
"test_name": "Forgot Password",
"status": "Passed",
"environment": "Production",
"region": "Asia-Pacific",
"timestamp": "2025-07-15T11:30:00Z",
"duration_ms": 1420,
"triggered_by": "david@example.com",
"logs": "Reset link sent successfully.",
"steps": [
{ "step": "Request reset", "status": "Success" },
{ "step": "Send email", "status": "Success" }
]
},
{
"test_id": "NFT-005",
"test_name": "Session Timeout",
"status": "In Progress",
"environment": "Staging",
"region": "EU-Central",
"timestamp": "2025-07-15T11:45:00Z",
"duration_ms": 0,
"triggered_by": "emma@example.com",
"logs": "Waiting for session expiration...",
"steps": []
},
{
"test_id": "NFT-006",
"test_name": "Payment Gateway - Timeout Handling",
"status": "Failed",
"environment": "Production",
"region": "US-East",
"timestamp": "2025-07-15T12:00:00Z",
"duration_ms": 3100,
"triggered_by": "frank@example.com",
"logs": "Timeout after 3s waiting for Stripe response.",
"steps": [
{ "step": "Initiate payment", "status": "Success" },
{ "step": "Wait for gateway", "status": "Failed" }
]
},
{
"test_id": "NFT-007",
"test_name": "RBAC - Admin, guest",
"status": "Passed",
"environment": "Staging",
"region": "US-East",
"timestamp": "2025-07-15T12:15:00Z",
"duration_ms": 780,
"triggered_by": "grace@example.com",
"logs": "All admin privileges correctly restricted.",
"steps": [
{ "step": "Login as admin", "status": "Success" },
{ "step": "Access control panel", "status": "Success" },
{ "step": "Try restricted endpoint", "status": "Blocked" }
]
},
{
"test_id": "NFT-008",
"test_name": "Multi-factor Auth (MFA)",
"status": "Passed",
"environment": "Production",
"region": "US-West",
"timestamp": "2025-07-15T12:30:00Z",
"duration_ms": 1650,
"triggered_by": "hannah@example.com",
"logs": "MFA token validated successfully.",
"steps": [
{ "step": "Login with username/password", "status": "Success" },
{ "step": "Enter MFA token", "status": "Success" }
]
},
{
"test_id": "NFT-009",
"test_name": "Audit Logging – User Events",
"status": "Skipped",
"environment": "Staging",
"region": "EU-West",
"timestamp": "2025-07-15T12:45:00Z",
"duration_ms": 0,
"triggered_by": "irene@example.com",
"logs": "Test skipped due to known issue with audit service.",
"steps": []
},
{
"test_id": "NFT-010",
"test_name": "Data Export – CSV Format",
"status": "Passed",
"environment": "Production",
"region": "Asia-Pacific",
"timestamp": "2025-07-15T13:00:00Z",
"duration_ms": 1250,
"triggered_by": "john@example.com",
"logs": "Exported 10,000 records to CSV.",
"steps": [
{ "step": "Trigger export", "status": "Success" },
{ "step": "Generate CSV", "status": "Success" },
{ "step": "Download link ready", "status": "Success" }
]
},
{
"test_id": "NFT-011",
"test_name": "User Deletion – Bulk",
"status": "Passed",
"environment": "Staging",
"region": "US-East",
"timestamp": "2025-07-15T10:45:00Z",
"duration_ms": 1350,
"triggered_by": "alice@example.com",
"logs": "Bulk user deletion started...\nAll records removed successfully.",
"steps": [
{ "step": "Send delete request", "status": "Success" },
{ "step": "DB cleanup", "status": "Success" },
{ "step": "Audit log write", "status": "Success" }
]
},
{
"test_id": "NFT-012",
"test_name": "User Creation – API",
"status": "Failed",
"environment": "Production",
"region": "EU-West",
"timestamp": "2025-07-15T11:00:00Z",
"duration_ms": 2200,
"triggered_by": "bob@example.com",
"logs": "Failed to insert user record.\nDuplicate email error.",
"steps": [
{ "step": "Input validation", "status": "Success" },
{ "step": "Insert into DB", "status": "Failed" }
]
},
{
"test_id": "NFT-013",
"test_name": "Login Rate Limit",
"status": "Passed",
"environment": "Staging",
"region": "US-West",
"timestamp": "2025-07-15T11:15:00Z",
"duration_ms": 980,
"triggered_by": "carol@example.com",
"logs": "Rate limit enforced after 5 attempts.",
"steps": [
{ "step": "Simulate 5 login attempts", "status": "Success" },
{ "step": "Expect 429 response", "status": "Success" }
]
},
{
"test_id": "NFT-014",
"test_name": "Forgot Password",
"status": "Passed",
"environment": "Production",
"region": "Asia-Pacific",
"timestamp": "2025-07-15T11:30:00Z",
"duration_ms": 1420,
"triggered_by": "david@example.com",
"logs": "Reset link sent successfully.",
"steps": [
{ "step": "Request reset", "status": "Success" },
{ "step": "Send email", "status": "Success" }
]
},
{
"test_id": "NFT-015",
"test_name": "Session Timeout",
"status": "In Progress",
"environment": "Staging",
"region": "EU-Central",
"timestamp": "2025-07-15T11:45:00Z",
"duration_ms": 0,
"triggered_by": "emma@example.com",
"logs": "Waiting for session expiration...",
"steps": []
},
{
"test_id": "NFT-016",
"test_name": "Payment Gateway - Timeout Handling",
"status": "Failed",
"environment": "Production",
"region": "US-East",
"timestamp": "2025-07-15T12:00:00Z",
"duration_ms": 3100,
"triggered_by": "frank@example.com",
"logs": "Timeout after 3s waiting for Stripe response.",
"steps": [
{ "step": "Initiate payment", "status": "Success" },
{ "step": "Wait for gateway", "status": "Failed" }
]
},
{
"test_id": "NFT-017",
"test_name": "RBAC - Admin, guest",
"status": "Passed",
"environment": "Staging",
"region": "US-East",
"timestamp": "2025-07-15T12:15:00Z",
"duration_ms": 780,
"triggered_by": "grace@example.com",
"logs": "All admin privileges correctly restricted.",
"steps": [
{ "step": "Login as admin", "status": "Success" },
{ "step": "Access control panel", "status": "Success" },
{ "step": "Try restricted endpoint", "status": "Blocked" }
]
},
{
"test_id": "NFT-018",
"test_name": "Multi-factor Auth (MFA)",
"status": "Passed",
"environment": "Production",
"region": "US-West",
"timestamp": "2025-07-15T12:30:00Z",
"duration_ms": 1650,
"triggered_by": "hannah@example.com",
"logs": "MFA token validated successfully.",
"steps": [
{ "step": "Login with username/password", "status": "Success" },
{ "step": "Enter MFA token", "status": "Success" }
]
},
{
"test_id": "NFT-019",
"test_name": "Audit Logging – User Events",
"status": "Skipped",
"environment": "Staging",
"region": "EU-West",
"timestamp": "2025-07-15T12:45:00Z",
"duration_ms": 0,
"triggered_by": "irene@example.com",
"logs": "Test skipped due to known issue with audit service.",
"steps": []
},
{
"test_id": "NFT-020",
"test_name": "Data Export – CSV Format",
"status": "Passed",
"environment": "Production",
"region": "Asia-Pacific",
"timestamp": "2025-07-15T13:00:00Z",
"duration_ms": 1250,
"triggered_by": "john@example.com",
"logs": "Exported 10,000 records to CSV.",
"steps": [
{ "step": "Trigger export", "status": "Success" },
{ "step": "Generate CSV", "status": "Success" },
{ "step": "Download link ready", "status": "Success" }
]
},
    {
      "test_id": "NFT-021",
      "test_name": "User Profile Update – API",
      "status": "Passed",
      "environment": "Staging",
      "region": "US-East",
      "timestamp": "2025-07-15T13:15:00Z",
      "duration_ms": 890,
      "triggered_by": "alice@example.com",
      "logs": "Profile updated successfully.",
      "steps": [
        { "step": "Validate input", "status": "Success" },
        { "step": "Update DB", "status": "Success" }
      ]
    },
    {
      "test_id": "NFT-022",
      "test_name": "Subscription Cancel – API",
      "status": "Failed",
      "environment": "Production",
      "region": "EU-West",
      "timestamp": "2025-07-15T13:30:00Z",
      "duration_ms": 2040,
      "triggered_by": "bob@example.com",
      "logs": "Failed to cancel due to payment service error.",
      "steps": [
        { "step": "Validate token", "status": "Success" },
        { "step": "Notify payment provider", "status": "Failed" }
      ]
    },
    {
      "test_id": "NFT-023",
      "test_name": "API Throttling",
      "status": "Passed",
      "environment": "Staging",
      "region": "US-West",
      "timestamp": "2025-07-15T13:45:00Z",
      "duration_ms": 760,
      "triggered_by": "carol@example.com",
      "logs": "Throttling enforced correctly after limit.",
      "steps": [
        { "step": "Send burst traffic", "status": "Success" },
        { "step": "Expect 429 responses", "status": "Success" }
      ]
    },
    {
      "test_id": "NFT-024",
      "test_name": "Email Change Request",
      "status": "Passed",
      "environment": "Production",
      "region": "Asia-Pacific",
      "timestamp": "2025-07-15T14:00:00Z",
      "duration_ms": 1190,
      "triggered_by": "david@example.com",
      "logs": "Verification email sent.",
      "steps": [
        { "step": "Submit request", "status": "Success" },
        { "step": "Send verification", "status": "Success" }
      ]
    },
    {
      "test_id": "NFT-025",
      "test_name": "Session Restore – Browser",
      "status": "In Progress",
      "environment": "Staging",
      "region": "EU-Central",
      "timestamp": "2025-07-15T14:15:00Z",
      "duration_ms": 0,
      "triggered_by": "emma@example.com",
      "logs": "Waiting for session data reload...",
      "steps": []
    },
    {
      "test_id": "NFT-026",
      "test_name": "Payment Retry Logic",
      "status": "Failed",
      "environment": "Production",
      "region": "US-East",
      "timestamp": "2025-07-15T14:30:00Z",
      "duration_ms": 2750,
      "triggered_by": "frank@example.com",
      "logs": "Retry failed: gateway unavailable.",
      "steps": [
        { "step": "Initiate payment", "status": "Success" },
        { "step": "Retry on failure", "status": "Failed" }
      ]
    },
    {
      "test_id": "NFT-027",
      "test_name": "Permissions – Editor Role",
      "status": "Passed",
      "environment": "Staging",
      "region": "US-East",
      "timestamp": "2025-07-15T14:45:00Z",
      "duration_ms": 940,
      "triggered_by": "grace@example.com",
      "logs": "Editor permissions correctly enforced.",
      "steps": [
        { "step": "Login as editor", "status": "Success" },
        { "step": "Attempt admin action", "status": "Blocked" }
      ]
    },
    {
      "test_id": "NFT-028",
      "test_name": "MFA Backup Code Usage",
      "status": "Passed",
      "environment": "Production",
      "region": "US-West",
      "timestamp": "2025-07-15T15:00:00Z",
      "duration_ms": 1370,
      "triggered_by": "hannah@example.com",
      "logs": "Backup code accepted and invalidated.",
      "steps": [
        { "step": "Login with credentials", "status": "Success" },
        { "step": "Use backup code", "status": "Success" }
      ]
    },
    {
      "test_id": "NFT-029",
      "test_name": "Audit Logging – Admin Events",
      "status": "Skipped",
      "environment": "Staging",
      "region": "EU-West",
      "timestamp": "2025-07-15T15:15:00Z",
      "duration_ms": 0,
      "triggered_by": "irene@example.com",
      "logs": "Admin audit logging disabled temporarily.",
      "steps": []
    },
    {
      "test_id": "NFT-030",
      "test_name": "Report Download – PDF Format",
      "status": "Passed",
      "environment": "Production",
      "region": "Asia-Pacific",
      "timestamp": "2025-07-15T15:30:00Z",
      "duration_ms": 1510,
      "triggered_by": "john@example.com",
      "logs": "PDF generated and ready for download.",
      "steps": [
        { "step": "Request report", "status": "Success" },
        { "step": "Generate PDF", "status": "Success" },
        { "step": "Provide download link", "status": "Success" }
      ]
    },
    {
      "test_id": "NFT-031",
      "test_name": "User Logout Flow",
      "status": "Passed",
      "environment": "Staging",
      "region": "US-East",
      "timestamp": "2025-07-15T15:45:00Z",
      "duration_ms": 670,
      "triggered_by": "alice@example.com",
      "logs": "User successfully logged out.",
      "steps": [
        { "step": "Trigger logout", "status": "Success" },
        { "step": "Invalidate session", "status": "Success" }
      ]
    },
    {
      "test_id": "NFT-032",
      "test_name": "Account Lockout – Brute Force",
      "status": "Failed",
      "environment": "Production",
      "region": "EU-West",
      "timestamp": "2025-07-15T16:00:00Z",
      "duration_ms": 2120,
      "triggered_by": "bob@example.com",
      "logs": "Lockout mechanism did not trigger.",
      "steps": [
        { "step": "Attempt multiple logins", "status": "Success" },
        { "step": "Expect lockout", "status": "Failed" }
      ]
    },
    {
      "test_id": "NFT-033",
      "test_name": "Data Anonymization",
      "status": "Passed",
      "environment": "Staging",
      "region": "US-West",
      "timestamp": "2025-07-15T16:15:00Z",
      "duration_ms": 1450,
      "triggered_by": "carol@example.com",
      "logs": "PII successfully anonymized.",
      "steps": [
        { "step": "Identify PII", "status": "Success" },
        { "step": "Anonymize data", "status": "Success" }
      ]
    },
    {
      "test_id": "NFT-034",
      "test_name": "Password Strength Enforcement",
      "status": "Passed",
      "environment": "Production",
      "region": "Asia-Pacific",
      "timestamp": "2025-07-15T16:30:00Z",
      "duration_ms": 1020,
      "triggered_by": "david@example.com",
      "logs": "Weak passwords rejected correctly.",
      "steps": [
        { "step": "Submit weak password", "status": "Blocked" },
        { "step": "Submit strong password", "status": "Success" }
      ]
    },
    {
      "test_id": "NFT-035",
      "test_name": "Idle Timeout – Admin Console",
      "status": "In Progress",
      "environment": "Staging",
      "region": "EU-Central",
      "timestamp": "2025-07-15T16:45:00Z",
      "duration_ms": 0,
      "triggered_by": "emma@example.com",
      "logs": "Monitoring idle period...",
      "steps": []
    },
    {
      "test_id": "NFT-036",
      "test_name": "Third-Party API Failure Handling",
      "status": "Failed",
      "environment": "Production",
      "region": "US-East",
      "timestamp": "2025-07-15T17:00:00Z",
      "duration_ms": 3090,
      "triggered_by": "frank@example.com",
      "logs": "Unhandled exception when external API failed.",
      "steps": [
        { "step": "Call third-party API", "status": "Failed" }
      ]
    },
    {
      "test_id": "NFT-037",
      "test_name": "RBAC – Read-Only Role",
      "status": "Passed",
      "environment": "Staging",
      "region": "US-East",
      "timestamp": "2025-07-15T17:15:00Z",
      "duration_ms": 870,
      "triggered_by": "grace@example.com",
      "logs": "Read-only access enforced properly.",
      "steps": [
        { "step": "Login as read-only user", "status": "Success" },
        { "step": "Attempt write", "status": "Blocked" }
      ]
    },
    {
      "test_id": "NFT-038",
      "test_name": "MFA – SMS Delivery",
      "status": "Passed",
      "environment": "Production",
      "region": "US-West",
      "timestamp": "2025-07-15T17:30:00Z",
      "duration_ms": 1530,
      "triggered_by": "hannah@example.com",
      "logs": "SMS sent and code validated.",
      "steps": [
        { "step": "Send MFA SMS", "status": "Success" },
        { "step": "Validate code", "status": "Success" }
      ]
    },
    {
      "test_id": "NFT-039",
      "test_name": "Audit Logging – Billing Events",
      "status": "Skipped",
      "environment": "Staging",
      "region": "EU-West",
      "timestamp": "2025-07-15T17:45:00Z",
      "duration_ms": 0,
      "triggered_by": "irene@example.com",
      "logs": "Billing audit logging deferred.",
      "steps": []
    },
    {
      "test_id": "NFT-040",
      "test_name": "Data Export – JSON Format",
      "status": "Passed",
      "environment": "Production",
      "region": "Asia-Pacific",
      "timestamp": "2025-07-15T18:00:00Z",
      "duration_ms": 1300,
      "triggered_by": "john@example.com",
      "logs": "Exported 10,000 records to JSON.",
      "steps": [
        { "step": "Trigger export", "status": "Success" },
        { "step": "Generate JSON", "status": "Success" },
        { "step": "Download link ready", "status": "Success" }
      ]
    }  
]
