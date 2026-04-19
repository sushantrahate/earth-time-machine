export const CO2 = {
  1950:311.3,1951:311.8,1952:312.2,1953:312.6,1954:313.2,
  1955:313.7,1956:314.3,1957:314.8,1958:315.3,1959:316.2,
  1960:317.1,1961:317.7,1962:318.4,1963:319.1,1964:319.6,
  1965:320.2,1966:321.6,1967:322.3,1968:323.0,1969:324.2,
  1970:325.5,1971:326.3,1972:327.5,1973:329.7,1974:330.1,
  1975:331.1,1976:332.1,1977:333.8,1978:335.4,1979:336.8,
  1980:338.7,1981:340.1,1982:341.4,1983:343.0,1984:344.2,
  1985:345.7,1986:347.2,1987:349.0,1988:351.5,1989:353.0,
  1990:354.4,1991:355.6,1992:356.4,1993:357.1,1994:358.8,
  1995:360.9,1996:362.6,1997:363.8,1998:366.6,1999:368.3,
  2000:369.6,2001:371.2,2002:373.2,2003:375.6,2004:377.4,
  2005:379.5,2006:381.6,2007:383.4,2008:385.5,2009:387.0,
  2010:389.2,2011:391.2,2012:393.9,2013:396.5,2014:398.6,
  2015:400.8,2016:404.2,2017:406.5,2018:408.5,2019:411.4,
  2020:413.9,2021:416.4,2022:418.6,2023:421.1,2024:424.6,
  2025:426.0,2026:427.0,
};

export const TEMP = {
  1950:-.17,1951:.01,1952:.02,1953:.08,1954:-.13,
  1955:-.14,1956:-.15,1957:.05,1958:.06,1959:.03,
  1960:-.03,1961:.05,1962:.05,1963:.05,1964:-.20,
  1965:-.11,1966:-.06,1967:-.02,1968:-.07,1969:.08,
  1970:.03,1971:-.08,1972:.01,1973:.16,1974:-.07,
  1975:-.01,1976:-.10,1977:.18,1978:.07,1979:.16,
  1980:.26,1981:.32,1982:.12,1983:.31,1984:.15,
  1985:.12,1986:.17,1987:.33,1988:.40,1989:.30,
  1990:.45,1991:.41,1992:.23,1993:.24,1994:.31,
  1995:.45,1996:.35,1997:.46,1998:.63,1999:.40,
  2000:.42,2001:.54,2002:.63,2003:.62,2004:.54,
  2005:.68,2006:.61,2007:.66,2008:.54,2009:.64,
  2010:.72,2011:.61,2012:.64,2013:.68,2014:.75,
  2015:.87,2016:1.01,2017:.92,2018:.83,2019:.98,
  2020:1.02,2021:.85,2022:.89,2023:1.17,2024:1.28,
  2025:1.22,2026:1.25,
};

export const ICE = {
  1979:7.20,1980:7.83,1981:7.25,1982:7.45,1983:7.52,
  1984:7.17,1985:6.93,1986:7.54,1987:7.48,1988:7.49,
  1989:7.04,1990:6.24,1991:6.55,1992:7.55,1993:6.50,
  1994:7.18,1995:6.13,1996:7.88,1997:6.74,1998:6.56,
  1999:6.24,2000:6.32,2001:6.75,2002:5.96,2003:6.15,
  2004:6.05,2005:5.57,2006:5.92,2007:4.17,2008:4.67,
  2009:5.36,2010:4.90,2011:4.61,2012:3.39,2013:5.35,
  2014:5.28,2015:4.63,2016:4.14,2017:4.64,2018:4.59,
  2019:4.14,2020:3.92,2021:4.72,2022:4.67,2023:4.23,
  2024:4.28,2025:4.60,2026:4.50,
};

export const POP = {
  1950:2.54,1955:2.77,1960:3.03,1965:3.38,1970:3.70,
  1975:4.09,1980:4.43,1985:4.87,1990:5.33,1995:5.72,
  2000:6.14,2005:6.52,2010:6.92,2015:7.38,2020:7.79,
  2024:8.12,2025:8.23,2026:8.29,
};

