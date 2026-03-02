// ─────────────────────────────────────────────
// DROP TYPE CONFIGS
// Add new sites here — app picks up automatically
// ─────────────────────────────────────────────

export const DROP_TYPES = {
  // ── INDIVIDUAL DROPS ──────────────────────
  topps: {
    id: 'topps',
    label: 'Topps',
    category: 'individual',
    slot: 'divine',
    accountType: 'account', // account | account+imap | profile
    defaultSizes: 'Hobby Box, Singles',
    releasecodeFormat: 'TOPPS-[NAME]-[YEAR]',
    descriptionTemplate: (d) =>
      `This is a Divine Free Auto Checkout slot for ${d.name} releasing on Topps. Entries will be run automatically at release using your submitted profile and payment details. Retail pricing will be set by Topps at checkout. A Topps.com account is required to participate. You must provide your account email and password with your submission. ${d.notes ? d.notes + ' ' : ''}Please ensure your account information is correct prior to submitting, as incorrect or missing details may result in failed checkout attempts.`,
    field1: 'AccountEmail',
    field2: 'AccountPassword',
  },

  walmart_individual: {
    id: 'walmart_individual',
    label: 'Walmart (Individual)',
    category: 'individual',
    slot: 'divine',
    accountType: 'account+imap',
    defaultSizes: 'Random',
    releasecodeFormat: 'WALMART-[NAME]-[YEAR]',
    descriptionTemplate: (d) =>
      `This is a Divine Free Auto Checkout slot for ${d.name} releasing on Walmart. Entries will be run automatically at release using your submitted profile and payment details. **WALMART+ PAID MEMBERSHIP REQUIRED — TRIALS DO NOT WORK.** A Walmart account with an active Walmart+ paid membership is required to participate. IMAP access must be connected to your Walmart account. You must provide your account email, password, and IMAP credentials with your submission. ${d.notes ? d.notes + ' ' : ''}Please ensure your account information is correct prior to submitting, as incorrect or missing details may result in failed checkout attempts.`,
    field1: 'Acct Email:Acct Password',
    field2: 'IMAP Email:IMAP Password',
  },

  bestbuy: {
    id: 'bestbuy',
    label: 'Best Buy',
    category: 'individual',
    slot: 'divine',
    accountType: 'account+imap',
    defaultSizes: '',
    releasecodeFormat: 'BESTBUY-[NAME]',
    descriptionTemplate: (d) =>
      `This is a Divine Free Auto Checkout slot for ${d.name} on Best Buy. Entries will be run automatically at release using your submitted profile and payment details. A Best Buy account is required. IMAP must be connected to the Best Buy account. Pickup person and profile info must be saved on the account and match the form exactly. **2FA must be disabled** on the Best Buy account. Do NOT log into your account after submitting — Best Buy may lock accounts. Shipping is prioritized first. If unavailable, we will fall back to in-store pickup within 20 miles of your ZIP code. ${d.notes ? d.notes + ' ' : ''}Please ensure your account information is correct prior to submitting.`,
    field1: 'Acct Email:Acct Password',
    field2: 'IMAP Email:IMAP Password',
  },

  nike: {
    id: 'nike',
    label: 'Nike / SNKRS',
    category: 'individual',
    slot: 'strike',
    accountType: 'profile',
    defaultSizes: '',
    releasecodeFormat: 'NIKE-[NAME]-[YEAR]',
    descriptionTemplate: (d) =>
      `This is a Strike Access Free Auto Checkout slot for ${d.name} releasing on Nike/SNKRS. Entries will be run automatically at release using your submitted profile and payment details. No account is required — submit your profile email only. ${d.notes ? d.notes + ' ' : ''}Please ensure your profile information is correct prior to submitting.`,
    field1: 'ProfileEmail',
    field2: null,
  },

  shopify: {
    id: 'shopify',
    label: 'Shopify Boutique',
    category: 'individual',
    slot: 'strike',
    accountType: 'profile',
    defaultSizes: '',
    releasecodeFormat: '[SITE]-[NAME]',
    descriptionTemplate: (d) =>
      `This is a Strike Access Free Auto Checkout slot for ${d.name}${d.site ? ' on ' + d.site : ''}. Entries will be run automatically at release using your submitted profile and payment details. No account required — submit your profile email only. Only profitable variants will be run. ${d.notes ? d.notes + ' ' : ''}Please ensure your profile information is correct prior to submitting.`,
    field1: 'ProfileEmail',
    field2: null,
  },

  supreme: {
    id: 'supreme',
    label: 'Supreme',
    category: 'individual',
    slot: 'strike',
    accountType: 'profile',
    defaultSizes: 'Random Profitable Sizes',
    releasecodeFormat: 'SUPREME-WEEK[NUM]-[YEAR]',
    descriptionTemplate: (d) =>
      `This is a Strike Access Free Auto Checkout slot for ${d.name} on Supreme. Entries will be run automatically at drop time using your submitted profile and payment details. No account required — submit your profile email only. Only profitable variants will be targeted. ${d.notes ? d.notes + ' ' : ''}Please ensure your profile information is correct prior to submitting.`,
    field1: 'ProfileEmail',
    field2: null,
  },

  // ── MONTHLY SLOTS ─────────────────────────
  walmart_monthly: {
    id: 'walmart_monthly',
    label: 'Walmart Monthly',
    category: 'monthly',
    slot: 'divine',
    accountType: 'account+imap',
    defaultSizes: 'Random',
    releasecodeFormat: 'WALMART-SLOTS-[MON]',
    descriptionTemplate: (d) =>
      `These slots will be ran on any profitable items from **Walmart**. It covers \`initial release\`. \`\`\`• Pokemon • One Piece\`\`\` Entries are pulled weekly and remain open all month, meaning you only need to submit once per month even if the slot disappears from your dashboard. ⚠️ **Entries submitted without correct information will be deleted without notification.** ⚠️ **Entries with duplicate information will be deleted without notification.** \`\`\`IMPORTANT\`\`\` 🔒 **Walmart Account** = \`Required\` || 📧 **IMAP** = \`Required\` \`\`\`QUESTIONS\`\`\` **If you're unsure about how Free-ACO works in Divine, please read through this guide: [ACO FAQ](https://discord.com/channels/667532381376217089/1403066316579147848/1403573010933219483)*`,
    field1: 'Acct Email:Acct Password',
    field2: 'IMAP Email:IMAP Password',
  },

  topps_monthly: {
    id: 'topps_monthly',
    label: 'Topps Monthly',
    category: 'monthly',
    slot: 'divine',
    accountType: 'account',
    defaultSizes: 'Hobby Box, Singles',
    releasecodeFormat: 'TOPPS-SLOTS-[MON]-[YEAR]',
    descriptionTemplate: (d) =>
      `These slots will be ran on any profitable Topps releases throughout ${d.month}. Entries are pulled per release and remain open all month — you only need to submit once. A Topps.com account is required. You must provide your account email and password with your submission. ⚠️ **Entries submitted without correct information will be deleted without notification.** Retail pricing will be set by Topps at checkout. Please ensure your account information is correct prior to submitting.`,
    field1: 'AccountEmail',
    field2: 'AccountPassword',
  },
}

export const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
]

export const INDIVIDUAL_DROPS = Object.values(DROP_TYPES).filter(d => d.category === 'individual')
export const MONTHLY_DROPS = Object.values(DROP_TYPES).filter(d => d.category === 'monthly')
