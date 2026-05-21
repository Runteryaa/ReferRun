export interface Promo {
  id: string;
  name: string;
  description: string;
  benefits?: string[];
  category: string;
  referralCode?: string;
  referralLink?: string;
  imgs?: string[];
}

export const promos: Promo[] = [
  {
    id: 'freecash',
    name: 'Free Cash',
    description: 'Earn money by completing tasks and surveys.',
    benefits: ['Get free cases with up to $250 as a sign-up bonus', 'Earn cash for playing games'],
    category: 'Rewards',
    referralLink: 'https://freecash.com/r/runteryaa',
    referralCode: 'runteryaa',
    imgs: ['https://freecash.com/public/img/ogBanner3.png']
  },
  {
    id: 'ouo',
    name: 'Ouo.io',
    description: 'Shorten URLs and get paid for every click.',
    benefits: ['Earn passive income from your links', 'Low minimum payout'],
    category: 'URL Shortener',
    referralLink: 'http://ouo.io/ref/iLw8gjsf',
    imgs: ['https://ouo.io/images/banners/r4.jpg']
  },
  {
    id: 'exoclick',
    name: 'ExoClick',
    description: 'Global ad network for publishers and advertisers.',
    benefits: ['Monetize your website traffic', 'Fast payouts'],
    category: 'Advertising',
    referralLink: 'https://www.exoclick.com/signup/?login=zdafzjk'
  },
  {
    id: 'slice',
    name: 'Slice',
    description: 'Earn passive income simply by browsing the web with Slice ads.',
    benefits: ['Get a sign-up bonus when using the referral', 'Passive background earning'],
    category: 'Advertising',
    referralLink: 'https://addslice.com/?crew=smYAT_ua',
    imgs: ['https://i.ibb.co/jw4TSqX/banner1.jpg']
  },
  {
    id: 'submithub',
    name: 'SubmitHub',
    description: 'Platform to submit music to curators and labels.',
    benefits: ['Discount on premium credits', 'Get your music heard by professionals'],
    category: 'Music',
    referralLink: 'https://www.submithub.com/by/runterya'
  },
  {
    id: 'hostinger',
    name: 'Hostinger',
    description: 'Affordable web hosting (min 12-month subscriptions).',
    benefits: ['Get a 20% discount on your hosting plan', 'Free domain for the first year'],
    category: 'Hosting',
    referralLink: 'https://hostinger.com?REFERRALCODE=1RUNTERYA80'
  },
  {
    id: 'fiverr',
    name: 'Fiverr',
    description: 'Freelance services marketplace for businesses.',
    benefits: ['Get 10% off your first purchase'],
    category: 'Freelance',
    referralLink: 'https://www.fiverr.com/pe/BR263gW'
  },
  {
    id: 'speedwallet',
    name: 'SpeedWallet',
    description: 'Lightning network Bitcoin wallet.',
    benefits: ['Welcome rewards in Satoshis for new users'],
    category: 'Crypto',
    referralLink: 'https://links.speed.app/referral?referral_code=VGO1KY',
    referralCode: 'VGO1KY'
  },
  {
    id: 'bitrefill',
    name: 'Bitrefill',
    description: 'Buy gift cards and top up phones with Bitcoin and Crypto.',
    benefits: ['Get $5 in Bitcoin when you spend $50'],
    category: 'Crypto',
    referralLink: 'https://bitrefill.com/invite/3iftvlyv'
  },
  {
    id: 'apexhosting',
    name: 'ApexHosting',
    description: 'Premium Minecraft server hosting.',
    benefits: ['25% off your first invoice', 'DDoS protection and easy modpacks'],
    category: 'Hosting',
    referralLink: 'https://billing.apexminecrafthosting.com/aff.php?aff=12936',
    imgs: ['https://apexminecrafthosting.com/wp-content/uploads/2020/09/affiliate4.png']
  },
  {
    id: 'googiehost',
    name: 'GoogieHost',
    description: 'Free and premium web hosting services.',
    benefits: ['Access to premium hosting features at a discount'],
    category: 'Hosting',
    referralLink: 'https://client.googiehost.com/aff.php?aff=17700',
    imgs: ['https://googiehost.com/banner/250_250.gif', 'https://googiehost.com/banner/250_250_2.gif']
  },
  {
    id: 'dropbox',
    name: 'DropBox',
    description: 'Secure cloud storage and file sharing.',
    benefits: ['Get an extra 500 MB of bonus space for free'],
    category: 'Cloud Storage',
    referralLink: 'https://www.dropbox.com/referrals/AAA0jYEh8YltGrsi7jwB1LDdoanRDBvqoaY?src=global9'
  },
  {
    id: 'coinimp',
    name: 'CoinIMP',
    description: 'JavaScript web browser cryptocurrency mining.',
    benefits: ['Low fees and easy integration for your website'],
    category: 'Crypto Mining',
    referralLink: 'https://www.coinimp.com/invite/65fa903b-9af0-4a2a-b133-c1b8340fd7c1'
  },
  {
    id: '1bitup',
    name: '1BitUp',
    description: 'Bitcoin investment and trading platform.',
    benefits: ['Sign-up bonus and lowered trading fees'],
    category: 'Crypto',
    referralLink: 'https://1bitup.com/sign-up?referral=LJCG5UEP1V',
    referralCode: 'LJCG5UEP1V'
  },
  {
    id: 'bigminings',
    name: 'BigMinings',
    description: 'Cloud mining platform.',
    benefits: ['Bonus hashing power on sign up'],
    category: 'Crypto Mining',
    referralLink: 'https://user.bigminings.org?ref=runterya'
  },
  {
    id: 'monerominer',
    name: 'MoneroMiner',
    description: 'Web-based Monero/Bitcoin miner.',
    benefits: ['Earn crypto using spare CPU power'],
    category: 'Crypto Mining',
    referralLink: 'https://monerominer.rocks/?cs=1137',
    referralCode: '1137'
  },
  {
    id: 'mintme',
    name: 'MintMe',
    description: "Innovative crowdfunding platform where you can create or trade tokens.",
    benefits: ['Access to exclusive token sales', 'Low trading fees'],
    category: 'Crypto',
    referralLink: 'https://www.mintme.com/invite/a6a3ef8c-8e46-11ef-9c6e-78e3b517e592'
  },
  {
    id: 'routenote',
    name: 'RouteNote',
    description: 'Digital music distribution to Spotify, Apple Music, and more.',
    benefits: ['Keep more of your royalties', 'Free distribution option available'],
    category: 'Music',
    referralLink: 'https://www.routenote.com/',
    referralCode: '2fac4e68'
  },
  {
    id: 'grass',
    name: 'Grass',
    description: 'Get rewarded for your unused internet bandwidth.',
    benefits: ['Earn passive network points', 'Early access to airdrops'],
    category: 'Rewards',
    referralLink: 'https://app.getgrass.io/register/?referralCode=a6IU245Vu5GOnrG',
    referralCode: 'a6IU245Vu5GOnrG'
  },
  {
    id: 'monetag',
    name: 'Monetag',
    description: 'Audience monetization platform for web publishers.',
    benefits: ['High CPM rates', 'Multiple ad formats'],
    category: 'Advertising',
    referralLink: 'https://monetag.com/?ref_id=zu0r'
  },
  {
    id: 'admaven',
    name: 'AdMaven',
    description: 'Ad network for publishers with high fill rates.',
    benefits: ['Direct advertiser campaigns', 'Dedicated account manager'],
    category: 'Advertising',
    referralLink: 'https://ad-maven.com/publisher-sign-up/?rpid=467004'
  },
  {
    id: 'nowpayment',
    name: 'NOWPayment',
    description: 'Crypto payment gateway for businesses.',
    benefits: ['Low transaction fees', 'Accept 50+ cryptocurrencies'],
    category: 'Crypto',
    referralLink: 'https://account.nowpayments.io/create-account?link_id=2423056769&utm_source=affiliate_lk&utm_medium=referral'
  },
  {
    id: 'invitation',
    name: 'Invitation',
    description: 'Share referral codes and earn money.',
    benefits: ['Get 20 bonus credits to promote your own links'],
    category: 'Rewards',
    referralLink: 'https://invt.co/?invite=LbFNbwzTP'
  },
  {
    id: 'redopay',
    name: 'RedoPay',
    description: 'Crypto debit card and payment solutions.',
    benefits: ['Get $5 welcome bonus upon registration and KYC'],
    category: 'Crypto',
    referralLink: 'https://url.hk/i/en/b2qib',
    referralCode: 'b2qib'
  },
  {
    id: 'kinetichosting',
    name: 'KineticHosting',
    description: 'High-performance game server hosting.',
    benefits: ['15% off your first month with the referral link'],
    category: 'Hosting',
    referralLink: 'https://www.kinetichosting.net/affiliate-program'
  },
  {
    id: 'mybid',
    name: 'MYBID',
    description: 'Fully managed ad network for publishers.',
    benefits: ['Personalized ad optimization', 'High ROI and fast payouts'],
    category: 'Advertising',
    referralLink: 'https://publishers.mybid.io/signup?ref=hx4wKG'
  },
  {
    id: 'mybid-2',
    name: 'MYBID',
    description: 'Alternative MYBID referral link for publishers.',
    benefits: ['Access to premium ad campaigns', 'Flexible payout options'],
    category: 'Advertising',
    referralLink: 'https://publishers.mybid.io/signup?ref=aGhBu7G8'
  }
];