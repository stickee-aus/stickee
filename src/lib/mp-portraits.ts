export interface MpPortrait {
  url: string
  source: 'Parliament of Australia' | 'Wikimedia Commons'
  sourceUrl: string
}

// Verified portrait URLs. APH images were checked HTTP 200 as image/jpeg.
// Sussan Ley is no longer listed on the current APH members photo page, so her
// portrait comes from Wikimedia Commons rather than a different sitting member.
export const MP_PORTRAITS: Record<string, MpPortrait> = {
  'mp-ca-1': {
    url: "https://www.aph.gov.au/api/parliamentarian/265980/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=265980",
  },
  'mp-coalition-1': {
    url: "https://www.aph.gov.au/api/parliamentarian/11788/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=11788",
  },
  'mp-coalition-2': {
    url: "https://www.aph.gov.au/api/parliamentarian/315478/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=315478",
  },
  'mp-coalition-3': {
    url: "https://www.aph.gov.au/api/parliamentarian/282981/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=282981",
  },
  'mp-coalition-4': {
    url: "https://www.aph.gov.au/api/parliamentarian/288713/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=288713",
  },
  'mp-coalition-5': {
    url: "https://www.aph.gov.au/api/parliamentarian/299498/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=299498",
  },
  'mp-coalition-6': {
    url: "https://www.aph.gov.au/api/parliamentarian/230531/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=230531",
  },
  'mp-coalition-7': {
    url: "https://www.aph.gov.au/api/parliamentarian/306489/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=306489",
  },
  'mp-coalition-8': {
    url: "https://www.aph.gov.au/api/parliamentarian/316312/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=316312",
  },
  'mp-coalition-9': {
    url: "https://www.aph.gov.au/api/parliamentarian/IPZ/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=IPZ",
  },
  'mp-coalition-10': {
    url: "https://www.aph.gov.au/api/parliamentarian/279991/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=279991",
  },
  'mp-coalition-11': {
    url: "https://www.aph.gov.au/api/parliamentarian/291387/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=291387",
  },
  'mp-coalition-12': {
    url: "https://www.aph.gov.au/api/parliamentarian/260805/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=260805",
  },
  'mp-coalition-13': {
    url: "https://www.aph.gov.au/api/parliamentarian/HWO/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=HWO",
  },
  'mp-coalition-14': {
    url: "https://www.aph.gov.au/api/parliamentarian/218019/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=218019",
  },
  'mp-coalition-15': {
    url: "https://www.aph.gov.au/api/parliamentarian/267506/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=267506",
  },
  'mp-coalition-16': {
    url: "https://www.aph.gov.au/api/parliamentarian/249764/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=249764",
  },
  'mp-coalition-17': {
    url: "https://www.aph.gov.au/api/parliamentarian/109556/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=109556",
  },
  'mp-coalition-18': {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Sussan_Ley_2019_%28Higher_Quality%29.jpg/330px-Sussan_Ley_2019_%28Higher_Quality%29.jpg",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sussan_Ley_2019_(Higher_Quality).jpg",
  },
  'mp-coalition-19': {
    url: "https://www.aph.gov.au/api/parliamentarian/265585/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=265585",
  },
  'mp-coalition-20': {
    url: "https://www.aph.gov.au/api/parliamentarian/281513/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=281513",
  },
  'mp-coalition-21': {
    url: "https://www.aph.gov.au/api/parliamentarian/124514/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=124514",
  },
  'mp-coalition-22': {
    url: "https://www.aph.gov.au/api/parliamentarian/219646/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=219646",
  },
  'mp-coalition-23': {
    url: "https://www.aph.gov.au/api/parliamentarian/265991/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=265991",
  },
  'mp-coalition-24': {
    url: "https://www.aph.gov.au/api/parliamentarian/138932/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=138932",
  },
  'mp-coalition-25': {
    url: "https://www.aph.gov.au/api/parliamentarian/240756/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=240756",
  },
  'mp-coalition-26': {
    url: "https://www.aph.gov.au/api/parliamentarian/248895/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=248895",
  },
  'mp-coalition-27': {
    url: "https://www.aph.gov.au/api/parliamentarian/300120/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=300120",
  },
  'mp-coalition-28': {
    url: "https://www.aph.gov.au/api/parliamentarian/249308/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=249308",
  },
  'mp-coalition-29': {
    url: "https://www.aph.gov.au/api/parliamentarian/316547/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=316547",
  },
  'mp-coalition-30': {
    url: "https://www.aph.gov.au/api/parliamentarian/291406/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=291406",
  },
  'mp-coalition-31': {
    url: "https://www.aph.gov.au/api/parliamentarian/231027/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=231027",
  },
  'mp-coalition-32': {
    url: "https://www.aph.gov.au/api/parliamentarian/210911/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=210911",
  },
  'mp-coalition-33': {
    url: "https://www.aph.gov.au/api/parliamentarian/281826/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=281826",
  },
  'mp-coalition-34': {
    url: "https://www.aph.gov.au/api/parliamentarian/315434/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=315434",
  },
  'mp-coalition-35': {
    url: "https://www.aph.gov.au/api/parliamentarian/300147/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=300147",
  },
  'mp-coalition-36': {
    url: "https://www.aph.gov.au/api/parliamentarian/265967/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=265967",
  },
  'mp-coalition-37': {
    url: "https://www.aph.gov.au/api/parliamentarian/281688/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=281688",
  },
  'mp-coalition-38': {
    url: "https://www.aph.gov.au/api/parliamentarian/286535/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=286535",
  },
  'mp-coalition-39': {
    url: "https://www.aph.gov.au/api/parliamentarian/198084/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=198084",
  },
  'mp-coalition-40': {
    url: "https://www.aph.gov.au/api/parliamentarian/IMW/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=IMW",
  },
  'mp-coalition-41': {
    url: "https://www.aph.gov.au/api/parliamentarian/E0F/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=E0F",
  },
  'mp-coalition-42': {
    url: "https://www.aph.gov.au/api/parliamentarian/201906/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=201906",
  },
  'mp-greens-1': {
    url: "https://www.aph.gov.au/api/parliamentarian/300127/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=300127",
  },
  'mp-ind-1': {
    url: "https://www.aph.gov.au/api/parliamentarian/26417/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=26417",
  },
  'mp-ind-2': {
    url: "https://www.aph.gov.au/api/parliamentarian/300006/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=300006",
  },
  'mp-ind-3': {
    url: "https://www.aph.gov.au/api/parliamentarian/261393/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=261393",
  },
  'mp-ind-4': {
    url: "https://www.aph.gov.au/api/parliamentarian/282335/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=282335",
  },
  'mp-ind-5': {
    url: "https://www.aph.gov.au/api/parliamentarian/295676/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=295676",
  },
  'mp-ind-6': {
    url: "https://www.aph.gov.au/api/parliamentarian/297660/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=297660",
  },
  'mp-ind-7': {
    url: "https://www.aph.gov.au/api/parliamentarian/299623/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=299623",
  },
  'mp-ind-8': {
    url: "https://www.aph.gov.au/api/parliamentarian/286042/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=286042",
  },
  'mp-ind-9': {
    url: "https://www.aph.gov.au/api/parliamentarian/175696/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=175696",
  },
  'mp-ind-10': {
    url: "https://www.aph.gov.au/api/parliamentarian/C2T/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=C2T",
  },
  'mp-kap-1': {
    url: "https://www.aph.gov.au/api/parliamentarian/HX4/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=HX4",
  },
  'mp-labor-1': {
    url: "https://www.aph.gov.au/api/parliamentarian/316915/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=316915",
  },
  'mp-labor-2': {
    url: "https://www.aph.gov.au/api/parliamentarian/R36/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=R36",
  },
  'mp-labor-3': {
    url: "https://www.aph.gov.au/api/parliamentarian/13050/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=13050",
  },
  'mp-labor-4': {
    url: "https://www.aph.gov.au/api/parliamentarian/315618/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=315618",
  },
  'mp-labor-5': {
    url: "https://www.aph.gov.au/api/parliamentarian/309484/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=309484",
  },
  'mp-labor-6': {
    url: "https://www.aph.gov.au/api/parliamentarian/23497/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=23497",
  },
  'mp-labor-7': {
    url: "https://www.aph.gov.au/api/parliamentarian/DZS/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=DZS",
  },
  'mp-labor-8': {
    url: "https://www.aph.gov.au/api/parliamentarian/263427/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=263427",
  },
  'mp-labor-9': {
    url: "https://www.aph.gov.au/api/parliamentarian/DYW/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=DYW",
  },
  'mp-labor-10': {
    url: "https://www.aph.gov.au/api/parliamentarian/300129/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=300129",
  },
  'mp-labor-11': {
    url: "https://www.aph.gov.au/api/parliamentarian/278522/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=278522",
  },
  'mp-labor-12': {
    url: "https://www.aph.gov.au/api/parliamentarian/HWK/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=HWK",
  },
  'mp-labor-13': {
    url: "https://www.aph.gov.au/api/parliamentarian/299145/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=299145",
  },
  'mp-labor-14': {
    url: "https://www.aph.gov.au/api/parliamentarian/312823/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=312823",
  },
  'mp-labor-15': {
    url: "https://www.aph.gov.au/api/parliamentarian/37998/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=37998",
  },
  'mp-labor-16': {
    url: "https://www.aph.gov.au/api/parliamentarian/I8M/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=I8M",
  },
  'mp-labor-17': {
    url: "https://www.aph.gov.au/api/parliamentarian/249710/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=249710",
  },
  'mp-labor-18': {
    url: "https://www.aph.gov.au/api/parliamentarian/HWL/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=HWL",
  },
  'mp-labor-19': {
    url: "https://www.aph.gov.au/api/parliamentarian/248181/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=248181",
  },
  'mp-labor-20': {
    url: "https://www.aph.gov.au/api/parliamentarian/316101/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=316101",
  },
  'mp-labor-21': {
    url: "https://www.aph.gov.au/api/parliamentarian/312323/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=312323",
  },
  'mp-labor-22': {
    url: "https://www.aph.gov.au/api/parliamentarian/263547/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=263547",
  },
  'mp-labor-23': {
    url: "https://www.aph.gov.au/api/parliamentarian/HWM/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=HWM",
  },
  'mp-labor-24': {
    url: "https://www.aph.gov.au/api/parliamentarian/316551/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=316551",
  },
  'mp-labor-25': {
    url: "https://www.aph.gov.au/api/parliamentarian/249127/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=249127",
  },
  'mp-labor-26': {
    url: "https://www.aph.gov.au/api/parliamentarian/316537/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=316537",
  },
  'mp-labor-27': {
    url: "https://www.aph.gov.au/api/parliamentarian/312871/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=312871",
  },
  'mp-labor-28': {
    url: "https://www.aph.gov.au/api/parliamentarian/53517/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=53517",
  },
  'mp-labor-29': {
    url: "https://www.aph.gov.au/api/parliamentarian/299962/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=299962",
  },
  'mp-labor-30': {
    url: "https://www.aph.gov.au/api/parliamentarian/HWG/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=HWG",
  },
  'mp-labor-31': {
    url: "https://www.aph.gov.au/api/parliamentarian/DZW/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=DZW",
  },
  'mp-labor-32': {
    url: "https://www.aph.gov.au/api/parliamentarian/299964/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=299964",
  },
  'mp-labor-33': {
    url: "https://www.aph.gov.au/api/parliamentarian/270198/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=270198",
  },
  'mp-labor-34': {
    url: "https://www.aph.gov.au/api/parliamentarian/265979/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=265979",
  },
  'mp-labor-35': {
    url: "https://www.aph.gov.au/api/parliamentarian/316550/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=316550",
  },
  'mp-labor-36': {
    url: "https://www.aph.gov.au/api/parliamentarian/295588/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=295588",
  },
  'mp-labor-37': {
    url: "https://www.aph.gov.au/api/parliamentarian/DZY/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=DZY",
  },
  'mp-labor-38': {
    url: "https://www.aph.gov.au/api/parliamentarian/243609/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=243609",
  },
  'mp-labor-39': {
    url: "https://www.aph.gov.au/api/parliamentarian/74519/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=74519",
  },
  'mp-labor-40': {
    url: "https://www.aph.gov.au/api/parliamentarian/245392/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=245392",
  },
  'mp-labor-41': {
    url: "https://www.aph.gov.au/api/parliamentarian/315154/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=315154",
  },
  'mp-labor-42': {
    url: "https://www.aph.gov.au/api/parliamentarian/86256/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=86256",
  },
  'mp-labor-43': {
    url: "https://www.aph.gov.au/api/parliamentarian/88411/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=88411",
  },
  'mp-labor-44': {
    url: "https://www.aph.gov.au/api/parliamentarian/91219/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=91219",
  },
  'mp-labor-45': {
    url: "https://www.aph.gov.au/api/parliamentarian/298574/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=298574",
  },
  'mp-labor-46': {
    url: "https://www.aph.gov.au/api/parliamentarian/316021/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=316021",
  },
  'mp-labor-47': {
    url: "https://www.aph.gov.au/api/parliamentarian/LTU/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=LTU",
  },
  'mp-labor-48': {
    url: "https://www.aph.gov.au/api/parliamentarian/249147/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=249147",
  },
  'mp-labor-49': {
    url: "https://www.aph.gov.au/api/parliamentarian/101351/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=101351",
  },
  'mp-labor-50': {
    url: "https://www.aph.gov.au/api/parliamentarian/00AMR/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=00AMR",
  },
  'mp-labor-51': {
    url: "https://www.aph.gov.au/api/parliamentarian/102376/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=102376",
  },
  'mp-labor-52': {
    url: "https://www.aph.gov.au/api/parliamentarian/299150/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=299150",
  },
  'mp-labor-53': {
    url: "https://www.aph.gov.au/api/parliamentarian/299174/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=299174",
  },
  'mp-labor-54': {
    url: "https://www.aph.gov.au/api/parliamentarian/BU8/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=BU8",
  },
  'mp-labor-55': {
    url: "https://www.aph.gov.au/api/parliamentarian/300130/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=300130",
  },
  'mp-labor-56': {
    url: "https://www.aph.gov.au/api/parliamentarian/HWQ/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=HWQ",
  },
  'mp-labor-57': {
    url: "https://www.aph.gov.au/api/parliamentarian/298800/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=298800",
  },
  'mp-labor-58': {
    url: "https://www.aph.gov.au/api/parliamentarian/281988/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=281988",
  },
  'mp-labor-59': {
    url: "https://www.aph.gov.au/api/parliamentarian/248353/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=248353",
  },
  'mp-labor-60': {
    url: "https://www.aph.gov.au/api/parliamentarian/296272/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=296272",
  },
  'mp-labor-61': {
    url: "https://www.aph.gov.au/api/parliamentarian/M3E/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=M3E",
  },
  'mp-labor-62': {
    url: "https://www.aph.gov.au/api/parliamentarian/316540/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=316540",
  },
  'mp-labor-63': {
    url: "https://www.aph.gov.au/api/parliamentarian/132880/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=132880",
  },
  'mp-labor-64': {
    url: "https://www.aph.gov.au/api/parliamentarian/HVO/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=HVO",
  },
  'mp-labor-65': {
    url: "https://www.aph.gov.au/api/parliamentarian/316052/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=316052",
  },
  'mp-labor-66': {
    url: "https://www.aph.gov.au/api/parliamentarian/140590/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=140590",
  },
  'mp-labor-67': {
    url: "https://www.aph.gov.au/api/parliamentarian/144732/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=144732",
  },
  'mp-labor-68': {
    url: "https://www.aph.gov.au/api/parliamentarian/147140/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=147140",
  },
  'mp-labor-69': {
    url: "https://www.aph.gov.au/api/parliamentarian/83M/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=83M",
  },
  'mp-labor-70': {
    url: "https://www.aph.gov.au/api/parliamentarian/300122/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=300122",
  },
  'mp-labor-71': {
    url: "https://www.aph.gov.au/api/parliamentarian/300126/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=300126",
  },
  'mp-labor-72': {
    url: "https://www.aph.gov.au/api/parliamentarian/298840/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=298840",
  },
  'mp-labor-73': {
    url: "https://www.aph.gov.au/api/parliamentarian/HWA/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=HWA",
  },
  'mp-labor-74': {
    url: "https://www.aph.gov.au/api/parliamentarian/157125/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=157125",
  },
  'mp-labor-75': {
    url: "https://www.aph.gov.au/api/parliamentarian/159771/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=159771",
  },
  'mp-labor-76': {
    url: "https://www.aph.gov.au/api/parliamentarian/249224/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=249224",
  },
  'mp-labor-77': {
    url: "https://www.aph.gov.au/api/parliamentarian/F2S/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=F2S",
  },
  'mp-labor-78': {
    url: "https://www.aph.gov.au/api/parliamentarian/298121/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=298121",
  },
  'mp-labor-79': {
    url: "https://www.aph.gov.au/api/parliamentarian/276714/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=276714",
  },
  'mp-labor-80': {
    url: "https://www.aph.gov.au/api/parliamentarian/312393/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=312393",
  },
  'mp-labor-81': {
    url: "https://www.aph.gov.au/api/parliamentarian/298618/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=298618",
  },
  'mp-labor-82': {
    url: "https://www.aph.gov.au/api/parliamentarian/265990/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=265990",
  },
  'mp-labor-83': {
    url: "https://www.aph.gov.au/api/parliamentarian/264170/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=264170",
  },
  'mp-labor-84': {
    url: "https://www.aph.gov.au/api/parliamentarian/314526/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=314526",
  },
  'mp-labor-85': {
    url: "https://www.aph.gov.au/api/parliamentarian/181810/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=181810",
  },
  'mp-labor-86': {
    url: "https://www.aph.gov.au/api/parliamentarian/182468/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=182468",
  },
  'mp-labor-87': {
    url: "https://www.aph.gov.au/api/parliamentarian/282212/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=282212",
  },
  'mp-labor-88': {
    url: "https://www.aph.gov.au/api/parliamentarian/231199/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=231199",
  },
  'mp-labor-89': {
    url: "https://www.aph.gov.au/api/parliamentarian/193430/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=193430",
  },
  'mp-labor-90': {
    url: "https://www.aph.gov.au/api/parliamentarian/264121/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=264121",
  },
  'mp-labor-91': {
    url: "https://www.aph.gov.au/api/parliamentarian/224102/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=224102",
  },
  'mp-labor-92': {
    url: "https://www.aph.gov.au/api/parliamentarian/265970/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=265970",
  },
  'mp-labor-93': {
    url: "https://www.aph.gov.au/api/parliamentarian/316660/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=316660",
  },
  'mp-labor-94': {
    url: "https://www.aph.gov.au/api/parliamentarian/HWB/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=HWB",
  },
  'mp-onenat-1': {
    url: "https://www.aph.gov.au/api/parliamentarian/e5d/image",
    source: "Parliament of Australia",
    sourceUrl: "https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=e5d",
  },
}

export function getMpPortrait(id: string): MpPortrait | null {
  return MP_PORTRAITS[id] ?? null
}