export const FOREST = {
  1950:4.80,1960:4.76,1970:4.72,1980:4.68,1985:4.63,
  1990:4.28,2000:4.17,2010:4.16,2020:4.14,2025:4.14,2026:4.14,
};

export const SEA = {
  1950:70,1960:80,1970:92,1980:102,1985:107,
  1990:115,2000:130,2010:150,2015:165,2020:180,2024:200,2026:205,
};

export const SPARKDATA = { co2: CO2, temp: TEMP, ice: ICE, forest: FOREST, pop: POP, sea: SEA };

export const SEASONAL_OFFSET = [2.1,3.0,3.5,3.0,1.5,-0.5,-2.5,-3.5,-3.5,-2.0,0.0,1.5];

export const PROJECTIONS = {
  actual: {
    label:'Current Trajectory (RCP 8.5)',color:'#e74c3c',
    data:{2026:427,2030:435,2040:456,2050:490,2060:540,2070:600,2080:670,2090:740,2100:800},
    tempBy2100:'+4.2°C',verdict:'On current trajectory, CO₂ hits ~800 ppm by 2100 — reshaping coastlines, ecosystems, and civilization.',
  },
  paris: {
    label:'Paris 1.5°C Target',color:'#52a96e',
    data:{2026:427,2030:430,2040:420,2050:400,2060:380,2070:360,2080:350,2090:345,2100:340},
    tempBy2100:'+1.5°C',verdict:'If Paris targets are met, CO₂ peaks then falls. Requires halving emissions by 2030 and net zero by 2050.',
  },
  rcp45: {
    label:'Moderate Action (RCP 4.5)',color:'#f0c84a',
    data:{2026:427,2030:432,2040:445,2050:462,2060:475,2070:488,2080:498,2090:505,2100:510},
    tempBy2100:'+2.4°C',verdict:'Moderate policy holds warming to ~2.4°C. Significant impacts remain but catastrophic tipping points become less likely.',
  },
  rcp85: {
    label:'No Action (Worst Case)',color:'#8e0000',
    data:{2026:427,2030:438,2040:468,2050:520,2060:600,2070:700,2080:800,2090:900,2100:990},
    tempBy2100:'+5.7°C',verdict:'Worst case: CO₂ approaches 1000 ppm. 5–6°C above pre-industrial. Large parts of Earth become uninhabitable.',
  },
};

export const TIMELINE_EVENTS = [
  {year:1988,side:'right',label:'Record Heat + Hansen Testimony',data:'CO₂: 351.5 ppm',text:'NASA scientist James Hansen tells the US Senate that global warming has begun.'},
  {year:1992,side:'left',label:'Earth Summit, Rio',data:'CO₂: 356.4 ppm',text:'The UN Framework Convention on Climate Change is signed in Rio de Janeiro.'},
  {year:1998,side:'right',label:'El Niño — Hottest Year Yet',data:'Temp: +0.63°C',text:'1998 smashes all temperature records. Scientists call it a preview of future normal.'},
  {year:2005,side:'left',label:'Katrina & Arctic Alarm',data:'Arctic ice: 5.57M km²',text:'Hurricane Katrina devastates New Orleans. Arctic sea ice hits a record minimum.'},
  {year:2007,side:'right',label:'Arctic Ice Record Low',data:'Ice: 4.17M km²',text:'Arctic sea ice crashes to a record minimum. The Northwest Passage opens.'},
  {year:2012,side:'left',label:'New Arctic Record',data:'Ice: 3.39M km²',text:'Arctic sea ice shatters the 2007 record. The ice has never recovered.'},
  {year:2015,side:'right',label:'Paris Agreement',data:'CO₂: 400.8 ppm',text:'195 nations agree to limit warming to 1.5°C. CO₂ crosses 400 ppm for the first time.'},
  {year:2023,side:'left',label:'Hottest Year in History',data:'Temp: +1.17°C',text:'2023 becomes the hottest year on record, every month June–Dec breaking records.'},
  {year:2024,side:'right',label:'Record Deforestation',data:'6.7M ha primary forest lost',text:'Fires overtake agriculture as the leading driver of tropical forest loss.'},
];

