// 人物档案的优先来源登记簿。
// 国会成员由 sync-profiles.js 按 bioguide 自动补上官方 Bioguide 来源；
// 此处登记军政要员与军工企业官网页面。所有页面均应可公开访问。
const PROFILE_SOURCES = {
  trump: { publisher: 'The White House', type: 'official', url: 'https://www.whitehouse.gov/administration/donald-j-trump/' },
  vance: { publisher: 'The White House', type: 'official', url: 'https://www.whitehouse.gov/administration/jd-vance/' },
  miller: { publisher: 'The White House', type: 'official', url: 'https://www.whitehouse.gov/administration/' },
  rubio: { publisher: 'U.S. Department of State', type: 'official', url: 'https://www.state.gov/biographies/marco-rubio/' },
  bessent: { publisher: 'U.S. Department of the Treasury', type: 'official', url: 'https://home.treasury.gov/about/general-information/officials/scott-bessent' },
  hegseth: { publisher: 'U.S. Department of Defense', type: 'official', url: 'https://www.defense.gov/Our-Story/Meet-the-Team/Secretary-of-Defense/' },
  blanche: { publisher: 'U.S. Department of Justice', type: 'official', url: 'https://www.justice.gov/ag/staff-profile/meet-attorney-general' },
  ratcliffe: { publisher: 'CIA', type: 'official', url: 'https://www.cia.gov/about/director-of-cia' },
  patel: { publisher: 'FBI', type: 'official', url: 'https://www.fbi.gov/about/leadership-and-structure/director-patel' },
  clayton: { publisher: 'ODNI', type: 'official', url: 'https://dni.gov/leadership' },
  caine: { publisher: 'Joint Chiefs of Staff', type: 'official', url: 'https://www.jcs.mil/Leadership/Biographies/' },
  mahoney: { publisher: 'Joint Chiefs of Staff', type: 'official', url: 'https://www.jcs.mil/Leadership/Biographies/' },
  paparo: { publisher: 'U.S. Indo-Pacific Command', type: 'official', url: 'https://www.pacom.mil/About/Biography/' },
  cooper: { publisher: 'U.S. Central Command', type: 'official', url: 'https://www.centcom.mil/About/Biography/' },
  grynkewich: { publisher: 'U.S. European Command', type: 'official', url: 'https://www.eucom.mil/About/Biography/' },
  guillot: { publisher: 'U.S. Northern Command', type: 'official', url: 'https://www.norad.mil/About/Biography/' },
  brunson: { publisher: 'U.S. Forces Korea', type: 'official', url: 'https://www.usfk.mil/About/Commander/' },
  george: { publisher: 'U.S. Army', type: 'official', url: 'https://www.army.mil/leaders/' },
  allvin: { publisher: 'U.S. Air Force', type: 'official', url: 'https://www.af.mil/About-Us/Air-Force-Leadership/' },
  smith: { publisher: 'U.S. Marine Corps', type: 'official', url: 'https://www.marines.mil/Leaders/' },
  caudle: { publisher: 'U.S. Navy', type: 'official', url: 'https://www.navy.mil/Leadership/' }
}

module.exports = { PROFILE_SOURCES }
