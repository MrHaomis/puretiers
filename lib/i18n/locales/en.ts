// English — the reference/fallback dictionary. Every other locale file
// should have exactly these keys; translate.ts falls back to this file
// for any key missing in the active locale.
const en = {
  'nav.home': 'Home',
  'nav.tierlist': 'Tier List',
  'nav.requestTest': 'Request a Test',
  'nav.accountsComingSoon': 'Accounts coming soon',
  'nav.accountsComingSoonTitle': 'Accounts are coming soon — get ranked via Discord in the meantime.',
  'nav.account': 'Account',
  'nav.accountTitle': 'Account settings',
  'nav.logout': 'Logout',
  'nav.loginTitle': 'Login / Account',

  'footer.tagline': '— the best overall tier list.',
  'footer.rights': 'All rights reserved.',
  'footer.disclaimer':
    'PureTiers is an independent, fan-made ranking project and is not affiliated with, endorsed, sponsored, or specifically approved by Mojang Studios, Microsoft, or Minecraft. "Minecraft" and the Minecraft logo are trademarks of Mojang Synergies AB / Microsoft, and all related item icons, names and assets referenced on this site remain the property of their respective owners. All player profiles, usernames, skins, tiers and statistics shown here are sample/test data for demonstration purposes only — they do not represent real players, real matches, or an official ranking.',
  'footer.cookieSettings': 'Cookie Settings',
  'footer.privacyPolicy': "Privacy Policy",

  'home.readyToRankUp': 'Ready to rank up?',
  'home.fullTierList': 'The Full Tier List',
  'home.fullTierListDesc': 'Every kit. Every player. Always up to date.',
  'home.viewFullTierList': 'View Full Tier List',
  'home.learnMore': 'Learn More',

  'hero.eyebrow': 'PureTiers',
  'hero.headlineLine1': 'The Best',
  'hero.headlineLine2Prefix': 'Overall',
  'hero.headlineAccent': 'Tierlist',
  'hero.description':
    'Every kit, every region, one ranking you can trust. PureTiers tracks the top Minecraft PvP players across {count} competitive kits.',
  'hero.noPlayersRanked': 'No players ranked for this kit yet.',
  'hero.top': 'Top {count}',

  'explore.explore': 'Explore',
  'explore.more': 'more',

  'testers.eyebrow': 'Request a Test',
  'testers.title': 'Get Tested By Our Team',
  'testers.description':
    'Want your skill officially ranked? Apply inside our Discord — once accepted, one of our testers will duel you and place you on the tier list.',
  'testers.applyInDiscord': 'Apply In Discord',
  'testers.ourTesters': 'Our Testers',
  'testers.noTesters': 'No testers listed yet.',

  'tierlist.searchPlaceholder': 'Search a player…',
  'tierlist.country': 'Country',
  'tierlist.allCountries': 'All countries',
  'tierlist.kit': 'Kit',
  'tierlist.all': 'All',
  'tierlist.noMatches': 'No players match these filters.',
  'tierlist.previous': 'Previous',
  'tierlist.next': 'Next',
  'tierlist.pageOf': 'Page {page} of {total}',
  'tierlist.pts': 'pts',

  'player.back': 'Back to tier list',
  'player.unknown': 'Unknown',
  'player.overallRank': 'Overall Rank',
  'player.totalPoints': 'Total Points',
  'player.rankedKits': 'Ranked Kits',
  'player.notRanked': "This player isn't ranked in any kit yet.",
  'player.kit': 'kit',
  'player.kits': 'kits',

  'auth.comingSoon': 'Coming Soon',
  'auth.notLiveYet': "Accounts aren't live yet",
  'auth.notLiveDesc':
    "You don't need an account to get ranked — apply for a test in our Discord and a tester will handle everything there. Website accounts (profile claiming, settings) are coming soon.",
  'auth.joinDiscord': 'Join Our Discord',
  'auth.login': 'Login',
  'auth.createAccount': 'Create Account',
  'auth.welcomeBack': 'Welcome back',
  'auth.joinPurePixz': 'Join PurePixz',
  'auth.signInSubtitle': 'Sign in to your PurePixz account.',
  'auth.registerSubtitle': 'One account for PureTiers, Cosmetics, and more.',
  'auth.email': 'Email',
  'auth.password': 'Password',
  'auth.emailPlaceholder': 'you@example.com',
  'auth.signingIn': 'Signing in…',
  'auth.displayName': 'Display Name',
  'auth.displayNamePlaceholder': 'How others see you',
  'auth.minecraftUsername': 'Minecraft Username',
  'auth.minecraftUsernameHint': 'optional — links your PureTiers profile',
  'auth.minecraftUsernamePlaceholder': 'e.g. Notch',
  'auth.country': 'Country',
  'auth.countryHint': 'optional',
  'auth.selectCountry': 'Select a country…',
  'auth.confirmPassword': 'Confirm Password',
  'auth.creatingAccount': 'Creating account…',
  'auth.createPurePixzAccount': 'Create PurePixz Account',
  'auth.verifiedBanner': "Your email is verified — you can log in now.",
  'auth.verifySent':
    'We sent a verification link to {email}. Click it to activate your account — then come back here and log in.',
  'auth.verifyErrorExpired': 'That verification link has expired. Register again, or sign in once you have a fresh one.',
  'auth.verifyErrorInvalid': "That verification link isn't valid — it may have already been used.",
  'auth.verifyErrorMissing': 'That verification link looks incomplete.',
  'auth.verifyErrorGeneric': 'That verification link could not be used.',
  'auth.passwordsNoMatch': 'Passwords do not match.',
  'auth.loginFailed': 'Login failed.',
  'auth.registerFailed': 'Registration failed.',
  'auth.genericError': 'Something went wrong. Please try again.',

  'account.myAccount': 'My Account',
  'account.settingsTitle': 'Account Settings',
  'account.signedInAs': 'Signed in as {email}',
  'account.changeEmail': 'Change email',
  'account.changeEmailDesc': 'Used to sign in and to receive account emails.',
  'account.newEmailPlaceholder': 'New email address',
  'account.currentPasswordPlaceholder': 'Current password',
  'account.saving': 'Saving…',
  'account.updateEmail': 'Update email',
  'account.changePassword': 'Change password',
  'account.changePasswordDesc': 'At least 8 characters.',
  'account.newPasswordPlaceholder': 'New password',
  'account.confirmNewPasswordPlaceholder': 'Confirm new password',
  'account.updatePassword': 'Update password',
  'account.deactivate': 'Deactivate account',
  'account.deactivateDesc':
    "Hides you from the tierlist/testers/profile pages and blocks login immediately. There is no self-service way back — you'd need to contact support to be reactivated.",
  'account.deactivateConfirm':
    'Deactivate your account? You will be signed out immediately, hidden from the site, and will need to contact support to come back.',
  'account.deactivating': 'Deactivating…',
  'account.deactivateButton': 'Deactivate my account',
  'account.delete': 'Delete account',
  'account.deleteDesc':
    "Permanently removes your account, ranks and tester status. This cannot be undone. We'll email you a confirmation link first — nothing is deleted until you open it and confirm there.",
  'account.deleteConfirm':
    'This starts the process to PERMANENTLY delete your account. A confirmation email will be sent — nothing is deleted until you open it and confirm there. Continue?',
  'account.sending': 'Sending…',
  'account.emailDeletionLink': 'Email me a deletion link',
  'account.newPasswordsNoMatch': 'New passwords do not match.',

  'delete.accountDeletion': 'Account Deletion',
  'delete.done': 'Done',
  'delete.deleteQuestion': 'Delete {email}?',
  'delete.description':
    'This permanently removes this account, its ranks and tester status. There is no undo. Nothing has been deleted yet — it only happens if you press the button below.',
  'delete.confirmButton': 'Yes, permanently delete my account',
  'delete.deleting': 'Deleting…',
  'delete.finalWarning': 'Final warning — this permanently deletes the account and cannot be undone. Continue?',
  'delete.linkExpired': 'Link expired',
  'delete.invalidLink': 'Invalid link',
  'delete.linkExpiredDesc': 'This deletion link has expired. Sign in and request a new one from your account page.',
  'delete.invalidLinkDesc': 'This link is invalid, or the account it points to was already deleted.',

  'error.oops': 'Oops',
  'error.somethingWrong': 'Something went wrong',
  'error.pageErrorDesc':
    'This was most likely a brief hiccup talking to the database — it almost always works again right away.',
  'error.tryAgain': 'Try again',
  'error.backToHome': 'Back to home',

  'notFound.title': 'Not found',
  'notFound.desc': "This page — or this player — doesn't exist in PureTiers.",

  'userMenu.profile': 'Profile',
  'userMenu.accountSettings': 'Account Settings',
  'userMenu.logout': 'Logout',

  'role.tester': 'Tester',
  'role.owner': 'Owner',
  'role.admin': 'Admin',
  'role.headTester': 'Head Tester',

  'theme.toggleToLight': 'Switch to light mode',
  'theme.toggleToDark': 'Switch to dark mode',

  'lang.switchLanguage': 'Change language',

  'cookie.title': 'We value your privacy',
  'cookie.description':
    "We use cookies to run this site, remember your preferences (like theme and language) and, if you allow it, to understand how the site is used. Choose what you're comfortable with below.",
  'cookie.essential': 'Essential',
  'cookie.essentialDesc':
    'Required for the site to function (login sessions, security, your saved theme/language). Cannot be turned off.',
  'cookie.functional': 'Functional',
  'cookie.functionalDesc': 'Remembers extra preferences to make the site nicer to use.',
  'cookie.analytics': 'Analytics',
  'cookie.analyticsDesc': 'Helps us understand how the site is used, so we can improve it.',
  'cookie.marketing': 'Marketing',
  'cookie.marketingDesc': 'Used to measure and improve how we promote PureTiers.',
  'cookie.acceptAll': 'Accept All',
  'cookie.rejectAll': 'Reject All',
  'cookie.savePreferences': 'Save Preferences',
  'cookie.customize': 'Customize',
  'cookie.alwaysOn': 'Always on',

  'about.eyebrow': 'In Plain English',
  'about.title': 'What Is PureTiers?',
  'about.intro':
    "If a friend, your kid, or someone on Discord mentioned PureTiers and you're not sure what that means — here's the short version, no Minecraft jargon required.",
  'about.simpleTitle': 'The Short Version',
  'about.simpleBody':
    'PureTiers is a free, fan-made ranking site for Minecraft. Think of it like a leaderboard or a report card for a sport: players can get tested by our team, and based on how well they perform, we give them a rank — we call it a "tier". The whole website is really just one big, searchable list of who\'s ranked where.',
  'about.tierTitle': 'What\'s a "Tier"?',
  'about.tierBody':
    'A tier is simply a skill level. Ranks go from Tier 1 (the very best players on the list) down to Tier 5 (still a real, earned rank — just newer to competitive play). Within each number there\'s a High, Mid and Low version, so there are 15 ranks in total — from "High Tier 1" at the very top to "Low Tier 5" at the entry level.',
  'about.kitTitle': 'What\'s a "Kit"?',
  'about.kitBody':
    'Minecraft PvP (player-versus-player combat) isn\'t just one single game — there are different styles of fighting, called "kits" (for example Sword, Axe or Potion fighting, each with its own equipment and rules). Someone can be ranked separately in each kit, the same way an athlete might be excellent at one sport while still learning another.',
  'about.howTitle': 'How Does Someone Get Ranked?',
  'about.howBody':
    "Nobody can give themselves a tier. A player requests a test through our Discord server, one of our trained testers fights them one-on-one, and the tester assigns a tier based on that match. Once it's confirmed, it shows up here automatically.",
  'about.safetyTitle': 'Is This Official? Is It Safe?',
  'about.safetyBody':
    "PureTiers is an independent, fan-made project — it isn't made or run by Mojang or Microsoft, the companies behind Minecraft. Browsing the tier list is completely free and doesn't require an account, a payment, or any personal information. If someone wants to get tested, that happens through voice or text chat with one of our testers in our Discord server.",
  'about.ctaTitle': 'Want To See It For Yourself?',
};

export default en;
export type DictKey = keyof typeof en;
