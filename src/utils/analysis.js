// Simulated analysis: predefined, deterministic results per target type.
// Nothing here queries real services.
export function generateFindings(target) {
  const v = target.value
  const host = (() => { try { return new URL(v).hostname } catch { return v.replace(/^.*@/, '') } })()
  const sets = {
    Username: [
      { title: `Handle "${v}" found on a public code host`, type: 'Public profile', source: 'codehost.example', confidence: 'High', detail: 'Profile created 2 years ago with 14 public repositories.' },
      { title: `Handle "${v}" found on a microblog`, type: 'Public profile', source: 'microblog.example', confidence: 'Medium', detail: 'Avatar matches the code host profile. Bio mentions the same city.' },
      { title: 'Handle reused on a discussion forum', type: 'Username', source: 'forum.example', confidence: 'Medium', detail: '212 posts, most active between 22:00 and 02:00 UTC.' },
      { title: 'Similar handle with different spelling', type: 'Username', source: 'gamehub.example', confidence: 'Low', detail: 'Possible match; no shared details confirmed.' },
    ],
    Email: [
      { title: 'Email address appears on a public profile', type: 'Email', source: 'codehost.example', confidence: 'High', detail: 'Listed as the public contact address.' },
      { title: 'Address found in an archived exposure list', type: 'Email', source: 'Simulated breach index', confidence: 'Medium', detail: 'One entry from 2025. Password status unknown.' },
      { title: `Mail domain "${host}" registered recently`, type: 'Domain', source: 'Simulated WHOIS record', confidence: 'Medium', detail: 'Domain created 11 days before the address was first used.' },
      { title: 'Linked social account', type: 'Public profile', source: 'professional-network.example', confidence: 'Low', detail: 'Profile name resembles the email local part.' },
    ],
    Domain: [
      { title: `Registration record for ${host}`, type: 'Domain', source: 'Simulated WHOIS record', confidence: 'High', detail: 'Registered 6 days ago. Registrant hidden behind a privacy service.' },
      { title: 'Name servers shared with other lookalike domains', type: 'Domain', source: 'Simulated DNS records', confidence: 'Medium', detail: 'Three similar domains use the same name servers.' },
      { title: 'TLS certificate issued shortly after registration', type: 'URL', source: 'Simulated certificate log', confidence: 'Medium', detail: 'Free certificate issued within one hour of registration.' },
      { title: 'Website copies another company layout', type: 'Screenshot', source: 'Simulated page capture', confidence: 'High', detail: 'Logo and footer text match a legitimate company page.' },
    ],
    URL: [
      { title: 'Page contains a credential form', type: 'URL', source: 'Simulated page analysis', confidence: 'High', detail: 'Form posts to a different domain than the page host.' },
      { title: 'Redirect chain with two intermediate hops', type: 'URL', source: 'Simulated URL analysis', confidence: 'Medium', detail: 'Final destination differs from the visible link text.' },
      { title: 'Page snapshot captured', type: 'Screenshot', source: 'Simulated page capture', confidence: 'Medium', detail: 'Snapshot stored for later comparison.' },
      { title: `Host "${host}" has no public company information`, type: 'Domain', source: 'Simulated registry check', confidence: 'Low', detail: 'No matching business registration was found.' },
    ],
  }
  return (sets[target.type] || sets.Username).map((f, i) => ({ ...f, id: `${target.id}-F${i + 1}`, savedEvidenceId: null }))
}
