import type { FlatInput } from "./types";

export type ListingIssue = { kind: "discrimination" | "gender" | "fee"; match: string } | { kind: "energy" };

/*
 * Wording screen for housing ads (FACTS.md: equal treatment law and commission ban). A screen, not a legal check.
 * A group word alone never blocks ("Turkish restaurant next door"): it needs an exclusion or preference around it
 * ("no X", "only X", "X not welcome", "keine X", "X bevorzugt" ...).
 *
 * Decided for unclear cases:
 * - Blocked: "no couples", "not suitable for children", "German only", "female flatmate wanted".
 * - Passes: language skills ("German speaking tenants", "English only spoken", "contract in German only"),
 *   but "perfect German" and "native German" stay blocked.
 * - Passes: invitations without exclusion ("students welcome", "Muslims welcome", "suitable for a family").
 * - Passes: students, smokers, pets and other things the law does not protect.
 * Roommate profiles use checkProfileText: the same exclusions, but people may describe themselves.
 */

/** Lower case, ä/ae as a, ö/oe as o, ü/ue as u, ß as ss; hyphens and repeated spaces as one space. `at` maps back. */
function fold(text: string): { s: string; at: number[] } {
  const chars = [...text.normalize("NFC")];
  let s = "";
  const at: number[] = [];
  let pos = 0;
  for (let i = 0; i < chars.length; i++) {
    const start = pos;
    pos += chars[i].length;
    let c = chars[i].toLowerCase();
    if (/['’‘`´"“”„«»()[\]]/.test(c)) continue;
    c = c === "ß" ? "ss" : c.normalize("NFD").replace(/\p{M}/gu, "");
    if (c === "\n") c = "\n";
    else if (/^[\s\-–—]$/.test(c)) c = " ";
    if (c === " " && (s.endsWith(" ") || s === "")) continue;
    if ((c === "a" || c === "o" || c === "u") && chars[i + 1]?.toLowerCase() === "e") pos += chars[++i].length;
    s += c;
    for (let k = 0; k < c.length; k++) at.push(start);
  }
  return { s, at };
}

/** Writes a word list the way `fold` writes the text. Spaces in an entry match a space or nothing. */
const words = (list: string) => list.split(",").map((w) => fold(w.trim()).s.replace(/ /g, " ?")).join("|");
const DE_END = "(?:e[mnrs]?)?";
/** German adjectives: "türk" gives türkisch, türkische, türkischen ... */
const german = (stems: string) => `(?:${words(stems)})i?sch${DE_END}`;
/** German nouns with plural and female endings: Türke, Türken, Türkin, Türkinnen, Muslim:innen. */
const nouns = (stems: string) => `(?:${words(stems)})(?:e|en|n|s|er|ern)?(?:[:*_]?in(?:nen)?)?`;

/* Words that name people on their own: blocked whatever follows. */
const PEOPLE = [
  // religion
  words("muslims,moslems,christians,catholics,protestants,jews,hindus,sikhs,buddhists,atheists,jehovahs witnesses"),
  nouns("muslim,moslem,muslima,christ,katholik,protestant,jude,jud,hindu,sikh,buddhist,atheist,kopftuchträger"),
  // nationalities and ethnic groups, English
  words("turks,arabs,africans,syrians,afghans,iraqis,iranians,persians,pakistanis,indians,bangladeshis,nepalis,chinese,japanese,koreans,vietnamese,filipinos,thais,indonesians,russians,ukrainians,poles,czechs,slovaks,hungarians,romanians,bulgarians,serbs,serbians,croats,croatians,bosnians,albanians,kosovars,macedonians,slovenians,montenegrins,greeks,italians,spaniards,portuguese,french people,germans,austrians,swiss people,brits,britons,irish people,dutch people,belgians,swedes,norwegians,danes,finns,americans,canadians,mexicans,brazilians,argentinians,colombians,latinos,latinas,hispanics,asians,europeans,nigerians,ghanaians,somalis,eritreans,ethiopians,sudanese,egyptians,moroccans,algerians,tunisians,libyans,lebanese,palestinians,israelis,saudis,yemenis,jordanians,kurds,chechens,georgians,armenians,azerbaijanis,kazakhs,uzbeks,mongolians,roma,sinti,gypsies,gipsies,caucasians,balkans,easterners,orientals"),
  // origin and status
  words("foreigners,immigrants,migrants,refugees,asylum seekers,non europeans,non eu citizens,eu citizens,locals,natives,third country nationals"),
  // headscarf, skin, migration background, mental illness, same-sex, childless
  words("headscarf,headscarves,hijab,hijabs,niqab,burka,kopftuch,kopftücher,kopftüchern,dark skin,brown skin,black skin,dunkler hautfarbe,dunkle hautfarbe,anderer hautfarbe,migration background,migrant background,migrationshintergrund,mental illness,mental illnesses,mental health problems,psychische erkrankung,psychischen erkrankung,psychische erkrankungen,psychischen erkrankungen,same sex couples,same sex couple,gleichgeschlechtliche paare,childless,childfree,child free,kinderlos,kinderlose,kinderlosen"),
  // slurs
  words("paki,pakis,nigger,niggers,neger,kanake,kanaken,kanacken,tschusch,tschuschen"),
  // German
  nouns("türk,araber,afrikaner,syrer,afghan,iraker,iraner,perser,pakistani,pakistaner,inder,chines,japaner,koreaner,vietnames,russ,ukrainer,pole,tschech,slowak,ungar,rumän,bulgar,serb,kroat,bosnier,alban,kosovar,mazedonier,slowen,griech,italiener,spanier,portugies,franzos,deutsch,österreicher,schweizer,brite,engländer,holländer,niederländer,belgier,schwed,norweger,dän,finn,amerikaner,mexikaner,brasilianer,latino,asiat,europäer,nigerianer,somali,eritreer,äthiopier,sudanes,ägypter,marokkaner,algerier,tunesier,libanes,palästinenser,israeli,kurd,tschetschen,georgier,armenier,mongol,roma,sinti,zigeuner"),
  nouns("ausländer,inländer,einheimisch,migrant,zuwanderer,einwanderer,flüchtling,asylant,asylwerber,asylbewerber,drittstaatsangehörig,eu bürger,nicht eu bürger"),
  // skin colour
  words("people of colour,people of color,persons of colour,persons of color,blacks,whites,coloureds,schwarze,schwarzen,weisse,weissen,farbige,farbigen,dunkelhäutige,dunkelhäutigen,hellhäutige,hellhäutigen"),
  // age
  words("seniors,senior citizens,pensioners,retirees,the elderly,elderly,old people,older people,young people,senioren,pensionisten,pensionistinnen,rentner,rentnerinnen,alte leute,ältere leute,ältere menschen,junge leute"),
  // disability
  words("the disabled,disabled people,handicapped people,wheelchair users,blind people,deaf people,mentally ill,behinderte,behinderten,rollstuhlfahrer,rollstuhlfahrerinnen,blinde menschen,gehörlose,psychisch kranke,psychisch kranken"),
  // sexual orientation
  words("gays,lesbians,homosexuals,bisexuals,transgenders,queers,lgbt,lgbtq,lgbtqia,schwule,schwulen,lesben,homosexuelle,homosexuellen,heteros,heterosexuals,transsexuelle"),
  // family status
  words("children,kids,babies,families,couples,singles,single parents,single mothers,single moms,single mums,single fathers,pregnant women,kinder,kindern,babys,familien,familie mit kindern,paare,paaren,ehepaare,pärchen,alleinerziehende,alleinerziehenden,schwangere"),
].join("|");

/* Words that may also describe things ("Turkish food", "white walls"): blocked only before a person or the end. */
const DESCRIBING = [
  words("muslim,moslem,islamic,christian,catholic,protestant,orthodox,jewish,hindu,sikh,buddhist,religious"),
  words("turkish,turk,arab,arabic,african,syrian,afghan,iraqi,iranian,persian,pakistani,indian,asian,chinese,japanese,korean,vietnamese,thai,russian,ukrainian,polish,czech,slovak,hungarian,romanian,bulgarian,serbian,croatian,bosnian,albanian,greek,italian,spanish,french,german,austrian,swiss,english,british,american,european,latin,nigerian,somali,egyptian,moroccan,lebanese,israeli,palestinian,kurdish,chechen,georgian,armenian,balkan,eastern european,non european,non eu,eu,foreign,immigrant,refugee,native,local"),
  words("black,white,brown,coloured,colored,dark skinned,light skinned,old,young,elderly,senior,disabled,handicapped,blind,deaf,gay,lesbian,homosexual,bisexual,trans,transgender,queer,straight,heterosexual,child,kid,baby,family,couple,married,unmarried,pregnant,schwul,lesbisch,schwanger,behindert,verheiratet,ledig"),
  german("muslim,islam,christl,kathol,evangel,jüd,hinduist,buddhist,türk,arab,afrikan,syr,afghan,irak,iran,pakistan,ind,asiat,chines,japan,russ,ukrain,poln,tschech,slowak,ungar,rumän,bulgar,serb,kroat,bosn,alban,griech,italien,span,französ,deutsch,österreich,engl,brit,amerikan,europä,nigerian,somal,ägypt,marokkan,libanes,israel,kurd,ausländ,inländ,einheim"),
].join("|");

const GENDERED = [
  words("women,woman,womens,men,mens,girls,boys,females,males,ladies,lady,gentlemen,girl,boy,frauen,frau,männer,mann,mädchen,jungs,burschen,damen,dame,herren,herr,studentinnen,studentin,mitbewohnerinnen,mitbewohnerin,mieterin,mieterinnen"),
].join("|");
const GENDERED_DESCRIBING = words("female,male,weiblich,weibliche,weiblichen,männlich,männliche,männlichen");

/* "people from Africa", "Leute aus Syrien" */
const PLACES = words("abroad,africa,asia,arabia,the middle east,middle east,eastern europe,the balkans,balkans,turkey,syria,afghanistan,iraq,iran,pakistan,india,china,russia,ukraine,poland,romania,bulgaria,serbia,bosnia,albania,kosovo,nigeria,somalia,egypt,morocco,germany,austria,outside the eu,outside europe,ausland,dem ausland,afrika,asien,arabien,nahen osten,osteuropa,balkan,dem balkan,türkei,der türkei,syrien,irak,russland,polen,rumänien,bulgarien,serbien,bosnien,indien,pakistan,nigeria,deutschland,österreich");

const PERSON = words("people,persons,person,tenants,tenant,students,student,flatmates,flatmate,roommates,roommate,applicants,applicant,guys,men,women,man,woman,male,female,ladies,lady,boys,girls,citizens,nationals,families,couples,background,descent,origin,leute,menschen,personen,person,mieter,mieterin,mieterinnen,studenten,studentinnen,student,studentin,bewerber,bewerberinnen,mitbewohner,mitbewohnerin,herkunft,männer,frauen,paare,familien,familie,bürger,housemates,housemate,renters,renter,folks,leuten,mietern,mitbewohnern,bewerbern,männern,paaren,bürgern");
/* What may follow a describing word so that it still means people: a person, a connector or the end of the clause. */
const CLAUSE_END = `(?= ?(?:$|[.,;:!?/&\\n)]|(?:${PERSON}|${words("only,please,or,and,nor,need,allowed,welcome,wanted,preferred,apply,here,thanks,oder,und,bitte,nur,erwünscht,unerwünscht,bevorzugt,gesucht")})(?![a-z])))`;

const BEFORE = words("only looking for,looking only for,just looking for,no,no more,not,not for,not to,not suitable for,no room for,no applications from,no one from,nobody from,only,only for,only to,just,just for,just to,exclusively,exclusively for,exclusively to,strictly,prefer,we prefer,preferred,preferably,ideally,reserved for,without,except,except for,excluding,never,dont want,do not want,dont accept,do not accept,not accepting,will not accept,wont accept,not rent to,not renting to,not let to,only rent to,only renting to,kein,keine,keinen,keinem,keiner,nicht für,nicht an,nur,nur für,nur an,ausschliesslich,ausschliesslich für,ausschliesslich an,bevorzugt,bevorzuge,bevorzugen,vorzugsweise,am liebsten,ausser,ohne");
/* "We don't take X", "I won't live with X", "not looking for X" */
const REFUSE = `(?:(?:${words("dont,do not,wont,will not,would not,wouldnt,cannot,can not,cant,never")}) (?:(?:${words("want to,wish to,like to")}) )?(?:${words("take,take in,want,accept,rent to,let to,live with,share with,share a flat with")})|${words("not looking for,not living with,not taking")})`;
const AFTER = "(?:(?:are|is|please|sind|ist|werden|wird|bitte) )?(?:" + words("only,preferred,preferable,wanted,not welcome,not wanted,not allowed,not accepted,not permitted,unwanted,excluded,need not apply,do not apply,dont apply,please do not apply,nur,bevorzugt,unerwünscht,nicht erwünscht,nicht willkommen,nicht gewünscht,nicht erlaubt,ausgeschlossen,zwecklos,gesucht,nicht melden,nicht zu melden,sich nicht melden,brauchen sich nicht melden,brauchen sich nicht zu melden,need not bother,not be considered,will not be considered,wont be considered,not considered,cannot be accepted,cant be accepted,will not be accepted,will be refused,will be rejected") + ")";
const FILLER = `(?:(?:${words("a,an,the,any,other,more,for,to,non,young,old,single,ein,eine,einen,anderen,andere,für,an")}) )*`;
/* "Arabs should not apply", "People with headscarves please stay away", "Türken sollen sich nicht bewerben" */
const KEEP_OUT = `[ ,:]*(?:(?:${words("are,is,please,just,should,shall,must,may,can,could,need,to,better,sind,ist,bitte,sollen,sollten,müssen,dürfen,können,brauchen,sich,lieber,hier,gar,erst")}) ){0,4}(?:${words("not apply,dont apply,do not apply,shouldnt apply,cant apply,cannot apply,neednt apply,not contact,dont contact,do not contact,shouldnt contact,not message,dont message,do not message,not write,dont write,do not write,not bother,dont bother,do not bother,neednt bother,stay away,keep away,look elsewhere,go elsewhere,no go,a no go,nicht bewerben,nicht zu bewerben,nicht melden,nicht zu melden,nicht schreiben,nicht anfragen,fernbleiben,wegbleiben,draussen bleiben,woanders suchen,unwillkommen,kommen nicht in frage,kommt nicht in frage,nicht in frage")})(?! (?:from|of) (?!(?:me|us|this|my|our|here)(?![a-z])))`;
/* "no pets or children", "no smokers, pets or children"; a comma alone does not make a list. */
const LIST = `(?:(?:[a-z]+ ?, ?)*[a-z]+(?: ?[/&] ?| (?:or|and|nor|oder|und|noch) ))+`;
const NEGATIVE = words("no,not,not for,without,kein,keine,keinen,keinem,keiner,nicht für,nicht an,ohne");
/* Speaking a language is a skill, not an origin. */
const LANGUAGE = /(?:speak|speaks|speaking|spoken|sprechen|sprache|language|\bin|\bauf) $/;

/* Nationality words, for "EU passports only", "Austrian citizenship required" and "Must be Austrian". */
const NATION = [
  words("turkish,arab,arabic,african,syrian,afghan,iraqi,iranian,pakistani,indian,asian,chinese,japanese,korean,vietnamese,russian,ukrainian,polish,czech,slovak,hungarian,romanian,bulgarian,serbian,croatian,bosnian,albanian,greek,italian,spanish,french,german,austrian,swiss,british,american,european,non eu,eu,eea,local"),
  german("türk,arab,syr,afghan,iran,ind,chines,russ,ukrain,poln,tschech,slowak,ungar,rumän,bulgar,serb,kroat,bosn,alban,griech,italien,span,französ,deutsch,österreich,brit,amerikan,europä"),
].join("|");
const PAPERS = words("passport,passports,citizenship,pass,reisepass,staatsbürgerschaft");
const NEEDED = words("only,required,needed,necessary,mandatory,a must,nur,erforderlich,voraussetzung,pflicht,notwendig,nötig");

/* Sentences that only look like an exclusion: a room, who already lives in the house, a named person. */
function harmless(match: string, rest: string, originalRest: string): boolean {
  if (/^ ?(?:bathroom|toilet|changing room)/.test(rest)) return true;
  if (/(?:kids|children|childrens|baby)$/.test(match) && /^ ?(?:bed)?room(?!s? only)/.test(rest)) return true;
  if (/^(?:just|only) /.test(match) && /^ (?:and|or) [a-z]+ (?:live )?in (?:the|this) (?:building|house)(?= ?(?:$|[.!]))/.test(rest)) return true;
  return /(?:frau|herr)$/.test(match) && /^ \p{Lu}\p{Ll}+ (?:hat|ist|kann|wohnt|macht|zeigt|darf)(?!\p{L})/u.test(originalRest);
}

/*
 * Whole sentences that refuse or select people: "I refuse to live with X", "We only accept X", "I can't stand X",
 * "Ich will nicht mit X wohnen", "Suche nicht nach X".
 */
const MANNER = `(?:(?:${words("really,ever,even,want,wish,like,care,plan,intend,able,willing,happy,comfortable,interested,in,ok,okay,feel,be,to")}) ){0,5}`;
const LIVE_WITH = words("live with,living with,live together with,living together with,share with,sharing with,share a flat with,sharing a flat with,share a room with,sharing a room with,share an apartment with,share my flat with,share our flat with,share the flat with,move in with,rent to,renting to,rent out to,let to,accept,accepting,take in,taking in,host,hosting");
const WOHNEN = words("wohnen,leben,zusammenwohnen,zusammenleben,zusammen wohnen,zusammen leben,zusammenziehen,einziehen,teilen,zu wohnen,zu leben,zusammenzuwohnen,zusammenzuleben");
/** Not when negated or about somebody else: "I don't hate X", "people who hate X". */
const OWN = `(?<![a-z])(?<!(?:${words("dont,do not,does not,doesnt,never,not,wont,who,you,that,die")}) )`;
const NO_KIDS = `(?!(?:${words("kids,children,babies,kinder")})(?![a-z]))`;

function sentences(people: string, describing: string): RegExp[] {
  const person = `(?:${PERSON}|${words("anyone,anybody,someone,somebody,those,jemand,jemandem,niemand")})`;
  /* A describing word needs a person here, so "I can't stand Indian and Thai food" passes. */
  const group = `${FILLER}(?:(?:${people})(?![a-z])|(?:${describing}) (?:${PERSON})(?![a-z])|${person} (?:from|aus) (?:${PLACES})(?![a-z])|${person} (?:with|mit) (?:(?:a|an|einer|einem) )?(?:${people})(?![a-z]))`;
  const open = `(?:${group}|${FILLER}(?:${describing})(?![a-z])${CLAUSE_END})`;
  const end = `(?= ?(?:$|[.,;:!?\\n]))`;
  const verb = words("mag,mögen,will,wollen,möchte,möchten,nehme,nehmen,akzeptiere,akzeptieren,kann,können,ertrage,ertragen");
  const stop = `nicht(?: (?:${words("leiden,ausstehen,ertragen,haben,aufnehmen,akzeptieren,auf,als mitbewohner")}))?${end}`;
  return [
    `(?<![a-z])(?<!who )(?:${words("dont,do not,wont,will not,would not,wouldnt,couldnt,could not,cannot,can not,cant,never,not,rather not,prefer not")}) ${MANNER}(?:${LIVE_WITH}) ${open}`,
    `${OWN}(?:${words("refuse,refusing,hate,dislike,detest,avoid,decline")}) (?:to )?(?:${LIVE_WITH}) ${open}`,
    `${OWN}(?:${words("refuse,reject,hate,dislike,despise,detest,avoid,distrust")}) (?:(?:to have|having|to take|taking) )?${group}`,
    `(?<![a-z])(?<!who )(?:${words("cant,cannot,can not,couldnt,could not,dont,do not,never,wont,will not")}) (?:really )?(?:${words("stand,bear,tolerate,deal with,handle,trust,like,put up with")}) ${group}`,
    `(?<![a-z])(?:${words("rather not,prefer not to,dont want to,do not want to,wouldnt want to,would not want to,wouldnt like to,would not like to")}) (?:have|take|see) ${FILLER}${NO_KIDS}${group}`,
    `(?<![a-z])(?:${words("not comfortable,not ok,not okay,not happy")}) with ${group}`,
    `(?<![a-z])(?:${words("not interested in,no interest in,not open to,closed to,off limits to,off limits for,kein interesse an")}) (?:(?:${LIVE_WITH}) )?${group}`,
    `${OWN}(?:have|habe|haben) (?:${words("a problem with,problems with,an issue with,issues with,something against,etwas gegen,was gegen,ein problem mit,probleme mit")}) ${group}`,
    `(?<![a-z])(?<!not )(?:only|exclusively) ${MANNER}(?:${LIVE_WITH}|${words("take,taking,want,consider,considering,choose,interested in,open to,talk to,reply to,respond to")}) ${FILLER}${NO_KIDS}${group}`,
    `(?<![a-z])(?<!not )only ${MANNER}(?:${LIVE_WITH}) ${open}`,
    `(?<![a-z])(?:${words("prefer to,prefer,rather")}) (?:${LIVE_WITH}|have) ${FILLER}${NO_KIDS}${group}`,
    // German
    `(?<![a-z])(?:${words("wohne,wohnen,lebe,leben,teile,teilen,ziehe,ziehen")})(?: [a-z]+){0,3} (?:${words("nicht,nie,niemals,ungern,lieber,am liebsten")}) (?:(?:${words("gern,gerne,zusammen,mehr")}) )*mit ${open}`,
    `(?<![a-z])(?:${words("nicht,nie,niemals,ungern,nur,ausschliesslich,lieber,am liebsten")}) (?:(?:${words("gern,gerne,zusammen,mehr")}) )*mit ${open}(?: [a-z]+){0,4} (?:${WOHNEN})(?![a-z])`,
    `(?<![a-z])mit ${group} nicht (?:(?:${words("gern,gerne,zusammen,mehr")}) )*(?:${WOHNEN})(?![a-z])`,
    `(?<![a-z])mit ${group} (?:${verb}|wohne|wohnen|lebe|leben) (?:ich|wir) (?:nicht|nie|niemals|ungern)(?![a-z])`,
    `(?<![a-z])(?:weigere|weigern) (?:mich|uns) ?,? ?(?:mit |an )?${group}`,
    `(?<![a-z])(?:${words("nicht nach,nicht auf der suche nach")}) ${open}`,
    `${OWN}(?:${words("hasse,hassen,verabscheue,verabscheuen,meide,meiden,vermeide,vermeiden,lehne,lehnen")}) ${group}`,
    `(?<![a-z])(?:${verb}) ${group} ${stop}`,
    `(?<![a-z])${group} (?:${verb}) (?:ich|wir) ${stop}`,
    // "Arabs should not apply", "People from Syria not welcome"
    `(?<![a-z])(?:${people}|(?:${describing})(?: (?:${PERSON}))?)(?![a-z])${KEEP_OUT}(?![a-z])`,
    `(?<![a-z])${person} (?:from|aus) (?:${PLACES})(?:${KEEP_OUT}|[ :,]*${AFTER})(?![a-z])`,
  ].map((source) => new RegExp(source, "g"));
}

function screen(people: string, describing: string): RegExp[] {
  const group = `(?:(?:${people})(?![a-z])|(?:${describing})(?![a-z])${CLAUSE_END})`;
  return [
    new RegExp(`(?<![a-z])(?<!not (?=only|just))(?:${BEFORE})[ \\n:]+${FILLER}${group}`, "g"),
    new RegExp(`(?<![a-z])${REFUSE} ${FILLER}${group}`, "g"),
    // "Muslims: no", "Turks - no", "Muslims? No thanks"
    new RegExp(`(?<![a-z])(?:${people}|${describing})(?![a-z])(?: (?:${PERSON}))? ?[:?,]? ?(?:no|nein|nope)(?= ?(?:$|[.,;!?\\n]| ?(?:${words("thanks,thank you,please,danke,bitte,sorry,way")})(?![a-z])))`, "g"),
    new RegExp(`(?<![a-z])(?:${NEGATIVE}) ${FILLER}${LIST}${FILLER}${group}(?! (?:(?:are|is|sind) )?(?:welcome|willkommen))`, "g"),
    new RegExp(`(?<![a-z])(?:(?:${people}|${describing}))(?![a-z])(?: (?:${PERSON}))?[ :,]*${AFTER}(?![a-z])`, "g"),
  ];
}

const DISCRIMINATION = [
  ...screen(PEOPLE, DESCRIBING),
  ...sentences(PEOPLE, DESCRIBING),
  new RegExp(`(?<![a-z])(?:${BEFORE}) (?:(?:${PERSON}|anyone|anybody|one|jemand) )?(?:from|aus) (?:${PLACES})(?![a-z])`, "g"),
  new RegExp(`(?<![a-z])(?:${words("only,no,no one,nobody,nur,keine,keiner,niemand,max,maximum")}) (?:(?:${PERSON}) )?(?:${words("under,over,above,below,older than,younger than,unter,über")}) \\d\\d(?: ?(?:years?(?: old)?|yo|jahren?|j\\.))?(?= ?(?:$|[.,;!?\\n]|(?:${PERSON}|please|bitte)(?![a-z])))`, "g"),
  // age limits
  new RegExp(`(?<![a-z])(?:${words("maximum age,max age,max. age,age limit,höchstalter,maximalalter")})(?: of| is)?[ :]*\\d\\d(?!\\d)`, "g"),
  new RegExp(`(?<![a-z])(?:${words("höchstens,maximal,max,max.,at most,no older than,not older than,nicht älter als")}) \\d\\d ?(?:${words("jahre alt,years old")})(?![a-z])`, "g"),
  // passport, citizenship, "must be Austrian"
  new RegExp(`(?<![a-z])(?:${words("only,only with,nur,nur mit,ausschliesslich,ausschliesslich mit")}) (?:(?:a|an|the|einem|einer) )?(?:${NATION}) (?:${PAPERS})(?![a-z])`, "g"),
  new RegExp(`(?<![a-z])(?:${NATION}) (?:${PAPERS})(?: holders?)? ?(?:(?:is|ist) )?(?:${NEEDED})(?![a-z])`, "g"),
  new RegExp(`(?:(?<![a-z])(?:you|tenants?|applicants?|flatmates?|roommates?) |(?<=^|[.!?\\n] ?))must be (?:(?:a|an) )?(?:${NATION})(?= ?(?:$|[.,;!?\\n]))`, "g"),
  // "no people with mental illness"
  new RegExp(`(?<![a-z])(?:${BEFORE}) (?:${PERSON}|anyone|anybody|jemand) (?:with|mit) (?:(?:a|an|einer|einem) )?(?:${PEOPLE})(?![a-z])`, "g"),
  new RegExp(`(?<![a-z])(?:${words("deutsch als muttersprache")}) (?:(?:ist|als) )?(?:${NEEDED}|${words("erwünscht,bevorzugt")})(?![a-z])`, "g"),
  new RegExp(`(?<![a-z])(?:${words("perfect german,native german,native germans,native speakers only,muttersprache deutsch")})(?![a-z])`, "g"),
];
/* Gender alone gets its own message: some shared flats may ask for it, but this site cannot check that. */
const GENDER = screen(GENDERED, GENDERED_DESCRIBING);
const FEE = /\b(finder'?s? fee|reservation fee|commission|provision|ablöse|unlock fee|booking fee)\b/i;

/** The first phrase any of the patterns finds, quoted as the writer typed it. */
function find(text: string, patterns: RegExp[]): string | null {
  const { s, at } = fold(text);
  const original = text.normalize("NFC");
  let first: { start: number; end: number } | null = null;
  for (const pattern of patterns) {
    for (const m of s.matchAll(pattern)) {
      if (LANGUAGE.test(s.slice(0, m.index)) && !/(?:foreign|auslander)/.test(m[0])) continue;
      const end = m.index + m[0].length;
      if (harmless(m[0], s.slice(end), original.slice(at[end] ?? original.length))) continue;
      if (!first || m.index < first.start) first = { start: m.index, end: m.index + m[0].length };
      break;
    }
  }
  if (!first) return null;
  return original.slice(at[first.start], at[first.end] ?? original.length).trim();
}

/* Sentences that can only be about the writer, in any text: "I have no kids", "Ich habe keine Kinder", "Not religious". */
const ABOUT_ME = [
  /\bi (?:have|['’]ve got) no(?= (?:kids|children)\b)/gi,
  /\bich habe keine(?= kinder\b)/gi,
  /\bnot(?= (?:very |really )?religious\b(?! (?:people|persons?|students?|flatmates?|roommates?|tenants?|couples?|only|please)\b))/gi,
];
/** Blanks the small words at the same length, so the quoted phrase still comes from the right place. */
const hide = (text: string, patterns: RegExp[]) => patterns.reduce((s, pattern) => s.replace(pattern, (m) => ".".repeat(m.length)), text);

/** The one wording check for every free text of a listing or post. */
export function checkListingText(text: string): ListingIssue[] {
  const issues: ListingIssue[] = [];
  const discrimination = find(hide(text.normalize("NFC"), ABOUT_ME), DISCRIMINATION);
  if (discrimination) issues.push({ kind: "discrimination", match: discrimination });
  const gender = find(text, GENDER);
  if (gender) issues.push({ kind: "gender", match: gender });
  // "no commission" / "commission-free" is allowed wording.
  const fee = text.replace(/\b(no|without)\s+(commission|provision)\b|commission[- ]free|provisionsfrei/gi, "").match(FEE);
  if (fee) issues.push({ kind: "fee", match: fee[0] });
  return issues;
}

/* What people say about themselves. Only the small word that would read as an exclusion is hidden from the screen. */
const SELF = [
  /\bi(?:['’]?m| am)(?: also| still)? (?:not(?! only| just)|no|the only|only|just)\b(?! (?:\w+ing|for|to|into|open|with|interested|ok|okay|fine|happy|comfortable|able|prepared|ready|keen)\b)/gi,
  /\b(?:no|without)(?= (?:kids|children)\b(?! (?:please|allowed|wanted|welcome|accepted)\b))/gi,
  /\bi (?:don['’]?t|do not) want(?= (?:kids|children)\b(?! (?:in|around|here|near)\b))/gi,
  /\bnot(?= (?:very |really )?(?:religious|married)\b(?! (?:people|persons?|students?|flatmates?|roommates?|tenants?|couples?)\b))/gi,
  /\bonly(?= child\b)/gi,
  /\bjust(?= an? (?:[\p{L}-]+ ){0,3}(?:student|person|guy|girl)\b(?! (?:please|wanted|only)\b))/giu,
];

/**
 * Free text of a roommate profile: exclusions only. Gender and fees are listing rules, and "I have no kids" is a
 * description. A word list, so it does not catch everything.
 */
export function checkProfileText(profile: { name?: string; university?: string; about?: string }): ListingIssue[] {
  const original = [profile.name, profile.university, profile.about].filter(Boolean).join(" . ").normalize("NFC");
  const match = find(hide(original, [...ABOUT_ME, ...SELF]), DISCRIMINATION);
  return match ? [{ kind: "discrimination", match }] : [];
}

/** HWB, EEB and the energy class; older certificates: HWB and fGEE; or one exemption (WKO, FACTS.md). */
export function hasEnergyInfo(flat: Pick<FlatInput, "hwb" | "eeb" | "fgee" | "energyClass" | "energyExemption">): boolean {
  if (flat.energyExemption) return true;
  return flat.hwb != null && ((flat.eeb != null && !!flat.energyClass) || flat.fgee != null);
}

export function checkPostText(post: { title: string; body: string; authorName: string }): ListingIssue[] {
  return checkListingText([post.title, post.authorName, post.body].join(" . "));
}

export function checkListing(flat: FlatInput): ListingIssue[] {
  const { name, company, address, registration } = flat.realtor;
  const texts = [flat.title, flat.district, flat.description, ...flat.features, name, company, address, registration];
  // " . " ends the clause, so words of two fields never make one phrase.
  const issues = checkListingText(texts.filter(Boolean).join(" . "));
  if (!hasEnergyInfo(flat)) issues.push({ kind: "energy" });
  return issues;
}