export const YEAR_FACTS = {
  1988:'NASA scientist James Hansen testifies to Congress: global warming is real.',
  1992:'The Earth Summit in Rio produces the first global climate treaty.',
  1997:'The Kyoto Protocol — the first binding emissions treaty — is adopted.',
  1998:'El Niño makes this the hottest year ever recorded at that time.',
  2005:'Hurricane Katrina kills 1,800 people. Arctic ice hits a then-record low.',
  2007:'Arctic sea ice shatters all records. The IPCC wins the Nobel Peace Prize.',
  2012:'Arctic ice crashes to an all-time low of 3.39 million km².',
  2015:'CO₂ crosses 400 ppm. The Paris Agreement is signed by 195 nations.',
  2016:'Hottest year on record. The Great Barrier Reef mass bleaches.',
  2019:'Amazon fires burn 900,000 hectares. Global school climate strikes erupt.',
  2020:'COVID lockdowns briefly cut emissions — but CO₂ still rose.',
  2023:'Hottest year in recorded history. Every month June–Dec breaks records.',
  2024:'First full calendar year above 1.5°C. Record deforestation in Bolivia.',
};

export const QUIZ_QUESTIONS = [
  {q:'What is the current (2026) atmospheric CO₂ concentration?',opts:['385 ppm','404 ppm','427 ppm','460 ppm'],ans:2,explain:'CO₂ has reached ~427 ppm in 2026 — the highest in at least 3 million years.'},
  {q:'By how much has the Arctic lost summer sea ice since 1979?',opts:['About 15%','About 25%','About 37%','About 50%'],ans:2,explain:'Arctic September sea ice extent has declined ~37% since satellite records began in 1979.'},
  {q:'The Paris Agreement aims to limit warming to at most…',opts:['1.0°C','1.5°C','2.0°C','2.5°C'],ans:1,explain:'The Paris Agreement targets limiting warming to 1.5°C above pre-industrial levels.'},
  {q:'Which sector is the single largest source of global GHG emissions?',opts:['Aviation','Agriculture','Energy (electricity & heat)','Cement & steel'],ans:2,explain:'Energy production accounts for ~34% of global GHG emissions, the largest single sector.'},
  {q:'How much has global average temperature risen since pre-industrial times (2024)?',opts:['About 0.5°C','About 0.9°C','About 1.3°C','About 1.8°C'],ans:2,explain:'2024 saw a global temperature anomaly of +1.28°C — roughly +1.3°C above pre-industrial.'},
  {q:'Roughly how many football fields of tropical forest are lost every minute?',opts:['3','10','18','30'],ans:2,explain:'In 2024, tropical primary forest disappeared at ~18 football fields per minute.'},
  {q:'CO₂ stays in the atmosphere for roughly how long?',opts:['10–20 years','50–100 years','300–1,000 years','It dissolves within a decade'],ans:2,explain:'A significant fraction of CO₂ remains for centuries to millennia.'},
  {q:'What year did CO₂ first exceed 400 ppm in the modern era?',opts:['2010','2013','2015','2018'],ans:2,explain:'CO₂ crossed 400 ppm for the first time in 2015 — a threshold not seen in ~3 million years.'},
];

/** Linear interpolation across a sparse data object */
export function interp(data, year) {
  if (data[year] !== undefined) return data[year];
  const keys = Object.keys(data).map(Number).sort((a, b) => a - b);
  let lo = null, hi = null;
  for (const k of keys) {
    if (k <= year) lo = k;
    if (k >= year && hi === null) hi = k;
  }
  if (lo === null) return data[keys[0]];
  if (hi === null) return data[keys[keys.length - 1]];
  if (lo === hi) return data[lo];
  const t = (year - lo) / (hi - lo);
  return data[lo] + t * (data[hi] - data[lo]);
}
