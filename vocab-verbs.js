// vocab-verbs.js - 동사 단어 암기 (단어 표 + 펜 시험). build.py 로 만든 파일이니 직접 고치지 말 것
var PATS={"sun:combine":["(명사) with (명사)","(명사) with (명사)","(명사) and (명사)","",[]],"sun:mix":["(명사) with (명사)","(명사) with (명사)","(명사) and (명사)","",[]],"sun:share":["(명사) with (명사)","(명사) with (명사)","","",[]],"sun:confuse":["(명사) with (명사)","(명사) with (명사)","(명사) and (명사)","",[]],"sun:associate":["(명사) with (명사)","(명사) with (명사)","","",[]],"sun:entertain":["(명사) with (명사)","(명사) with (명사)","","",[]],"sun:decorate":["(명사) with (명사)","(명사) with (명사)","","",[]],"sun:cover":["(명사) with (명사)","(명사) with (명사)","","",[]],"sun:help":["(명사) with (명사)","(명사) with (명사)","","with 뒤에는 명사가 와요. 동사를 쓰려면 help me do my homework.",[]],"sun:discourage":["(명사) from + -ing","(명사) from + -ing","","",[]],"sun:ban":["(명사) from + -ing","(명사) from + -ing","","",[]],"sun:protect":["(명사) from (명사)","(명사) from (명사)","(명사) against (명사)","",[]],"sun:save":["(명사) from (명사)","(명사) from (명사)","","",[]],"sun:distinguish":["(명사) from (명사)","(명사) from (명사)","between (명사) and (명사)","",[]],"sun:separate":["(명사) from (명사)","(명사) from (명사)","","",[]],"sun:distract":["(명사) from (명사)","(명사) from (명사)","","",[]],"sun:borrow":["(명사) from (명사)","(명사) from (명사)","","",[]],"sun:remove":["(명사) from (명사)","(명사) from (명사)","","",[]],"sun:inherit":["(명사) from (명사)","(명사) from (명사)","","",[]],"sun:infer":["(명사) from (명사)","(명사) from (명사)","from (명사) that + 주어 + 동사, that + 주어 + 동사","",[]],"sun:release":["(명사) from (명사)","(명사) from (명사)","(명사) into (명사)","",[]],"sun:attach":["(명사) to (명사)","(명사) to (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:connect":["(명사) to (명사)","(명사) to (명사)","(명사) with (명사)","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:relate":["(명사) to (명사)","(명사) to (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:compare":["(명사) to (명사)","(명사) to (명사)","","\"~을 …과 비교하다\"라는 뜻으로는 with도 써요.",[]],"sun:apply-noun-to":["(명사) to (명사)","(명사) to (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:adapt-noun-to":["(명사) to (명사)","(명사) to (명사)","(명사) for (명사)","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:adjust":["(명사) to (명사)","(명사) to (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:limit":["(명사) to (명사)","(명사) to (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:restrict":["(명사) to (명사)","(명사) to (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:expose":["(명사) to (명사)","(명사) to (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:contribute-noun-to":["(명사) to (명사)","(명사) to (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:donate":["(명사) to (명사)","(명사) to (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:deliver":["(명사) to (명사)","(명사) to (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:lend":["(명사) to (명사)","(명사) to (명사)","(명사) (명사)","순서를 바꾸면 to가 없어져요. I lent him my umbrella.",[]],"sun:assign":["(명사) to (명사)","(명사) to (명사)","(명사) (명사)","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:invite":["(명사) to (명사)","(명사) to (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:transmit":["(명사) to (명사)","(명사) to (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:grant":["(명사) to (명사)","(명사) to (명사)","(명사) (명사)","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:depend":["on + (명사)","on + (명사)","upon + (명사)","",[]],"sun:rely":["on + (명사)","on + (명사)","on (명사) to + 동사원형, on (명사) for (명사), upon + (명사)","",[]],"sun:concentrate":["on + (명사)","on + (명사)","","",[]],"sun:insist":["on + (명사/-ing)","on + (명사/-ing)","upon + (명사/-ing), that + 주어 + 동사","",[]],"sun:listen":["to + (명사)","to + (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:belong":["to + (명사)","to + (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:respond":["to + (명사)","to + (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:react":["to + (명사)","to + (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:refer":["to + (명사)","to + (명사)","to (명사) as (명사)","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:lead":["to + (명사)","to + (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:yield":["to + (명사)","to + (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:adapt-to":["to + (명사)","to + (명사)","","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:contribute-to":["to + (명사/-ing)","to + (명사/-ing)","to + -ing","to는 전치사라서 뒤에 명사가 와요.",[]],"sun:apologize":["to + (명사)","to + (명사)","for + (명사/-ing)","사과하는 이유는 for로 써요. He apologized to me for being late.",[]],"sun:wait":["for + (명사)","for + (명사)","","",[]],"sun:search":["for + (명사)","for + (명사)","","",[]],"sun:apply-for":["for + (명사)","for + (명사)","","",[]],"sun:ask":["for + (명사)","for + (명사)","","",[]],"sun:register":["for + (명사)","for + (명사)","with + (명사)","",[]],"sun:vote":["for + (명사)","for + (명사)","against + (명사)","",[]],"sun:suffer":["from + (명사)","from + (명사)","","",[]],"sun:recover":["from + (명사)","from + (명사)","","",[]],"sun:result-from":["from + (명사)","from + (명사)","","result from + 원인 / result in + 결과",[]],"sun:emerge":["from + (명사)","from + (명사)","","",[]],"sun:differ":["from + (명사)","from + (명사)","","",[]],"sun:benefit":["from + (명사)","from + (명사)","","",[]],"sun:graduate":["from + (명사)","from + (명사)","","",[]],"sun:retire":["from + (명사)","from + (명사)","","",[]],"sun:succeed":["in + (명사/-ing)","in + (명사/-ing)","","",[]],"sun:participate":["in + (명사)","in + (명사)","","",[]],"sun:believe":["in + (명사)","in + (명사)","","",[]],"sun:result-in":["in + (명사)","in + (명사)","","result in + 결과 / result from + 원인",[]],"sun:engage":["in + (명사/-ing)","in + (명사/-ing)","","",[]],"sun:persist":["in + (명사/-ing)","in + (명사/-ing)","with + (명사)","",[]],"sun:deal":["with + (명사)","with + (명사)","","",[]],"sun:cope":["with + (명사)","with + (명사)","","",[]],"sun:agree":["with + (명사)","with + (명사)","","",[]],"sun:interfere":["with + (명사)","with + (명사)","in + (명사)","",[]],"sun:communicate":["with + (명사)","with + (명사)","","",[]],"sun:consist":["of + (명사)","of + (명사)","","수동태로 쓰지 않아요. is consisted of (X)",[]],"sun:dream":["of + (명사/-ing)","of + (명사/-ing)","about + (명사/-ing)","",[]],"sun:approve":["of + (명사)","of + (명사)","","",[]],"sun:stare":["at + (명사)","at + (명사)","","",[]],"sun:glance":["at + (명사)","at + (명사)","through + (명사)","",[]],"sun:laugh":["at + (명사)","at + (명사)","","",[]],"sun:protest":["against + (명사)","against + (명사)","about + (명사), at + (명사)","",[]],"sun:discriminate":["against + (명사)","against + (명사)","between (명사) and (명사), (명사) from (명사)","",[]],"sun:worry":["about + (명사)","about + (명사)","","",[]],"sun:complain":["about + (명사)","about + (명사)","of + (명사)","",[]],"tue:get":["(명사) to + 동사원형","(명사) to + 동사원형","","have, make와 뜻은 비슷하지만 get은 to를 써요.",[]],"tue:cause":["(명사) to + 동사원형","(명사) to + 동사원형","","(명사) 자리: 그 일을 하는 사람이나 것이 와요.",[]],"tue:persuade":["(명사) to + 동사원형","(명사) to + 동사원형","(명사) into + -ing","(명사) 자리: 그 일을 하는 사람이나 것이 와요.",[]],"tue:convince-to":["(명사) to + 동사원형","(명사) to + 동사원형","","(명사) 자리: 그 일을 하는 사람이나 것이 와요.",[]],"tue:order":["(명사) to + 동사원형","(명사) to + 동사원형","","(명사) 자리: 그 일을 하는 사람이나 것이 와요.",[]],"tue:teach":["(명사) to + 동사원형","(명사) to + 동사원형","","(명사) 자리: 그 일을 하는 사람이나 것이 와요.",[]],"tue:invite":["(명사) to + 동사원형","(명사) to + 동사원형","","(명사) 자리: 그 일을 하는 사람이나 것이 와요.",[]],"tue:remind":["(명사) to + 동사원형","(명사) to + 동사원형","","(명사) 자리: 그 일을 하는 사람이나 것이 와요.",[]],"tue:warn":["(명사) not to + 동사원형","(명사) not to + 동사원형","(명사) against + -ing","not은 to 앞에 와요.",[]],"tue:permit":["(명사) to + 동사원형","(명사) to + 동사원형","","(명사) 자리: 그 일을 하는 사람이나 것이 와요.",[]],"tue:forbid":["(명사) to + 동사원형","(명사) to + 동사원형","(명사) from + -ing","뜻이 비슷한 prohibit은 (명사) from + -ing예요.",[]],"tue:require":["(명사) to + 동사원형","(명사) to + 동사원형","","(명사) 자리: 그 일을 하는 사람이나 것이 와요.",[]],"tue:request":["(명사) to + 동사원형","(명사) to + 동사원형","","(명사) 자리: 그 일을 하는 사람이나 것이 와요.",[]],"tue:urge":["(명사) to + 동사원형","(명사) to + 동사원형","","(명사) 자리: 그 일을 하는 사람이나 것이 와요.",[]],"tue:instruct":["(명사) to + 동사원형","(명사) to + 동사원형","","(명사) 자리: 그 일을 하는 사람이나 것이 와요.",[]],"tue:motivate":["(명사) to + 동사원형","(명사) to + 동사원형","","(명사) 자리: 그 일을 하는 사람이나 것이 와요.",[]],"tue:inspire":["(명사) to + 동사원형","(명사) to + 동사원형","","(명사) 자리: 그 일을 하는 사람이나 것이 와요.",[]],"tue:lead":["(명사) to + 동사원형","(명사) to + 동사원형","","(명사) 자리: 그 일을 하는 사람이나 것이 와요.",[]],"tue:stimulate":["(명사) to + 동사원형","(명사) to + 동사원형","","(명사) 자리: 그 일을 하는 사람이나 것이 와요.",[]],"tue:accuse":["(명사) of (명사/-ing)","(명사) of (명사/-ing)","","blame은 for, accuse는 of예요.",[]],"tue:convince-of":["(명사) of (명사)","(명사) of (명사)","(명사) that + 주어 + 동사","",[]],"tue:assure":["(명사) of (명사)","(명사) of (명사)","(명사) that + 주어 + 동사","",[]],"tue:relieve":["(명사) of (명사)","(명사) of (명사)","","",[]],"tue:suspect":["(명사) of (명사/-ing)","(명사) of (명사/-ing)","","",[]],"tue:strip":["(명사) of (명사)","(명사) of (명사)","","",[]],"tue:forgive":["(명사) for (명사/-ing)","(명사) for (명사/-ing)","","",[]],"tue:criticize":["(명사) for (명사/-ing)","(명사) for (명사/-ing)","","",[]],"tue:reward":["(명사) for (명사/-ing)","(명사) for (명사/-ing)","","",[]],"tue:arrest":["(명사) for (명사/-ing)","(명사) for (명사/-ing)","","",[]],"tue:mistake":["(명사) for (명사)","(명사) for (명사)","","",[]],"tue:reserve":["(명사) for (명사)","(명사) for (명사)","","",[]],"tue:sacrifice":["(명사) for (명사)","(명사) for (명사)","(명사) to + 동사원형","",[]],"tue:substitute":["(명사) for (명사)","(명사) for (명사)","","앞의 명사가 새로 쓰는 것이에요. 여기서는 꿀을 써요.",[]],"tue:trade":["(명사) for (명사)","(명사) for (명사)","","",[]],"tue:view":["(명사) as (명사)","(명사) as (명사)","","",[]],"tue:treat":["(명사) as (명사)","(명사) as (명사)","","",[]],"tue:use":["(명사) as (명사)","(명사) as (명사)","","",[]],"tue:define":["(명사) as (명사)","(명사) as (명사)","","",[]],"tue:accept":["(명사) as (명사)","(명사) as (명사)","","",[]],"tue:recognize":["(명사) as (명사)","(명사) as (명사)","","",[]],"tue:refer-to":["(명사) as (명사)","(명사) as (명사)","","",[]],"tue:interpret":["(명사) as (명사)","(명사) as (명사)","","",[]],"tue:portray":["(명사) as (명사)","(명사) as (명사)","","",[]],"tue:appoint":["(명사) as (명사)","(명사) as (명사)","(명사) (명사)","as는 빼도 돼요.",[]],"tue:elect":["(명사) as (명사)","(명사) as (명사)","(명사) (명사)","as는 빼도 돼요.",[]],"tue:employ":["(명사) as (명사)","(명사) as (명사)","(명사) to + 동사원형","",[]],"tue:transform":["(명사) into (명사)","(명사) into (명사)","(명사) from (명사) into (명사)","",[]],"tue:convert":["(명사) into (명사)","(명사) into (명사)","(명사) to (명사)","",[]],"tue:make":["(명사) into (명사)","(명사) into (명사)","","",[]],"tue:split":["(명사) into (명사)","(명사) into (명사)","","",[]],"tue:cut":["(명사) into (명사)","(명사) into (명사)","","",[]],"tue:break":["(명사) into (명사)","(명사) into (명사)","","",[]],"tue:pour":["(명사) into (명사)","(명사) into (명사)","","",[]],"tue:base":["(명사) on (명사)","(명사) on (명사)","(명사) upon (명사)","",[]],"tue:focus":["(명사) on (명사)","(명사) on (명사)","","",[]],"tue:impose":["(명사) on (명사)","(명사) on (명사)","(명사) upon (명사)","",[]],"tue:waste":["(명사) on (명사)","(명사) on (명사)","","",[]],"tue:postpone":["+ -ing","-ing","","",[]],"tue:delay":["+ -ing","-ing","","",[]],"tue:dislike":["+ -ing","-ing","","",[]],"tue:quit":["+ -ing","-ing","","",[]],"tue:miss":["+ -ing","-ing","","",[]],"tue:risk":["+ -ing","-ing","","",[]],"tue:resist":["+ -ing","-ing","","",[]],"tue:recall":["+ -ing","-ing","that + 주어 + 동사","",[]],"tue:involve":["+ -ing","-ing","(명사) in (명사)","",[]],"tue:propose":["+ -ing","-ing","to + 동사원형, that + 주어 + 동사","",[]],"tue:recommend":["+ -ing","-ing","that + 주어 + 동사","",[]],"tue:endure":["+ -ing","-ing","","",[]],"tue:justify":["+ -ing","-ing","","",[]],"tue:can't-help":["+ -ing","-ing","","",[]],"tue:can't-stand":["+ -ing","-ing","","",[]],"tue:feel-like":["+ -ing","-ing","","",[]],"tue:object-to":["+ -ing","-ing","","여기서 to는 전치사라서 뒤에 -ing가 와요.",[]],"tue:be-used-to":["+ -ing","-ing","","used to + 동사원형은 \"(예전에) ~하곤 했다\"라는 다른 뜻이에요.",[]],"tue:attempt":["to + 동사원형","to + 동사원형","","",[]],"tue:choose":["to + 동사원형","to + 동사원형","","",[]],"tue:wish":["to + 동사원형","to + 동사원형","for + (명사)","",[]],"tue:tend":["to + 동사원형","to + 동사원형","","",[]],"tue:seek":["to + 동사원형","to + 동사원형","","",[]],"tue:hesitate":["to + 동사원형","to + 동사원형","","",[]],"tue:claim":["to + 동사원형","to + 동사원형","that + 주어 + 동사","",[]],"tue:threaten":["to + 동사원형","to + 동사원형","","",[]],"tue:arrange":["to + 동사원형","to + 동사원형","for (명사) to + 동사원형","",[]],"tue:neglect":["to + 동사원형","to + 동사원형","","",[]],"tue:prepare":["to + 동사원형","to + 동사원형","for + (명사)","",[]],"tue:aim":["to + 동사원형","to + 동사원형","","",[]],"tue:struggle":["to + 동사원형","to + 동사원형","","",[]],"tue:volunteer":["to + 동사원형","to + 동사원형","","",[]],"tue:intend":["to + 동사원형","to + 동사원형","-ing","intend 뒤에는 -ing도 쓸 수 있지만 to가 기본이에요.",[]]};
var VOCAB2={"sun":[["inherit","동","~을 …에게서 물려받다","","",[],["He inherited the house from his grandfather."],"그는 할아버지에게서 그 집을 물려받았다.","inherit","","He <b>inherited</b> the house <b class=\"pk\">from</b> his grandfather.","(명사) from (명사)"],["distinguish","동","~을 …과 구별하다","","",[],["I can't distinguish real diamonds from fake ones."],"나는 진짜 다이아몬드와 가짜를 구별하지 못한다.","distinguish","","I can't <b>distinguish</b> real diamonds <b class=\"pk\">from</b> fake ones.","(명사) from (명사)"],["consist","동","~으로 이루어져 있다","","",[],["Water consists of hydrogen and oxygen."],"물은 수소와 산소로 이루어져 있다.","consist","","Water <b>consists</b> <b class=\"pk\">of</b> hydrogen and oxygen.","of + (명사)"],["engage","동","~에 참여하다","","",[],["They engaged in a long discussion."],"그들은 긴 토론에 참여했다.","engage","e","They <b>engaged</b> <b class=\"pk\">in</b> a long discussion.","in + (명사/-ing)"],["yield","동","~에게 양보하다","","",[],["Drivers must yield to pedestrians."],"운전자는 보행자에게 양보해야 한다.","yield","","Drivers must <b>yield</b> <b class=\"pk\">to</b> pedestrians.","to + (명사)"],["suffer","동","~으로 고생하다","","",[],["She suffers from headaches."],"그녀는 두통으로 고생한다.","suffer","","She <b>suffers</b> <b class=\"pk\">from</b> headaches.","from + (명사)"],["succeed","동","~에 성공하다","","",[],["She succeeded in passing the exam."],"그녀는 시험에 합격하는 데 성공했다.","succeed","","She <b>succeeded</b> <b class=\"pk\">in</b> passing the exam.","in + (명사/-ing)"],["release","동","~을 …에서 풀어 주다","","",[],["They released the bird from the cage."],"그들은 새를 새장에서 풀어 주었다.","release","","They <b>released</b> the bird <b class=\"pk\">from</b> the cage.","(명사) from (명사)"],["associate","동","~을 보면 …을 떠올리다","","",[],["Many people associate summer with the beach."],"많은 사람들이 여름 하면 바닷가를 떠올린다.","associate","","Many people <b>associate</b> summer <b class=\"pk\">with</b> the beach.","(명사) with (명사)"],["combine","동","~을 …과 결합하다","","",[],["This book combines history with fun stories."],"이 책은 역사를 재미있는 이야기와 결합한다.","combine","","This book <b>combines</b> history <b class=\"pk\">with</b> fun stories.","(명사) with (명사)"],["result-from","동","~에서 비롯되다 (뒤가 원인)","","",[],["The accident resulted from a mistake."],"그 사고는 실수에서 비롯되었다.","result","k","The accident <b>resulted</b> <b class=\"pk\">from</b> a mistake.","from + (명사)"],["discriminate","동","~을 차별하다","","",[],["We must not discriminate against anyone."],"우리는 누구도 차별해서는 안 된다.","discriminate","","We must not <b>discriminate</b> <b class=\"pk\">against</b> anyone.","against + (명사)"],["glance","동","~을 힐끗 보다","","",[],["She glanced at her watch."],"그녀는 시계를 힐끗 보았다.","glance","","She <b>glanced</b> <b class=\"pk\">at</b> her watch.","at + (명사)"],["separate","동","~을 …과 분리하다","","",[],["We separate plastic from paper."],"우리는 플라스틱을 종이와 분리한다.","separate","e","We <b>separate</b> plastic <b class=\"pk\">from</b> paper.","(명사) from (명사)"],["retire","동","~에서 은퇴하다","","",[],["He retired from his job."],"그는 직장에서 은퇴했다.","retire","","He <b>retired</b> <b class=\"pk\">from</b> his job.","from + (명사)"],["differ","동","~과 다르다","","",[],["My opinion differs from yours."],"내 의견은 네 의견과 다르다.","differ","","My opinion <b>differs</b> <b class=\"pk\">from</b> yours.","from + (명사)"],["stare","동","~을 빤히 보다","","",[],["He stared at the screen."],"그는 화면을 빤히 보았다.","stare","","He <b>stared</b> <b class=\"pk\">at</b> the screen.","at + (명사)"],["ban","동","…가 ~하는 것을 금지하다","","",[],["The school banned students from using phones in class."],"학교는 학생들이 수업 중에 휴대폰을 쓰는 것을 금지했다.","ban","e","The school <b>banned</b> students <b class=\"pk\">from using</b> phones in class.","(명사) from + -ing"],["grant","동","~을 …에게 주다, 허락하다","","",[],["The school granted permission to the students."],"학교는 학생들에게 허락을 해 주었다.","grant","","The school <b>granted</b> permission <b class=\"pk\">to</b> the students.","(명사) to (명사)"],["belong","동","~의 것이다, ~에 속하다","","",[],["This bag belongs to me."],"이 가방은 내 것이다.","belong","","This bag <b>belongs</b> <b class=\"pk\">to</b> me.","to + (명사)"],["attach","동","~을 …에 붙이다","","",[],["She attached a photo to the email."],"그녀는 이메일에 사진을 붙였다.","attach","","She <b>attached</b> a photo <b class=\"pk\">to</b> the email.","(명사) to (명사)"],["relate","동","~을 …과 관련짓다","","",[],["Relate the story to your own life."],"그 이야기를 네 삶과 관련지어 봐.","relate","","<b>Relate</b> the story <b class=\"pk\">to</b> your own life.","(명사) to (명사)"],["contribute-to","동","~에 도움이 되다, 기여하다","","",[],["Exercise contributes to good health."],"운동은 건강에 도움이 된다.","contribute","k","Exercise <b>contributes</b> <b class=\"pk\">to</b> good health.","to + (명사/-ing)"],["react","동","~에 반응하다","","",[],["He reacted to the news calmly."],"그는 그 소식에 차분하게 반응했다.","react","e","He <b>reacted</b> <b class=\"pk\">to</b> the news calmly.","to + (명사)"],["cope","동","~에 대처하다","","",[],["She coped with the stress well."],"그녀는 스트레스에 잘 대처했다.","cope","","She <b>coped</b> <b class=\"pk\">with</b> the stress well.","with + (명사)"],["share","동","~을 …와 나누다","","",[],["She shared her lunch with me."],"그녀는 점심을 나와 나누어 먹었다.","share","","She <b>shared</b> her lunch <b class=\"pk\">with</b> me.","(명사) with (명사)"],["donate","동","~을 …에 기부하다","","",[],["She donated her old clothes to charity."],"그녀는 헌 옷을 자선 단체에 기부했다.","donate","","She <b>donated</b> her old clothes <b class=\"pk\">to</b> charity.","(명사) to (명사)"],["limit","동","~을 …으로 제한하다","","",[],["My mom limits my screen time to one hour a day."],"엄마는 내 화면 보는 시간을 하루 한 시간으로 제한하신다.","limit","e","My mom <b>limits</b> my screen time <b class=\"pk\">to</b> one hour a day.","(명사) to (명사)"],["entertain","동","~을 …으로 즐겁게 하다","","",[],["He entertained the children with magic tricks."],"그는 마술로 아이들을 즐겁게 했다.","entertain","","He <b>entertained</b> the children <b class=\"pk\">with</b> magic tricks.","(명사) with (명사)"],["register","동","~에 등록하다","","",[],["I registered for the class."],"나는 그 수업에 등록했다.","register","","I <b>registered</b> <b class=\"pk\">for</b> the class.","for + (명사)"],["believe","동","~을 믿다, 신뢰하다","","",[],["I believe in you."],"나는 너를 믿어.","believe","k","I <b>believe</b> <b class=\"pk\">in</b> you.","in + (명사)"],["wait","동","~을 기다리다","","",[],["I am waiting for the bus."],"나는 버스를 기다리고 있다.","wait","k","I am <b>waiting</b> <b class=\"pk\">for</b> the bus.","for + (명사)"],["apologize","동","~에게 사과하다","","",[],["He apologized to me."],"그는 나에게 사과했다.","apologize","","He <b>apologized</b> <b class=\"pk\">to</b> me.","to + (명사)"],["emerge","동","~에서 나오다","","",[],["The sun emerged from behind the clouds."],"해가 구름 뒤에서 나왔다.","emerge","","The sun <b>emerged</b> <b class=\"pk\">from</b> behind the clouds.","from + (명사)"],["transmit","동","~을 …에게 옮기다, 전하다","","",[],["Mosquitoes can transmit the disease to humans."],"모기는 그 병을 사람에게 옮길 수 있다.","transmit","","Mosquitoes can <b>transmit</b> the disease <b class=\"pk\">to</b> humans.","(명사) to (명사)"],["restrict","동","~을 …으로 제한하다(한정하다)","","",[],["The school restricts each class to twenty students."],"그 학교는 한 반을 스무 명으로 제한한다.","restrict","e","The school <b>restricts</b> each class <b class=\"pk\">to</b> twenty students.","(명사) to (명사)"],["protect","동","~을 …으로부터 보호하다","","",[],["Sunscreen protects your skin from the sun."],"선크림은 햇볕으로부터 피부를 보호한다.","protect","","Sunscreen <b>protects</b> your skin <b class=\"pk\">from</b> the sun.","(명사) from (명사)"],["persist","동","~을 끈질기게 계속하다","","",[],["He persisted in asking questions."],"그는 끈질기게 계속 질문했다.","persist","","He <b>persisted</b> <b class=\"pk\">in</b> asking questions.","in + (명사/-ing)"],["discourage","동","…가 ~하지 못하게 말리다","","",[],["My parents discouraged me from quitting the team."],"부모님은 내가 팀을 그만두지 못하게 말리셨다.","discourage","e","My parents <b>discouraged</b> me <b class=\"pk\">from quitting</b> the team.","(명사) from + -ing"],["ask","동","~을 부탁하다, 요청하다","","",[],["He asked for help."],"그는 도움을 요청했다.","ask","k","He <b>asked</b> <b class=\"pk\">for</b> help.","for + (명사)"],["insist","동","~하겠다고 고집하다","","",[],["He insisted on paying for dinner."],"그는 저녁값을 내겠다고 고집했다.","insist","k","He <b>insisted</b> <b class=\"pk\">on</b> paying for dinner.","on + (명사/-ing)"],["assign","동","~을 …에게 맡기다","","",[],["The teacher assigned the task to me."],"선생님은 그 일을 나에게 맡기셨다.","assign","","The teacher <b>assigned</b> the task <b class=\"pk\">to</b> me.","(명사) to (명사)"],["concentrate","동","~에 집중하다","","",[],["I can't concentrate on my work."],"나는 일에 집중할 수가 없다.","concentrate","","I can't <b>concentrate</b> <b class=\"pk\">on</b> my work.","on + (명사)"],["borrow","동","~을 …에게서 빌리다","","",[],["I borrowed a pen from my friend."],"나는 친구에게서 펜을 빌렸다.","borrow","","I <b>borrowed</b> a pen <b class=\"pk\">from</b> my friend.","(명사) from (명사)"],["deliver","동","~을 …에 배달하다","","",[],["He delivers newspapers to our house."],"그는 우리 집에 신문을 배달한다.","deliver","","He <b>delivers</b> newspapers <b class=\"pk\">to</b> our house.","(명사) to (명사)"],["complain","동","~에 대해 불평하다","","",[],["He complained about the noise."],"그는 소음에 대해 불평했다.","complain","","He <b>complained</b> <b class=\"pk\">about</b> the noise.","about + (명사)"],["invite","동","~을 …에 초대하다","","",[],["They invited us to the party."],"그들은 우리를 파티에 초대했다.","invite","k","They <b>invited</b> us <b class=\"pk\">to</b> the party.","(명사) to (명사)"],["respond","동","~에 답하다, 반응하다","","",[],["She responded to my email."],"그녀는 내 이메일에 답했다.","respond","e","She <b>responded</b> <b class=\"pk\">to</b> my email.","to + (명사)"],["lead","동","~로 이어지다","","",[],["Hard work leads to success."],"노력은 성공으로 이어진다.","lead","k","Hard work <b>leads</b> <b class=\"pk\">to</b> success.","to + (명사)"],["approve","동","~에 찬성하다","","",[],["My parents approve of my plan."],"부모님은 내 계획에 찬성하신다.","approve","","My parents <b>approve</b> <b class=\"pk\">of</b> my plan.","of + (명사)"],["cover","동","~을 …으로 덮다","","",[],["She covered the baby with a blanket."],"그녀는 아기를 담요로 덮어 주었다.","cover","","She <b>covered</b> the baby <b class=\"pk\">with</b> a blanket.","(명사) with (명사)"],["save","동","~을 …에서 구하다","","",[],["The firefighter saved the child from the fire."],"소방관은 아이를 불에서 구했다.","save","","The firefighter <b>saved</b> the child <b class=\"pk\">from</b> the fire.","(명사) from (명사)"],["depend","동","~에 의존하다, 달려 있다","","",[],["Children depend on their parents."],"아이들은 부모에게 의존한다.","depend","e","Children <b>depend</b> <b class=\"pk\">on</b> their parents.","on + (명사)"],["result-in","동","~을 낳다 (뒤가 결과)","","",[],["The storm resulted in a power cut."],"폭풍으로 정전이 되었다.","result","k","The storm <b>resulted</b> <b class=\"pk\">in</b> a power cut.","in + (명사)"],["connect","동","~을 …에 연결하다","","",[],["Connect the printer to the computer."],"프린터를 컴퓨터에 연결해라.","connect","","<b>Connect</b> the printer <b class=\"pk\">to</b> the computer.","(명사) to (명사)"],["adapt-noun-to","동","~을 …에 맞게 바꾸다","","",[],["The teacher adapted the lesson to our level."],"선생님은 수업을 우리 수준에 맞게 바꾸셨다.","adapt","k","The teacher <b>adapted</b> the lesson <b class=\"pk\">to</b> our level.","(명사) to (명사)"],["decorate","동","~을 …으로 장식하다","","",[],["We decorated the tree with lights."],"우리는 나무를 전구로 장식했다.","decorate","","We <b>decorated</b> the tree <b class=\"pk\">with</b> lights.","(명사) with (명사)"],["recover","동","~에서 회복하다","","",[],["He recovered from the flu."],"그는 독감에서 회복했다.","recover","","He <b>recovered</b> <b class=\"pk\">from</b> the flu.","from + (명사)"],["confuse","동","~을 …과 헷갈리다","","",[],["I confused him with his brother."],"나는 그를 그의 형제와 헷갈렸다.","confuse","","I <b>confused</b> him <b class=\"pk\">with</b> his brother.","(명사) with (명사)"],["apply-noun-to","동","~을 …에 적용하다","","",[],["We applied the rule to this problem."],"우리는 그 규칙을 이 문제에 적용했다.","apply","k","We <b>applied</b> the rule <b class=\"pk\">to</b> this problem.","(명사) to (명사)"],["participate","동","~에 참가하다","","",[],["We participated in the contest."],"우리는 그 대회에 참가했다.","participate","e","We <b>participated</b> <b class=\"pk\">in</b> the contest.","in + (명사)"],["adapt-to","동","~에 적응하다","","",[],["She adapted to her new school."],"그녀는 새 학교에 적응했다.","adapt","k","She <b>adapted</b> <b class=\"pk\">to</b> her new school.","to + (명사)"],["communicate","동","~와 소통하다","","",[],["She communicates with her friends online."],"그녀는 온라인으로 친구들과 소통한다.","communicate","","She <b>communicates</b> <b class=\"pk\">with</b> her friends online.","with + (명사)"],["infer","동","~을 …에서 추론하다","","",[],["We can infer the meaning from the context."],"우리는 문맥에서 뜻을 추론할 수 있다.","infer","","We can <b>infer</b> the meaning <b class=\"pk\">from</b> the context.","(명사) from (명사)"],["benefit","동","~에서 이익을 얻다","","",[],["Everyone benefits from exercise."],"누구나 운동으로 이익을 얻는다.","benefit","","Everyone <b>benefits</b> <b class=\"pk\">from</b> exercise.","from + (명사)"],["refer","동","~을 참고하다, 언급하다","","",[],["Refer to page 10."],"10쪽을 참고해라.","refer","k","<b>Refer</b> <b class=\"pk\">to</b> page 10.","to + (명사)"],["contribute-noun-to","동","~을 …에 내다, 보태다","","",[],["He contributed ten dollars to the fund."],"그는 기금에 10달러를 냈다.","contribute","k","He <b>contributed</b> ten dollars <b class=\"pk\">to</b> the fund.","(명사) to (명사)"],["apply-for","동","~에 지원하다","","",[],["She applied for the job."],"그녀는 그 일자리에 지원했다.","apply","k","She <b>applied</b> <b class=\"pk\">for</b> the job.","for + (명사)"],["listen","동","~을 듣다","","",[],["Listen to the teacher."],"선생님 말씀을 들어라.","listen","","<b>Listen</b> <b class=\"pk\">to</b> the teacher.","to + (명사)"],["interfere","동","~을 방해하다","","",[],["Don't interfere with my work."],"내 일을 방해하지 마.","interfere","","Don't <b>interfere</b> <b class=\"pk\">with</b> my work.","with + (명사)"],["deal","동","~을 다루다, 처리하다","","",[],["We must deal with this problem."],"우리는 이 문제를 처리해야 한다.","deal","","We must <b>deal</b> <b class=\"pk\">with</b> this problem.","with + (명사)"],["dream","동","~을 꿈꾸다","","",[],["I dream of becoming a pilot."],"나는 조종사가 되는 것을 꿈꾼다.","dream","k","I <b>dream</b> <b class=\"pk\">of</b> becoming a pilot.","of + (명사/-ing)"],["adjust","동","~을 …에 맞게 조절하다","","",[],["Adjust the seat to your height."],"의자를 네 키에 맞게 조절해라.","adjust","","<b>Adjust</b> the seat <b class=\"pk\">to</b> your height.","(명사) to (명사)"],["mix","동","~을 …과 섞다","","",[],["Mix the flour with water."],"밀가루를 물과 섞어라.","mix","","<b>Mix</b> the flour <b class=\"pk\">with</b> water.","(명사) with (명사)"],["expose","동","~을 …에 노출시키다","","",[],["Don't expose your skin to strong sunlight."],"피부를 강한 햇빛에 노출시키지 마라.","expose","","Don't <b>expose</b> your skin <b class=\"pk\">to</b> strong sunlight.","(명사) to (명사)"],["compare","동","~을 …에 비유하다","","",[],["The poet compares life to a journey."],"그 시인은 인생을 여행에 비유한다.","compare","k","The poet <b>compares</b> life <b class=\"pk\">to</b> a journey.","(명사) to (명사)"],["vote","동","~에게 투표하다","","",[],["We voted for her."],"우리는 그녀에게 투표했다.","vote","","We <b>voted</b> <b class=\"pk\">for</b> her.","for + (명사)"],["rely","동","~에 의지하다, 믿다","","",[],["You can rely on me."],"나를 믿어도 돼.","rely","e","You can <b>rely</b> <b class=\"pk\">on</b> me.","on + (명사)"],["worry","동","~에 대해 걱정하다","","",[],["Don't worry about the test."],"시험은 걱정하지 마.","worry","","Don't <b>worry</b> <b class=\"pk\">about</b> the test.","about + (명사)"],["graduate","동","~을 졸업하다","","",[],["She graduated from middle school."],"그녀는 중학교를 졸업했다.","graduate","","She <b>graduated</b> <b class=\"pk\">from</b> middle school.","from + (명사)"],["distract","동","~의 주의를 …에서 딴 데로 돌리다","","",[],["The noise distracted me from my work."],"소음 때문에 나는 일에 집중하지 못했다.","distract","","The noise <b>distracted</b> me <b class=\"pk\">from</b> my work.","(명사) from (명사)"],["protest","동","~에 반대해 항의하다","","",[],["Students protested against the new rule."],"학생들은 새 규칙에 항의했다.","protest","","Students <b>protested</b> <b class=\"pk\">against</b> the new rule.","against + (명사)"],["lend","동","~을 …에게 빌려주다","","",[],["I lent my umbrella to him."],"나는 그에게 우산을 빌려주었다.","lend","","I <b>lent</b> my umbrella <b class=\"pk\">to</b> him.","(명사) to (명사)"],["laugh","동","~을 비웃다, ~을 보고 웃다","","",[],["They laughed at my joke."],"그들은 내 농담에 웃었다.","laugh","","They <b>laughed</b> <b class=\"pk\">at</b> my joke.","at + (명사)"],["help","동","~가 …을 하는 것을 돕다","","",[],["My sister helped me with my homework."],"누나는 내 숙제를 도와주었다.","help","k","My sister <b>helped</b> me <b class=\"pk\">with</b> my homework.","(명사) with (명사)"],["search","동","~을 찾다","","",[],["They searched for the lost dog."],"그들은 잃어버린 개를 찾아다녔다.","search","e","They <b>searched</b> <b class=\"pk\">for</b> the lost dog.","for + (명사)"],["agree","동","~에게 동의하다","","",[],["I agree with you."],"나는 너에게 동의한다.","agree","k","I <b>agree</b> <b class=\"pk\">with</b> you.","with + (명사)"],["remove","동","~을 …에서 없애다","","",[],["She removed the stain from her shirt."],"그녀는 셔츠에서 얼룩을 없앴다.","remove","","She <b>removed</b> the stain <b class=\"pk\">from</b> her shirt.","(명사) from (명사)"]],"tue":[["relieve","동","~에게서 …을 덜어 주다","","",[],["The robot relieves us of hard work."],"그 로봇은 우리에게서 힘든 일을 덜어 준다.","relieve","","The robot <b>relieves</b> us <b class=\"pk\">of</b> hard work.","(명사) of (명사)"],["seek","동","~하려고 노력하다","","",[],["They seek to improve the school."],"그들은 학교를 더 좋게 만들려고 노력한다.","seek","e","They <b>seek</b> <b class=\"pk\">to improve</b> the school.","to + 동사원형"],["get","동","(부탁·설득해서) …가 ~하게 하다","","",[],["I got him to fix my bike."],"나는 그에게 내 자전거를 고치게 했다.","get","k","I <b>got</b> him <b class=\"pk\">to fix</b> my bike.","(명사) to + 동사원형"],["reward","동","…에 대해 ~에게 상을 주다","","",[],["The coach rewarded us for our hard work."],"코치는 우리의 노력에 대해 상을 주었다.","reward","","The coach <b>rewarded</b> us <b class=\"pk\">for</b> our hard work.","(명사) for (명사/-ing)"],["recall","동","(~한 것을) 기억해 내다","","",[],["I recall seeing him at the library."],"나는 도서관에서 그를 본 기억이 난다.","recall","e","I <b>recall</b> <b class=\"pk\">seeing</b> him at the library.","+ -ing"],["recommend","동","추천하다, 권하다","","",[],["I recommend booking the tickets early."],"표를 일찍 예매하는 것을 추천한다.","recommend","","I <b>recommend</b> <b class=\"pk\">booking</b> the tickets early.","+ -ing"],["employ","동","~을 …으로 고용하다","","",[],["The hotel employed him as a cook."],"그 호텔은 그를 요리사로 고용했다.","employ","e","The hotel <b>employed</b> him <b class=\"pk\">as</b> a cook.","(명사) as (명사)"],["sacrifice","동","~을 …을 위해 희생하다","","",[],["He sacrificed his free time for his family."],"그는 가족을 위해 자유 시간을 희생했다.","sacrifice","","He <b>sacrificed</b> his free time <b class=\"pk\">for</b> his family.","(명사) for (명사)"],["stimulate","동","…을 자극해서 ~하게 하다","","",[],["Good questions stimulate students to think more."],"좋은 질문은 학생들이 더 생각하도록 자극한다.","stimulate","","Good questions <b>stimulate</b> students <b class=\"pk\">to think</b> more.","(명사) to + 동사원형"],["break","동","~을 …으로 쪼개다","","",[],["She broke the chocolate into pieces."],"그녀는 초콜릿을 여러 조각으로 쪼갰다.","break","k","She <b>broke</b> the chocolate <b class=\"pk\">into</b> pieces.","(명사) into (명사)"],["pour","동","~을 …에 붓다","","",[],["Pour the milk into the glass."],"우유를 잔에 부어라.","pour","","<b>Pour</b> the milk <b class=\"pk\">into</b> the glass.","(명사) into (명사)"],["attempt","동","시도하다","","",[],["He attempted to climb the mountain."],"그는 그 산에 오르려고 시도했다.","attempt","e","He <b>attempted</b> <b class=\"pk\">to climb</b> the mountain.","to + 동사원형"],["interpret","동","~을 …으로 해석하다","","",[],["I interpreted her silence as a yes."],"나는 그녀의 침묵을 승낙으로 해석했다.","interpret","","I <b>interpreted</b> her silence <b class=\"pk\">as</b> a yes.","(명사) as (명사)"],["urge","동","…에게 ~하라고 강하게 권하다","","",[],["The doctor urged him to stop smoking."],"의사는 그에게 담배를 끊으라고 강하게 권했다.","urge","","The doctor <b>urged</b> him <b class=\"pk\">to stop</b> smoking.","(명사) to + 동사원형"],["hesitate","동","망설이다","","",[],["Don't hesitate to ask questions."],"망설이지 말고 질문해.","hesitate","","Don't <b>hesitate</b> <b class=\"pk\">to ask</b> questions.","to + 동사원형"],["make","동","~을 …으로 만들다","","",[],["We made the grapes into juice."],"우리는 포도를 주스로 만들었다.","make","k","We <b>made</b> the grapes <b class=\"pk\">into</b> juice.","(명사) into (명사)"],["cut","동","~을 …으로 자르다","","",[],["Cut the apple into small pieces."],"사과를 작은 조각으로 잘라라.","cut","k","<b>Cut</b> the apple <b class=\"pk\">into</b> small pieces.","(명사) into (명사)"],["view","동","~을 …으로 여기다","","",[],["We view failure as a chance to learn."],"우리는 실패를 배울 기회로 여긴다.","view","e","We <b>view</b> failure <b class=\"pk\">as</b> a chance to learn.","(명사) as (명사)"],["forgive","동","…에 대해 ~을 용서하다","","",[],["She forgave me for my mistake."],"그녀는 내 실수를 용서해 주었다.","forgive","","She <b>forgave</b> me <b class=\"pk\">for</b> my mistake.","(명사) for (명사/-ing)"],["volunteer","동","(자진해서) ~하겠다고 하다","","",[],["He volunteered to help us."],"그는 자진해서 우리를 돕겠다고 했다.","volunteer","","He <b>volunteered</b> <b class=\"pk\">to help</b> us.","to + 동사원형"],["criticize","동","… 때문에 ~을 비판하다","","",[],["People criticized the mayor for the decision."],"사람들은 그 결정 때문에 시장을 비판했다.","criticize","","People <b>criticized</b> the mayor <b class=\"pk\">for</b> the decision.","(명사) for (명사/-ing)"],["can't-stand","동","~하는 것을 못 참다","","",[],["I can't stand waiting in line."],"나는 줄 서서 기다리는 것을 못 참는다.","can't stand","e","I <b>can't stand</b> <b class=\"pk\">waiting</b> in line.","+ -ing"],["order","동","…에게 ~하라고 명령하다","","",[],["The officer ordered them to stop."],"경찰관은 그들에게 멈추라고 명령했다.","order","e","The officer <b>ordered</b> them <b class=\"pk\">to stop</b>.","(명사) to + 동사원형"],["invite","동","…에게 ~하자고 청하다","","",[],["She invited me to have dinner with her."],"그녀는 나에게 저녁을 같이 먹자고 청했다.","invite","k","She <b>invited</b> me <b class=\"pk\">to have</b> dinner with her.","(명사) to + 동사원형"],["aim","동","~하는 것을 목표로 하다","","",[],["We aim to finish by Friday."],"우리는 금요일까지 끝내는 것을 목표로 한다.","aim","","We <b>aim</b> <b class=\"pk\">to finish</b> by Friday.","to + 동사원형"],["portray","동","~을 …으로 그리다, 묘사하다","","",[],["The movie portrays him as a hero."],"그 영화는 그를 영웅으로 그린다.","portray","e","The movie <b>portrays</b> him <b class=\"pk\">as</b> a hero.","(명사) as (명사)"],["waste","동","~을 …에 낭비하다","","",[],["Don't waste your money on useless things."],"쓸모없는 것에 돈을 낭비하지 마라.","waste","","Don't <b>waste</b> your money <b class=\"pk\">on</b> useless things.","(명사) on (명사)"],["struggle","동","~하려고 애쓰다","","",[],["She struggled to open the jar."],"그녀는 병을 열려고 애썼다.","struggle","e","She <b>struggled</b> <b class=\"pk\">to open</b> the jar.","to + 동사원형"],["split","동","~을 …으로 나누다","","",[],["The teacher split the class into four teams."],"선생님은 반을 네 팀으로 나눴다.","split","e","The teacher <b>split</b> the class <b class=\"pk\">into</b> four teams.","(명사) into (명사)"],["persuade","동","…가 ~하도록 설득하다","","",[],["She persuaded me to join the club."],"그녀는 나를 설득해 동아리에 들게 했다.","persuade","","She <b>persuaded</b> me <b class=\"pk\">to join</b> the club.","(명사) to + 동사원형"],["transform","동","~을 …으로 완전히 바꾸다","","",[],["The artist transformed the old factory into a museum."],"그 예술가는 낡은 공장을 박물관으로 바꿨다.","transform","e","The artist <b>transformed</b> the old factory <b class=\"pk\">into</b> a museum.","(명사) into (명사)"],["teach","동","…에게 ~하는 것을 가르치다","","",[],["My dad taught me to swim."],"아빠는 나에게 수영을 가르쳐 주셨다.","teach","k","My dad <b>taught</b> me <b class=\"pk\">to swim</b>.","(명사) to + 동사원형"],["threaten","동","~하겠다고 위협하다","","",[],["They threatened to call the police."],"그들은 경찰을 부르겠다고 위협했다.","threaten","","They <b>threatened</b> <b class=\"pk\">to call</b> the police.","to + 동사원형"],["strip","동","~에게서 …을 박탈하다","","",[],["They stripped him of his title."],"그들은 그에게서 타이틀을 박탈했다.","strip","","They <b>stripped</b> him <b class=\"pk\">of</b> his title.","(명사) of (명사)"],["use","동","~을 …으로 사용하다","","",[],["She used the box as a chair."],"그녀는 그 상자를 의자로 사용했다.","use","k","She <b>used</b> the box <b class=\"pk\">as</b> a chair.","(명사) as (명사)"],["request","동","…에게 ~해 달라고 요청하다","","",[],["They requested visitors to turn off their phones."],"그들은 방문객에게 휴대폰을 꺼 달라고 요청했다.","request","","They <b>requested</b> visitors <b class=\"pk\">to turn</b> off their phones.","(명사) to + 동사원형"],["instruct","동","…에게 ~하라고 지시하다","","",[],["The coach instructed us to run two laps."],"코치는 우리에게 두 바퀴를 뛰라고 지시했다.","instruct","e","The coach <b>instructed</b> us <b class=\"pk\">to run</b> two laps.","(명사) to + 동사원형"],["assure","동","~에게 …을 장담하다","","",[],["They assured me of their support."],"그들은 나에게 지지를 장담했다.","assure","","They <b>assured</b> me <b class=\"pk\">of</b> their support.","(명사) of (명사)"],["tend","동","~하는 경향이 있다","","",[],["People tend to eat more in winter."],"사람들은 겨울에 더 많이 먹는 경향이 있다.","tend","","People <b>tend</b> <b class=\"pk\">to eat</b> more in winter.","to + 동사원형"],["refer-to","동","~을 …이라고 부르다","","",[],["People refer to him as the King."],"사람들은 그를 왕이라고 부른다.","refer to","","People <b>refer to</b> him <b class=\"pk\">as</b> the King.","(명사) as (명사)"],["recognize","동","~을 …으로 인정하다","","",[],["Everyone recognizes her as a great artist."],"모두가 그녀를 훌륭한 예술가로 인정한다.","recognize","","Everyone <b>recognizes</b> her <b class=\"pk\">as</b> a great artist.","(명사) as (명사)"],["require","동","…가 ~할 것을 요구하다","","",[],["The school requires students to wear uniforms."],"그 학교는 학생들이 교복을 입을 것을 요구한다.","require","","The school <b>requires</b> students <b class=\"pk\">to wear</b> uniforms.","(명사) to + 동사원형"],["convert","동","~을 …으로 바꾸다, 개조하다","","",[],["They converted the garage into a bedroom."],"그들은 차고를 침실로 개조했다.","convert","e","They <b>converted</b> the garage <b class=\"pk\">into</b> a bedroom.","(명사) into (명사)"],["arrest","동","… 때문에 ~을 체포하다","","",[],["The police arrested him for theft."],"경찰은 절도죄로 그를 체포했다.","arrest","","The police <b>arrested</b> him <b class=\"pk\">for</b> theft.","(명사) for (명사/-ing)"],["prepare","동","준비하다","","",[],["We are preparing to leave."],"우리는 떠날 준비를 하고 있다.","prepare","","We are <b>preparing</b> <b class=\"pk\">to leave</b>.","to + 동사원형"],["warn","동","…에게 ~하지 말라고 경고하다","","",[],["The sign warns people not to swim here."],"그 표지판은 사람들에게 여기서 수영하지 말라고 경고한다.","warn","","The sign <b>warns</b> people <b class=\"pk\">not to swim</b> here.","(명사) not to + 동사원형"],["choose","동","~하기로 선택하다","","",[],["We chose to stay home."],"우리는 집에 있기로 했다.","choose","","We <b>chose</b> <b class=\"pk\">to stay</b> home.","to + 동사원형"],["mistake","동","~을 …으로 착각하다","","",[],["I mistook her for her twin sister."],"나는 그녀를 그녀의 쌍둥이 자매로 착각했다.","mistake","","I <b>mistook</b> her <b class=\"pk\">for</b> her twin sister.","(명사) for (명사)"],["neglect","동","(해야 할 일을) 하지 않다","","",[],["He neglected to lock the door."],"그는 문을 잠그지 않았다.","neglect","","He <b>neglected</b> <b class=\"pk\">to lock</b> the door.","to + 동사원형"],["elect","동","~을 …으로 뽑다","","",[],["We elected him as class president."],"우리는 그를 반장으로 뽑았다.","elect","","We <b>elected</b> him <b class=\"pk\">as</b> class president.","(명사) as (명사)"],["can't-help","동","~하지 않을 수 없다","","",[],["I can't help laughing."],"나는 웃지 않을 수 없다.","can't help","","I <b>can't help</b> <b class=\"pk\">laughing</b>.","+ -ing"],["focus","동","~을 …에 집중하다","","",[],["Focus your attention on the road."],"길에 주의를 집중해라.","focus","","<b>Focus</b> your attention <b class=\"pk\">on</b> the road.","(명사) on (명사)"],["claim","동","~라고 주장하다","","",[],["He claims to know the answer."],"그는 답을 안다고 주장한다.","claim","","He <b>claims</b> <b class=\"pk\">to know</b> the answer.","to + 동사원형"],["convince-of","동","~에게 …을 확신시키다","","",[],["He convinced us of his honesty."],"그는 우리에게 자신의 정직함을 확신시켰다.","convince","k","He <b>convinced</b> us <b class=\"pk\">of</b> his honesty.","(명사) of (명사)"],["accept","동","~을 …으로 받아들이다","","",[],["They accepted him as their leader."],"그들은 그를 지도자로 받아들였다.","accept","","They <b>accepted</b> him <b class=\"pk\">as</b> their leader.","(명사) as (명사)"],["feel-like","동","~하고 싶다","","",[],["I feel like eating pizza."],"나는 피자를 먹고 싶다.","feel like","","I <b>feel like</b> <b class=\"pk\">eating</b> pizza.","+ -ing"],["treat","동","~을 …으로 대하다","","",[],["They treat me as an adult."],"그들은 나를 어른으로 대한다.","treat","","They <b>treat</b> me <b class=\"pk\">as</b> an adult.","(명사) as (명사)"],["remind","동","…에게 ~하라고 다시 알려 주다","","",[],["Remind me to call Grandma."],"할머니께 전화하라고 나에게 알려 줘.","remind","","<b>Remind</b> me <b class=\"pk\">to call</b> Grandma.","(명사) to + 동사원형"],["involve","동","포함하다","","",[],["My job involves meeting many people."],"내 일에는 많은 사람을 만나는 것이 포함된다.","involve","","My job <b>involves</b> <b class=\"pk\">meeting</b> many people.","+ -ing"],["inspire","동","…가 ~하도록 영감을 주다","","",[],["Her story inspired me to write a book."],"그녀의 이야기는 내가 책을 쓰도록 영감을 주었다.","inspire","","Her story <b>inspired</b> me <b class=\"pk\">to write</b> a book.","(명사) to + 동사원형"],["permit","동","…가 ~하는 것을 허락하다","","",[],["They don't permit visitors to take photos."],"그들은 방문객이 사진 찍는 것을 허락하지 않는다.","permit","e","They don't <b>permit</b> visitors <b class=\"pk\">to take</b> photos.","(명사) to + 동사원형"],["justify","동","정당화하다","","",[],["Nothing can justify hurting animals."],"어떤 것도 동물을 해치는 것을 정당화할 수 없다.","justify","","Nothing can <b>justify</b> <b class=\"pk\">hurting</b> animals.","+ -ing"],["base","동","~의 바탕을 …에 두다","","",[],["They based the movie on a true story."],"그들은 실화를 바탕으로 그 영화를 만들었다.","base","","They <b>based</b> the movie <b class=\"pk\">on</b> a true story.","(명사) on (명사)"],["resist","동","참다","","",[],["I couldn't resist eating the last cookie."],"나는 마지막 쿠키를 먹지 않고는 못 배겼다.","resist","e","I couldn't <b>resist</b> <b class=\"pk\">eating</b> the last cookie.","+ -ing"],["impose","동","~을 …에 부과하다","","",[],["The government imposed a new tax on sugar."],"정부는 설탕에 새 세금을 부과했다.","impose","","The government <b>imposed</b> a new tax <b class=\"pk\">on</b> sugar.","(명사) on (명사)"],["postpone","동","미루다, 연기하다","","",[],["They postponed holding the meeting."],"그들은 회의 여는 것을 미뤘다.","postpone","e","They <b>postponed</b> <b class=\"pk\">holding</b> the meeting.","+ -ing"],["intend","동","~할 작정이다","","",[],["I intend to study abroad."],"나는 유학할 작정이다.","intend","e","I <b>intend</b> <b class=\"pk\">to study</b> abroad.","to + 동사원형"],["delay","동","미루다, 늦추다","","",[],["He delayed telling her the truth."],"그는 그녀에게 사실을 말하는 것을 미뤘다.","delay","e","He <b>delayed</b> <b class=\"pk\">telling</b> her the truth.","+ -ing"],["endure","동","견디다","","",[],["He can't endure being alone."],"그는 혼자 있는 것을 견디지 못한다.","endure","e","He can't <b>endure</b> <b class=\"pk\">being</b> alone.","+ -ing"],["cause","동","(원인이 되어) …가 ~하게 만들다","","",[],["The storm caused the tree to fall."],"폭풍 때문에 그 나무가 쓰러졌다.","cause","k","The storm <b>caused</b> the tree <b class=\"pk\">to fall</b>.","(명사) to + 동사원형"],["reserve","동","~을 …을 위해 예약하다","","",[],["I reserved a table for four people."],"나는 네 명 자리를 예약했다.","reserve","","I <b>reserved</b> a table <b class=\"pk\">for</b> four people.","(명사) for (명사)"],["arrange","동","~하기로 정하다","","",[],["We arranged to meet at six."],"우리는 6시에 만나기로 정했다.","arrange","e","We <b>arranged</b> <b class=\"pk\">to meet</b> at six.","to + 동사원형"],["wish","동","바라다","","",[],["I wish to speak to the principal."],"저는 교장 선생님과 이야기하고 싶습니다.","wish","e","I <b>wish</b> <b class=\"pk\">to speak</b> to the principal.","to + 동사원형"],["forbid","동","…가 ~하는 것을 금지하다","","",[],["Her parents forbade her to go out at night."],"그녀의 부모님은 그녀가 밤에 나가는 것을 금지했다.","forbid","e","Her parents <b>forbade</b> her <b class=\"pk\">to go</b> out at night.","(명사) to + 동사원형"],["be-used-to","동","~하는 데 익숙하다","","",[],["She is used to getting up early."],"그녀는 일찍 일어나는 데 익숙하다.","be used to","","She <b>is used to</b> <b class=\"pk\">getting</b> up early.","+ -ing"],["accuse","동","~가 …했다고 비난하다, 고발하다","","",[],["She accused him of lying."],"그녀는 그가 거짓말했다고 비난했다.","accuse","","She <b>accused</b> him <b class=\"pk\">of</b> lying.","(명사) of (명사/-ing)"],["miss","동","(~하던 것을) 그리워하다","","",[],["I miss playing with my old friends."],"나는 옛 친구들과 놀던 것이 그립다.","miss","","I <b>miss</b> <b class=\"pk\">playing</b> with my old friends.","+ -ing"],["substitute","동","~을 … 대신 쓰다","","",[],["You can substitute honey for sugar."],"설탕 대신 꿀을 쓸 수 있다.","substitute","","You can <b>substitute</b> honey <b class=\"pk\">for</b> sugar.","(명사) for (명사)"],["object-to","동","~하는 것에 반대하다","","",[],["They object to cutting down the trees."],"그들은 나무를 베는 것에 반대한다.","object to","","They <b>object to</b> <b class=\"pk\">cutting</b> down the trees.","+ -ing"],["convince-to","동","…가 ~하도록 납득시키다","","",[],["My friend convinced me to try the food."],"친구가 나를 설득해 그 음식을 먹어 보게 했다.","convince","k","My friend <b>convinced</b> me <b class=\"pk\">to try</b> the food.","(명사) to + 동사원형"],["dislike","동","싫어하다","","",[],["I dislike getting up early."],"나는 일찍 일어나는 것을 싫어한다.","dislike","e","I <b>dislike</b> <b class=\"pk\">getting</b> up early.","+ -ing"],["define","동","~을 …이라고 정의하다","","",[],["Some people define success as happiness."],"어떤 사람들은 성공을 행복이라고 정의한다.","define","","Some people <b>define</b> success <b class=\"pk\">as</b> happiness.","(명사) as (명사)"],["lead","동","…가 ~하도록 이끌다","","",[],["His advice led me to change my plan."],"그의 충고로 나는 계획을 바꾸게 되었다.","lead","k","His advice <b>led</b> me <b class=\"pk\">to change</b> my plan.","(명사) to + 동사원형"],["trade","동","~을 …과 맞바꾸다","","",[],["He traded his apple for my orange."],"그는 자기 사과를 내 오렌지와 맞바꿨다.","trade","k","He <b>traded</b> his apple <b class=\"pk\">for</b> my orange.","(명사) for (명사)"],["risk","동","~할 위험을 무릅쓰다","","",[],["He risked losing all his money."],"그는 돈을 모두 잃을 위험을 무릅썼다.","risk","","He <b>risked</b> <b class=\"pk\">losing</b> all his money.","+ -ing"],["suspect","동","~가 …했다고 의심하다","","",[],["The police suspected him of lying."],"경찰은 그가 거짓말했다고 의심했다.","suspect","","The police <b>suspected</b> him <b class=\"pk\">of</b> lying.","(명사) of (명사/-ing)"],["motivate","동","…가 ~하도록 동기를 주다","","",[],["This video motivated me to exercise."],"이 영상은 내가 운동하도록 동기를 주었다.","motivate","","This video <b>motivated</b> me <b class=\"pk\">to exercise</b>.","(명사) to + 동사원형"],["quit","동","그만두다","","",[],["My uncle quit smoking."],"삼촌은 담배를 끊었다.","quit","e","My uncle <b>quit</b> <b class=\"pk\">smoking</b>.","+ -ing"],["appoint","동","~을 …으로 임명하다","","",[],["They appointed her as team leader."],"그들은 그녀를 팀장으로 임명했다.","appoint","","They <b>appointed</b> her <b class=\"pk\">as</b> team leader.","(명사) as (명사)"],["propose","동","제안하다","","",[],["He proposed taking a short break."],"그는 잠깐 쉬자고 제안했다.","propose","e","He <b>proposed</b> <b class=\"pk\">taking</b> a short break.","+ -ing"]]};
(function(){
if(!document.getElementById('app') || typeof VOCAB2==='undefined') return;
var css = [
'*{box-sizing:border-box}',
'body{margin:0;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;background:#f3f5f9;color:#111827;-webkit-text-size-adjust:100%}',
'.wrap{max-width:1180px;margin:0 auto;padding:12px 12px 80px}',
'h1{font-size:23px;margin:4px 0 4px}',
'.sub{color:#4b5563;font-size:16px;margin:0 0 12px;line-height:1.5}',
'.card{background:#fff;border-radius:18px;padding:20px;box-shadow:0 2px 10px rgba(20,30,60,.07);margin-bottom:14px}',
'button{font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}',
'.btn{display:block;width:100%;padding:16px 20px;font-size:20px;border:0;border-radius:14px;background:#2f5fd0;color:#fff;font-weight:800;margin-top:10px}',
'.btn.gray{background:#e5e7eb;color:#111827}',
'.btn.green{background:#1f8a47}',
'.btn.line{background:#fff;color:#b42318;border:2px solid #f1b0aa}',
'.setbtn{display:flex;align-items:center;justify-content:space-between;width:100%;max-width:720px;padding:18px;border:2px solid #d1d5db;border-radius:16px;background:#fff;margin-top:10px;font-size:20px;font-weight:800;color:#111827;text-align:left}',
'.setbtn.pass{border-color:#1f8a47;background:#ecf9f0}',
'.setbtn.go{border-color:#2f5fd0}',
'.badge{font-size:15px;font-weight:800;padding:5px 12px;border-radius:20px;background:#e8efff;color:#2448a8;white-space:nowrap}',
'.badge.ok{background:#1f8a47;color:#fff}',
'.badge.mid{background:#fff1db;color:#9a4a00}',
'.bar{height:12px;background:#e5e7eb;border-radius:8px;overflow:hidden;margin:10px 0 4px}',
'.bar>i{display:block;height:100%;background:#1f8a47;border-radius:8px}',
'.done{background:#1f8a47;color:#fff;border-radius:18px;padding:22px;text-align:center;font-size:22px;font-weight:800;margin-bottom:14px;max-width:720px}',
'.done small{display:block;font-size:16px;font-weight:600;margin-top:6px}',
'.narrow{max-width:720px}',
'.top-nav{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px}',
'.link{border:0;background:none;color:#2f5fd0;font-size:17px;font-weight:800;padding:8px 0}',
'.sbar{position:sticky;top:0;z-index:5;background:#f3f5f9;padding:6px 0 6px;display:flex;align-items:center;gap:10px}',
'.sbar .t{font-size:18px;font-weight:800;flex:1}',
'.sbar .go{border:0;border-radius:12px;background:#2f5fd0;color:#fff;font-weight:800;font-size:17px;padding:10px 16px}','.sbar{flex-wrap:wrap}','.hb{border:2px solid #c7d2fe;border-radius:12px;background:#fff;color:#1d3f8f;font-weight:800;font-size:15px;padding:8px 12px}','.hb.on{background:#1d3f8f;color:#fff;border-color:#1d3f8f}','.hide-en tr:not(.rev) td.w,.hide-ko tr:not(.rev) td.m{color:transparent !important;background:#e5e7eb !important;background-clip:content-box !important;border-radius:6px}','.hide-en tr:not(.rev) td.w small,.hide-en tr:not(.rev) td.w::after{visibility:hidden}','.hide-en tr:not(.rev) td.s b{color:transparent;background:#e5e7eb;border-radius:4px}','.hide-en td.w,.hide-ko td.m{cursor:pointer}','.hide-pos tr:not(.rev):not(.revp) td.w small{color:transparent !important;background:#e5e7eb;border-radius:4px;cursor:pointer}',
'table.vt{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 1px 6px rgba(20,30,60,.06)}',
'.vt th{background:#1f2937;color:#fff;font-size:13px;font-weight:700;text-align:left;padding:5px 8px;z-index:4}',
'.vt td{border-top:1px solid #e5e7eb;padding:1px 6px;vertical-align:middle}',
'.vt tr:nth-child(even) td{background:#f8fafc}',
'.vt .n{width:30px;color:#9ca3af;font-size:12px;text-align:right;padding-right:4px}',
'.vt .w{width:150px;font-size:16px;font-weight:800;color:#1d3f8f;white-space:nowrap}',
'.vt .w small{font-size:11px;color:#6b7280;font-weight:700;margin-left:4px}',
'.vt .m{width:170px;font-size:14px;font-weight:700;line-height:1.2}',
'.vt .s{font-size:13px;line-height:1.22;color:#1f2937}',
'.vt .s div{padding:0}',
'.vt .s b{color:#c2410c}',
'.vt [data-say]{cursor:pointer}','[data-say]{cursor:pointer;-webkit-tap-highlight-color:rgba(37,99,235,.2)}','[data-say]::after{content:"🔊";display:inline-block;margin-left:5px;padding:0 4px;border-radius:6px;background:#dbeafe;font-size:.85em;line-height:1.35;vertical-align:1px}','.say-on{background:#fef9c3 !important}',
'@media(min-width:1000px){.vt .s{font-size:14px}.vt .w{width:170px}.vt .m{width:200px}}',
'@media(max-width:600px){.vt .w{width:auto;font-size:16px}.vt .m{width:auto;font-size:14px}.vt .s{font-size:13px}}',
'.qwrap{max-width:820px;margin:0 auto}',
'.qcard{background:#fff;border-radius:20px;padding:22px 22px 20px;box-shadow:0 3px 14px rgba(20,30,60,.10);border:2px solid #e5e7eb}',
'.qnum{color:#374151;font-size:18px;font-weight:800;display:flex;justify-content:space-between}',
'.qtitle{font-size:20px;color:#111827;margin:16px 0 8px;font-weight:800}',
'.qsent{font-size:28px;line-height:1.55;font-weight:700;color:#0b1220;margin:6px 0 8px}',
'.qsent b{color:#c2410c}',
'.blank{display:inline-block;min-width:130px;border-bottom:4px solid #2f5fd0;text-align:center;color:#2f5fd0}',
'.opts{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}',
'.opt{padding:20px 10px;font-size:25px;font-weight:800;border:3px solid #9ca3af;border-radius:16px;background:#fff;color:#0b1220;min-height:78px}',
'.opt.k{font-size:22px}',
'.opt.right{border-color:#1f8a47;background:#dcf5e5;color:#11602f}',
'.opt.wrong{border-color:#d92d20;background:#fde4e2;color:#a3160d}',
'.opt:disabled{cursor:default}',
'.fb{margin-top:16px;font-size:22px;font-weight:800;min-height:30px}',
'.fb.r{color:#14803c}.fb.x{color:#c4320a}',
'.vt td.pen,.vt th.pen{width:74px;min-width:74px;padding:0 !important;border-left:1px solid #e5e7eb;border-right:1px solid #e5e7eb;touch-action:none}',
'.vt td.pen{background:#fff !important}',
'.vt th.pen{font-size:12px;text-align:center}',
'.pc{display:block;touch-action:none}',
'.vt .s .ko{color:#4b5563;font-size:.95em}',".vt .fm{display:inline-block;white-space:nowrap;font-size:.92em;font-weight:700;color:#c2410c}",".vt .fm.br{display:block}","html body .vt.vf td.w{width:178px;white-space:normal;line-height:1.3}","@media(min-width:1000px){html body .vt.vf td.w{width:318px}}",".vt .s .pt{color:#9a3412;font-weight:600;font-size:.95em}",".hide-en tr:not(.rev) td.w .fm,.hide-en tr:not(.rev) td.s .pt,.hide-ko tr:not(.rev) td.s .pt{visibility:hidden}",".tpair{flex:1;display:flex;gap:8px;min-width:0}",".tpair .tf{flex:1.2;border-color:#c2410c;background:#fffaf5}",".tf i{position:absolute;left:6px;top:2px;font-style:normal;font-size:11px;font-weight:700;color:#c2410c}","@media(max-width:999px){.tpair{flex-direction:column;gap:6px}.tpair .tbox{flex:none;width:auto}}",".tdemo{background:#fff7ed;border:1.5px solid #fdba74;border-radius:12px;padding:8px 12px;margin-bottom:8px;font-size:14px;color:#374151}",".tdemo b{color:#c2410c}",".tdg{display:grid;grid-template-columns:repeat(auto-fit,minmax(255px,1fr));gap:6px 12px;margin-top:6px}",".tdg div{display:flex;align-items:center;gap:5px;white-space:nowrap}",".tdg strong{color:#1e3a8a;font-size:16px;min-width:46px}",".tdg span{border:1.5px solid #9aa3b2;border-radius:7px;background:#fff;padding:3px 7px;color:#1d4ed8;font-weight:700}",".tdg span.o{border-color:#c2410c}",".mlab{font-size:12px;color:#c2410c;font-weight:700}",
'.hide-ko tr:not(.rev) td.s .ko{color:transparent;background:#e5e7eb;border-radius:4px}',
'.pbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:14px;color:#4b5563;margin:0 0 6px}',
'.hb.sm{font-size:13px;padding:5px 10px}',
'.giveup-s{border:1px solid #d1d5db;background:#fff;color:#6b7280;border-radius:10px;font-size:13px;font-weight:700;padding:5px 10px}',
'.qtype{color:#2f5fd0}',
'.qdone{color:#6b7280;font-size:15px}',
'.qword{font-size:40px;font-weight:900;color:#1d3f8f;margin:4px 0 6px}',
'.qmean{font-size:32px;font-weight:900;color:#1d3f8f;margin:4px 0 6px}',
'.qeasy{font-size:22px;line-height:1.5;color:#1f2937;margin:4px 0}',
'.qeasy b{color:#c2410c}',
'.qko{font-size:17px;color:#4b5563}',
'.opt.sel{border-color:#2f5fd0;background:#e0e9ff;color:#1d3f8f}',
'.qnav{display:flex;justify-content:space-between;gap:10px;margin-top:16px}',
'.nb{flex:1;border:2px solid #c7d2fe;background:#fff;color:#1d3f8f;border-radius:14px;font-size:18px;font-weight:800;padding:12px}',
'.nb:disabled{opacity:.35}',
'.qleft{font-size:17px;font-weight:800;color:#9a4a00;margin-top:12px}',
'.mine{font-size:12px;color:#b42318;font-weight:700;margin-top:2px}',
'.tr{font-size:19px;color:#374151;margin-top:6px;line-height:1.5}',
'.giveup{display:block;margin:18px auto 0;border:2px solid #d1d5db;background:#fff;color:#374151;border-radius:12px;font-size:17px;font-weight:800;padding:12px 18px}',
'.big{font-size:44px;font-weight:900;text-align:center;margin:6px 0}',
'.center{text-align:center}',
'.party{font-size:60px;text-align:center;animation:pop .6s ease}',
'@keyframes pop{0%{transform:scale(.3)}70%{transform:scale(1.15)}100%{transform:scale(1)}}'
].join('\n');
var stEl=document.createElement('style'); stEl.textContent=css; document.head.appendChild(stEl);

var SETS=2, S4I=3, SIZE=44, NEED=42, RETEST=25;
function setDay(){ if(day){ SIZE=VOCAB2[day].length/SETS; NEED=SIZE-2; } }
var DAYNAME={sun:'일요일', tue:'화요일'}, DAYS=['sun','tue'];
var LS='hw-vocab-w3', OLD='vocab-w3-none';
var app=document.getElementById('app');
var day=null, setIdx=null;
// VOCAB2[day] = [[word,pos,meaning,quizSentence,quizKo,[d1,d2,d3],[study1,study2]], ...150]
function load(k){ try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } }
var S = load(LS);
if(!S) S={};
function save(){
  if(!DAYS.some(function(d){ return S[d]&&(Object.keys(S[d].sets||{}).length||Object.keys(S[d].cur||{}).some(function(k){ return S[d].cur[k].phase!=='study'||S[d].cur[k].study; })); })) return;
  try {
    DAYS.forEach(function(d){ if(S[d]&&DONE(d)&&!S[d].doneAt) S[d].doneAt=new Date().toISOString(); }); localStorage.setItem(LS, JSON.stringify(S));
    DAYS.forEach(function(d){
      var n=passedCount(d);
      localStorage.setItem('hw-vocab-w3-'+d, JSON.stringify({passed:n,total:SETS,done:DONE(d),doneAt:DONE(d)?((S[d]&&S[d].doneAt)||null):null}));
    });
  } catch(e){}
}
function dayState(d){ if(!S[d]) S[d]={sets:{},cur:{},g1:1}; if(!S[d].cur) S[d].cur={}; return S[d]; }
function passedCount(d){ var st=S[d]; if(!st) return 0; var n=0; for(var i=0;i<SETS;i++) if(st.sets[i]&&st.sets[i].passed) n++; return n; }
function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
function re(w){ return new RegExp('\\b'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i'); }
function re2(w){ var s=(w.length>4&&/[ey]$/.test(w))?w.slice(0,-1):w; return new RegExp('\\b'+s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\w*','i'); }
function pat(x){ return x&&PATS[day+':'+x[0]]||null; }
function nm(x){ return x[8]; }
function fmH(x){ var p=pat(x); return p?' <span class="fm'+(/^be /.test(p[0])?' br':'')+'">'+esc(p[0])+'</span>':''; }
function hlx(en,x){ var p=pat(x); if(!p) return hl(en,x[0]); var m=en.match(re(x[0]))||en.match(re2(x[0])); if(!m) return esc(en);
  var i=m.index+m[0].length, h=esc(en.slice(0,m.index))+'<b>'+esc(m[0])+'</b>', t=en.slice(i);
  p[4].forEach(function(k){ var q=t.match(re(k)); if(!q) return; h+=esc(t.slice(0,q.index))+'<b class="pk">'+esc(q[0])+'</b>'; t=t.slice(q.index+q[0].length); }); return h+esc(t); }
function hl(en,w){ var m=en.match(re(w))||en.match(re2(w)); if(!m) return esc(en); var i=m.index; return esc(en.slice(0,i))+'<b>'+esc(m[0])+'</b>'+esc(en.slice(i+m[0].length)); }
function blank(en,w){ var m=en.match(re(w))||en.match(re2(w)); var i=m.index; return esc(en.slice(0,i))+'<span class="blank">?</span>'+esc(en.slice(i+m[0].length)); }
function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function mixH(t){ var h=2166136261; for(var i=0;i<t.length;i++){ h=Math.imul(h^t.charCodeAt(i),16777619); } return h>>>0; } function mixW(a){ return a.slice().sort(function(x,y){ return mixH(x[0]+'@7')-mixH(y[0]+'@7'); }); } function wordsIn(t){ var o=[]; t=String(t||'').toLowerCase(); VOCAB2[day].forEach(function(x){ if(/ /.test(x[8])) t=t.split(x[8]).join(x[0]); }); (t.match(/[a-z][a-z'-]*/g)||[]).forEach(function(w){ (find(w)?[w]:VOCAB2[day].filter(function(x){ return x[8]===w; }).map(function(x){ return x[0]; })).forEach(function(k){ if(o.indexOf(k)<0) o.push(k); }); }); return o; }
function words(d,si){ return VOCAB2[d].slice(si*SIZE, si*SIZE+SIZE); }
function find(w){ var ws=VOCAB2[day]; for(var i=0;i<ws.length;i++) if(ws[i][0]===w) return ws[i]; }
var AU={buf:window.__AUBUF||null,map:null,el:null,url:null};function auMap(){if(AU.map)return AU.map;var m={},k=0;DAYS.forEach(function(d){(VOCAB2[d]||[]).forEach(function(e){[e[0],e[6][0]].forEach(function(t){if(!(t in m))m[t]=k;k++;});});});return AU.map=m;}function auPlay(t){try{var i=auMap()[t];if(!AU.buf||i==null)return false;var dv=new DataView(AU.buf);if(i>=dv.getUint32(0,true))return false;var a=dv.getUint32(4+4*i,true),b=dv.getUint32(8+4*i,true);if(!AU.el)AU.el=new Audio();if(AU.url)URL.revokeObjectURL(AU.url);AU.url=URL.createObjectURL(new Blob([AU.buf.slice(a,b)],{type:'audio/mpeg'}));AU.el.src=AU.url;var p=AU.el.play();if(p&&p.catch)p.catch(function(){speak(t);});return true;}catch(e){return false;}}var voice=null;
function speak(t){ try{ if(!window.speechSynthesis) return; if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel(); var u=new SpeechSynthesisUtterance(t); u.lang='en-US'; u.rate=0.9; if(!voice){ var vs=speechSynthesis.getVoices(); for(var i=0;i<vs.length;i++){ if(/^en(-|_)US/i.test(vs[i].lang)){ voice=vs[i]; break; } } } if(voice) u.voice=voice; speechSynthesis.speak(u);}catch(e){} }
app.addEventListener('click',function(e){ var vt=document.getElementById('vt'); if(vt&&HPOS&&!HIDE){ var sm=e.target.closest('td.w small'); if(sm&&vt.contains(sm)) sm.parentNode.parentNode.classList.toggle('revp'); } if(vt&&HIDE){ var cell=e.target.closest(HIDE==='en'?'td.w':'td.m'); if(cell&&vt.contains(cell)){ var tr=cell.parentNode; var was=tr.classList.contains('rev'); tr.classList.toggle('rev'); if(was||HIDE!=='en') return; } }
 var b=e.target.closest('[data-say]'); if(b){ var t=b.getAttribute('data-say');if(!auPlay(t))speak(t);b.classList.add('say-on');setTimeout(function(){b.classList.remove('say-on');},700); } });
function go(url){ history.pushState(null,'',url); route(); }
window.addEventListener('popstate',route);
var RV=false; var HPOS=(function(){ try{ return localStorage.getItem('vocab-hidepos')==='1'; }catch(e){ return false; } })(); var HIDE=(function(){ try{ return localStorage.getItem('vocab-hide')||''; }catch(e){ return ''; } })();
function curOf(){ return dayState(day).cur[setIdx]; }

function home(){
  var h='<div class="narrow"><h1>영어 동사 단어 암기</h1><p class="sub">동사 뜻과 뒤에 오는 형식을 같이 외워. 하루 2세트야.<br>세트마다 1차 시험에서 틀린 것이 <b>2개 이하</b>면 통과, 아니면 재시험 <b>'+RETEST+'문제를 모두</b> 맞혀야 통과야.</p>';
  DAYS.forEach(function(d){ var n=passedCount(d);
    h+='<button class="setbtn '+(n===SETS?'pass':'go')+'" data-day="'+d+'"><span>'+DAYNAME[d]+' 동사 '+VOCAB2[d].length+'개</span><span class="badge '+(n===SETS?'ok':(n?'mid':''))+'">'+(n===SETS?'완료 ✓':n+' / '+SETS+' 세트')+'</span></button>'; });
  app.innerHTML=h+'</div>';
  app.querySelectorAll('[data-day]').forEach(function(b){ b.onclick=function(){ go('?day='+b.getAttribute('data-day')); }; });
}
function dayView(){
  var st=dayState(day), n=passedCount(day);
  var h='<div class="narrow"><div class="top-nav"><button class="link" id="back">← 처음으로</button></div>';
  h+='<h1>'+DAYNAME[day]+' 영어 동사 '+VOCAB2[day].length+'개</h1><p class="sub">세트마다 동사 표로 먼저 공부하고 시험을 봐.<br>시험은 '+SIZE+'문제를 두 쪽으로 봐. 영어 동사나 우리말 뜻이 나오고, 옆 빈칸에 펜으로 써서 제출하면 채점해 줘. 주황 칸에는 뒤에 오는 형식까지 써.<br>1차에서 <b>'+NEED+'개 이상</b> 맞히면 통과, 아니면 재시험 <b>'+RETEST+'문제를 모두</b> 맞혀야 통과야.</p>';
  if(DONE(day)) h+='<div class="done">🏆 '+DAYNAME[day]+' 영어 동사 최종 통과!<small>'+(S4ON()?'1·2세트와 4단계까지 모두 통과했어.':'1·2세트 모두 통과했어.')+'</small></div>';
  h+='<div class="card"><div style="font-weight:800;font-size:17px">통과한 세트 '+n+' / '+SETS+'</div><div class="bar"><i style="width:'+Math.round(n/SETS*100)+'%"></i></div></div>';
  for(var i=0;i<SETS;i++){
    var s=st.sets[i], cls='go', badge='<span class="badge">시작</span>';
    if(s&&s.passed){ cls='pass'; badge='<span class="badge ok">통과 ✓'+(s.best?' '+s.best+'/'+SIZE:'')+'</span>'; }
    else if(st.cur[i]){ var c0=st.cur[i]; badge='<span class="badge mid">'+(c0.round>1?'재시험 '+(c0.round-1)+'차'+(c0.phase==='wait'?' · 채점 대기':''):(c0.phase==='wait'?'채점 대기':'하는 중'))+'</span>'; }
    else if(s&&s.tries){ badge='<span class="badge mid">다시 도전</span>'; }
    h+='<button class="setbtn '+cls+'" data-set="'+i+'"><span>'+(i+1)+'세트 <span style="font-weight:500;color:#4b5563;font-size:16px">('+(i*SIZE+1)+'~'+(i*SIZE+SIZE)+')</span></span>'+badge+'</button>';
  }
  h+=s4Btn(st,n);
  h+=wBtn();
  app.innerHTML=h+'</div>'; var wlb=document.getElementById('wlist'); if(wlb) wlb.onclick=wView;
  document.getElementById('back').onclick=function(){ go(location.pathname); };
  syncWait();
  syncServer(function(ch){ if(ch&&setIdx===null&&day) dayView(); });
  app.querySelectorAll('[data-set]').forEach(function(b){ b.onclick=function(){ go('?day='+day+'&set='+b.getAttribute('data-set')); }; });
  window.scrollTo(0,0);
}
function newCur(si){ dayState(day).cur[si]={si:si,phase:'study',study:null,round:1,queue:null,pos:0,step:'a',okWords:[],ans:{}}; save(); }

function penLoad(){ try{ return JSON.parse(localStorage.getItem('vocab-pen-w3-'+day))||{}; }catch(e){ return {}; } }
function penSave(m){ try{ localStorage.setItem('vocab-pen-w3-'+day, JSON.stringify(m)); }catch(e){} }
var PEN={erase:false};
function setupPen(){
  var m=penLoad(), dpr=window.devicePixelRatio||1;
  app.querySelectorAll('canvas.pc').forEach(function(cv){
    var td=cv.parentNode, w=td.clientWidth, h=td.clientHeight, word=cv.getAttribute('data-w');
    cv.width=Math.round(w*dpr); cv.height=Math.round(h*dpr); cv.style.width=w+'px'; cv.style.height=h+'px';
    var ctx=cv.getContext('2d'); if(!ctx) return;
    if(m[word]){ var im=new Image(); im.onload=function(){ ctx.drawImage(im,0,0,cv.width,cv.height); }; im.src=m[word]; }
    if(cv._init) return; cv._init=true;
    var drawing=false, lx=0, ly=0;
    var pos=function(e){ var r=cv.getBoundingClientRect(); return [(e.clientX-r.left)*dpr,(e.clientY-r.top)*dpr]; };
    var style=function(){ ctx.lineCap='round'; ctx.lineJoin='round'; if(PEN.erase){ ctx.globalCompositeOperation='destination-out'; ctx.lineWidth=22*dpr; } else { ctx.globalCompositeOperation='source-over'; ctx.strokeStyle='#1d3f8f'; ctx.fillStyle='#1d3f8f'; ctx.lineWidth=3*dpr; } };
    cv.addEventListener('pointerdown',function(e){ if(e.pointerType==='touch') return; e.preventDefault(); drawing=true; try{ cv.setPointerCapture(e.pointerId); }catch(x){} var p=pos(e); lx=p[0]; ly=p[1]; style(); ctx.beginPath(); ctx.arc(lx,ly,ctx.lineWidth/2,0,Math.PI*2); ctx.fill(); });
    cv.addEventListener('pointermove',function(e){ if(e.pointerType==='touch') return; if(!drawing) return; e.preventDefault(); var p=pos(e); style(); ctx.beginPath(); ctx.moveTo(lx,ly); ctx.lineTo(p[0],p[1]); ctx.stroke(); lx=p[0]; ly=p[1]; });
    var end=function(e){ if(e&&e.pointerType==='touch') return; if(!drawing) return; drawing=false; var mm=penLoad(); var blank=true; try{ var d=ctx.getImageData(0,0,cv.width,cv.height).data; for(var i=3;i<d.length;i+=16){ if(d[i]){ blank=false; break; } } }catch(x){ blank=false; } if(blank) delete mm[word]; else mm[word]=cv.toDataURL('image/png'); penSave(mm); };
    cv.addEventListener('pointerup',end); cv.addEventListener('pointercancel',end); cv.addEventListener('pointerleave',function(e){ if(e.pointerType==='mouse') end(); });
  });
}
var penT=null; window.addEventListener('resize',function(){ clearTimeout(penT); penT=setTimeout(function(){ if(app.querySelector('canvas.pc')) setupPen(); if(app.querySelector('canvas.ink')&&curOf()) setupInk(curOf()); },300); });
function studyView(){
  var c=curOf();
  var list=RV?words(day,c.si):c.study?mixW(c.study.map(find)):words(day,c.si);
  var h='<div class="top-nav"><button class="link" id="back">← 세트 목록</button><span class="badge">'+DAYNAME[day]+' '+SL(c)+''+(c.round>1?' · 재시험 '+(c.round-1)+'차':'')+'</span></div>';
  h+='<div class="sbar"><span class="t">'+(c.s4?(c.round>1?'4단계 · 틀린 단어 '+list.length+'개 다시 공부 (재시험 '+list.length+'문제)':'4단계 · 틀린 단어 '+list.length+'개 모아 공부 ('+list.length+'문제 시험)'):c.study?'틀린 단어 '+list.length+'개 다시 공부 (재시험 '+Math.max(RETEST,list.length)+'문제)':'단어 '+list.length+'개 공부')+' <span style="font-weight:500;font-size:14px;color:#4b5563">(단어·문장을 누르면 발음)</span></span><button class="hb'+(HIDE==='en'?' on':'')+'" id="hen">'+(HIDE==='en'?'영어 보이기':'영어 가리기')+'</button><button class="hb'+(HIDE==='ko'?' on':'')+'" id="hko">'+(HIDE==='ko'?'한글 보이기':'한글 가리기')+'</button><button class="hb'+(HPOS?' on':'')+'" id="hpos">'+(HPOS?'품사 보이기':'품사 가리기')+'</button><button class="go" id="start1">시험 보기 →</button></div>';
  h+='<div class="pbar"><span>✏️ 흰 칸(체크)에 펜으로 표시했다가 지울 수 있어</span><button class="hb sm'+(PEN.erase?' on':'')+'" id="perase">'+(PEN.erase?'지우개 쓰는 중 (누르면 펜)':'지우개')+'</button><button class="hb sm" id="pclear">체크 모두 지우기</button></div>';
  h+='<table class="vt vf'+(HIDE?' hide-'+HIDE:'')+(HPOS?' hide-pos':'')+'" id="vt"><thead><tr><th class="n">#</th><th class="pen">체크</th><th>단어</th><th>뜻</th><th class="pen">체크</th><th>예문</th></tr></thead><tbody>';
  list.forEach(function(x,i){
    h+='<tr><td class="n">'+(i+1)+'</td><td class="pen"><canvas class="pc" data-w="'+esc(x[0])+'"></canvas></td><td class="w" data-say="'+esc(nm(x))+'">'+SAY.word(nm(x))+fmH(x)+'<small>'+esc(x[1])+'</small></td><td class="m">'+esc(x[2])+'</td><td class="pen"><canvas class="pc" data-w="'+esc(x[0])+'#2"></canvas></td><td class="s">'+(pat(x)&&pat(x)[3]?'<div class="pt">'+esc(pat(x)[3])+'</div>':'')+'<div data-say="'+esc(x[6][0])+'">'+x[10]+'</div><div class="ko">'+esc(x[7])+'</div></td></tr>';
  });
  h+='</tbody></table><button class="btn" id="start2">다 봤어, 시험 보기 →</button>';
  app.innerHTML=h;
  document.getElementById('back').onclick=function(){ go('?day='+day); };
  var start=function(){ var q=shuffle(c.round>1?retestQ(c):list.map(function(x){return x[0];})); c.queue=q; c.fm=1; c.dir={}; q.forEach(function(w){ c.dir[w]=find(w)[9]||(Math.random()<0.5?'e':'k'); }); c.pos=0; c.page=0; c.ink={}; c.sub=null; c.ans={}; c.order={}; c.phase='quiz'; save(); render(); };
  document.getElementById('start1').onclick=start; document.getElementById('start2').onclick=start;
  var setHide=function(m){ HIDE=(HIDE===m?'':m); try{ localStorage.setItem('vocab-hide',HIDE); }catch(e){} var y=window.pageYOffset; studyView(); window.scrollTo(0,y); };
  document.getElementById('hen').onclick=function(){ setHide('en'); }; document.getElementById('hko').onclick=function(){ setHide('ko'); }; document.getElementById('hpos').onclick=function(){ HPOS=!HPOS; try{ localStorage.setItem('vocab-hidepos',HPOS?'1':'0'); }catch(e){} var y=window.pageYOffset; studyView(); window.scrollTo(0,y); };
  document.getElementById('perase').onclick=function(){ PEN.erase=!PEN.erase; var b=this; b.classList.toggle('on',PEN.erase); b.textContent=PEN.erase?'지우개 쓰는 중 (누르면 펜)':'지우개'; };
  var armed=0; document.getElementById('pclear').onclick=function(){ var b=this; if(Date.now()-armed>3000){ armed=Date.now(); b.textContent='한 번 더 누르면 지워져'; setTimeout(function(){ if(Date.now()-armed>=3000) b.textContent='체크 모두 지우기'; },3100); return; } armed=0; var mm=penLoad(); list.forEach(function(x){ delete mm[x[0]]; delete mm[x[0]+'#2']; }); penSave(mm); b.textContent='체크 모두 지우기'; app.querySelectorAll('canvas.pc').forEach(function(cv){ cv.getContext('2d').clearRect(0,0,cv.width,cv.height); }); };
  if(RV){ ['start1','start2'].forEach(function(i){ var b=document.getElementById(i); if(b) b.remove(); }); document.getElementById('back').textContent='← 시험 결과'; document.getElementById('back').onclick=function(){ RV=false; render(); }; }
  setupPen();
  window.scrollTo(0,0);
}
var PER=25, INK={erase:false}, PENSEEN=false;
var LESSON='단어W3', API='https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec';
function tPages(c){ var p=[], n=c.queue.length, q=Math.ceil(n/Math.ceil(n/PER)); for(var i=0;i<n;i+=q) p.push([i,Math.min(n,i+q)]); return p; }
function tLabel(c){ if(c.s4) return c.round>1?'재시험 '+(c.round-1)+'차':'시험'; return c.round>1?'재시험 '+(c.round-1)+'차':'1차 시험'; }
function tSubId(c){ return LESSON+'-'+day+'-s'+(c.si+1)+'-r'+c.round; }
function inkPaint(ctx,strokes,ox,oy,H,k){
  // strokes: [{e:0|1,p:[x,y,...]}] in units of H/100; k = extra scale (canvas px per css px)
  var s=H/100*k;
  (strokes||[]).forEach(function(st){
    ctx.save(); ctx.lineCap='round'; ctx.lineJoin='round';
    if(st.e){ ctx.globalCompositeOperation='destination-out'; ctx.lineWidth=36*s; ctx.strokeStyle='#000'; ctx.fillStyle='#000'; }
    else { ctx.globalCompositeOperation='source-over'; ctx.lineWidth=Math.max(1.6*k,4.2*s); ctx.strokeStyle='#14306e'; ctx.fillStyle='#14306e'; }
    var p=st.p;
    if(p.length<=2){ ctx.beginPath(); ctx.arc(ox+p[0]*s,oy+p[1]*s,ctx.lineWidth/2,0,Math.PI*2); ctx.fill(); }
    else { ctx.beginPath(); ctx.moveTo(ox+p[0]*s,oy+p[1]*s); for(var i=2;i<p.length;i+=2) ctx.lineTo(ox+p[i]*s,oy+p[i+1]*s); ctx.stroke(); }
    ctx.restore();
  });
}
function inkHas(strokes){ return (strokes||[]).some(function(s){ return !s.e; }); }
function setupInk(c){
  var dpr=window.devicePixelRatio||1;
  app.querySelectorAll('canvas.ink').forEach(function(cv){
    var w=cv.getAttribute('data-w'), box=cv.parentNode, W=box.clientWidth, H=box.clientHeight;
    cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr); cv.style.width=W+'px'; cv.style.height=H+'px';
    var ctx=cv.getContext('2d'); if(!ctx) return;
    var paint=function(){ ctx.clearRect(0,0,cv.width,cv.height); inkPaint(ctx,c.ink[w],0,0,H,dpr); box.classList.toggle('has',inkHas(c.ink[w])); };
    paint();
    if(cv._init) return; cv._init=true;
    var cur=null;
    var pt=function(e){ var r=cv.getBoundingClientRect(); return [Math.round((e.clientX-r.left)/r.height*1000)/10, Math.round((e.clientY-r.top)/r.height*1000)/10]; };
    cv.addEventListener('pointerdown',function(e){
      if(e.pointerType==='pen') PENSEEN=true;
      if(e.pointerType==='touch') return;
      e.preventDefault(); try{ cv.setPointerCapture(e.pointerId); }catch(x){}
      if(!c.ink[w]) c.ink[w]=[];
      cur={e:INK.erase?1:0,p:pt(e)}; c.ink[w].push(cur); paint();
    });
    cv.addEventListener('pointermove',function(e){ if(e.pointerType==='touch') return; if(!cur) return; e.preventDefault(); var q=pt(e); cur.p.push(q[0],q[1]); paint(); });
    var end=function(e){ if(e&&e.pointerType==='touch') return; if(!cur) return; cur=null; if(!inkHas(c.ink[w])) delete c.ink[w]; save(); paint(); tCount(c); };
    cv.addEventListener('pointerup',end); cv.addEventListener('pointercancel',end);
    cv.addEventListener('pointerleave',function(e){ if(e.pointerType==='mouse') end(); });
  });
}
function tF(c,w){ if(!c.fm) return null; var p=pat(find(w)); return p&&p[1]?p:null; }
function tDone(c,w){ return inkHas(c.ink[w])&&(!tF(c,w)||inkHas(c.ink[w+'#f'])); }
function tCount(c){ var el=document.getElementById('tcount'); if(!el) return; var n=c.queue.filter(function(w){ return tDone(c,w); }).length; el.textContent='쓴 칸 '+n+' / '+c.queue.length; }
function testView(){
  var c=curOf(); if(!c.ink) c.ink={}; var pages=tPages(c);
  if(!(c.page>=0)) c.page=0; if(c.page>=pages.length) c.page=pages.length-1;
  var pg=pages[c.page], a=pg[0], b=pg[1], half=Math.ceil((b-a)/2), last=c.page===pages.length-1;
  var h='<div class="twrap"><div class="top-nav"><button class="link" id="back">← 세트 목록 (저장됨)</button><span class="badge">'+DAYNAME[day]+' '+SL(c)+' · '+tLabel(c)+'</span><button class="giveup-s" id="giveup">시험 포기</button></div>';
  h+='<div class="thead"><div class="ttl">단어 시험 <b>'+(c.page+1)+'쪽</b>'+(pages.length>1?' / '+pages.length+'쪽':'')+' <span>('+(a+1)+'~'+b+'번)</span></div>';
  h+='<div class="tools"><button class="tb2'+(INK.erase?'':' on')+'" id="tpen">✏️ 펜</button><button class="tb2'+(INK.erase?' on':'')+'" id="terase">🧽 지우개</button></div></div>';
  h+='<div class="tinfo">영어 단어 옆에는 <b>우리말 뜻</b>을, 우리말 뜻 옆에는 <b>영어 단어</b>를 빈칸에 써. <span id="tcount"></span></div>';
  if(c.queue.some(function(w){ return tF(c,w); })) h+='<div class="tdemo"><b>주황 칸</b>에는 동사 뒤에 오는 형식을 외운 대로 써. A, B라고 쓰지 말고 <b>명사, -ing, 동사원형</b>으로 써. 괄호와 +는 안 써도 돼. 두 칸이 다 맞아야 맞은 문제야. <b>이렇게 써:</b><div class="tdg">'+[['add','더하다','(명사) to (명사)'],['look','보다','at + (명사)'],['want','원하다','to + 동사원형'],['enjoy','즐기다','-ing']].map(function(d){ return '<div><strong>'+d[0]+'</strong><span>'+d[1]+'</span><span class="o">'+d[2]+'</span></div>'; }).join('')+'</div></div>';
  var col=function(from,to){ var s='<div class="tcol">'; for(var i=from;i<to;i++){ var w=c.queue[i], x=find(w), e=c.dir[w]==='e';
    s+='<div class="trow"><span class="tn">'+(i+1)+'</span><span class="tp '+(e?'e':'k')+'">'+esc(e?nm(x):x[2])+'</span>'+(tF(c,w)?'<div class="tpair">':'')+'<div class="tbox"><canvas class="ink" data-w="'+esc(w)+'"></canvas></div>'+(tF(c,w)?'<div class="tbox tf"><i>뒤에 오는 형식</i><canvas class="ink" data-w="'+esc(w)+'#f"></canvas></div></div>':'')+'</div>'; }
    return s+'</div>'; };
  h+='<div class="tgrid">'+col(a,a+half)+col(a+half,b)+'</div>';
  h+='<div class="qnav">'+(c.page>0?'<button class="nb" id="prevp">← '+c.page+'쪽으로</button>':'<span></span>')+(last?'<button class="btn green" id="submit" style="width:auto;margin:0;padding:12px 26px">다 썼어, 제출하기</button>':'<button class="nb" id="nextp">'+(c.page+2)+'쪽으로 →</button>')+'</div>';
  h+='<div id="tmsg"></div></div>';
  app.innerHTML=h; save();
  document.getElementById('back').onclick=function(){ save(); go('?day='+day); };
  var gArm=0; document.getElementById('giveup').onclick=function(){ var t=this; if(Date.now()-gArm>3000){ gArm=Date.now(); t.textContent='한 번 더 누르면 포기'; setTimeout(function(){ if(Date.now()-gArm>=3000) t.textContent='시험 포기'; },3100); return; } c.phase='study'; c.queue=null; c.page=0; c.ink={}; c.ans={}; c.dir={}; save(); delete REC[day+setIdx]; loading('최신 채점 확인 중…'); syncServer(function(){ render(); },true); };
  var setMode=function(er){ INK.erase=er; document.getElementById('tpen').classList.toggle('on',!er); document.getElementById('terase').classList.toggle('on',er); };
  document.getElementById('tpen').onclick=function(){ setMode(false); }; document.getElementById('terase').onclick=function(){ setMode(true); };
  var pv=document.getElementById('prevp'); if(pv) pv.onclick=function(){ c.page--; save(); testView(); };
  var nx=document.getElementById('nextp'); if(nx) nx.onclick=function(){ c.page++; save(); testView(); };
  var arm=0, sb=document.getElementById('submit');
  if(sb) sb.onclick=function(){
    var empty=[]; c.queue.forEach(function(w,i){ if(!tDone(c,w)) empty.push(i+1); });
    var m=document.getElementById('tmsg');
    if(empty.length && Date.now()-arm>8000){ arm=Date.now(); m.innerHTML='<div class="qleft">빈칸이 '+empty.length+'개 있어 ('+empty.slice(0,12).join(', ')+(empty.length>12?' …':'')+'번). 그래도 내려면 제출하기를 한 번 더 눌러.</div>'; return; }
    tSend(c,sb);
  };
  setupInk(c); tCount(c);
  window.scrollTo(0,0);
}
function tImages(c){
  var pages=tPages(c), out=[], now=new Date();
  pages.forEach(function(pg,pi){
    var a=pg[0], b=pg[1], half=Math.ceil((b-a)/2), RH=120, BH=100, TOP=96, CW=860;
    var cv=document.createElement('canvas'); cv.width=CW*2; cv.height=TOP+half*RH+24;
    var ctx=cv.getContext('2d'); ctx.fillStyle='#fff'; ctx.fillRect(0,0,cv.width,cv.height);
    ctx.fillStyle='#111'; ctx.font='bold 34px sans-serif'; ctx.textBaseline='middle';
    ctx.fillText(DAYNAME[day]+' '+SL(c)+' '+tLabel(c)+' · '+(pi+1)+'/'+pages.length+'쪽 ('+(a+1)+'~'+b+'번)',24,44);
    ctx.font='22px sans-serif'; ctx.fillStyle='#555'; ctx.fillText((now.getMonth()+1)+'/'+now.getDate()+' '+now.getHours()+':'+('0'+now.getMinutes()).slice(-2),CW*2-150,44);
    for(var i=a;i<b;i++){
      var j=i-a, colx=j<half?0:CW, y=TOP+(j<half?j:j-half)*RH, w=c.queue[i], x=find(w), e=c.dir[w]==='e';
      ctx.fillStyle='#666'; ctx.font='bold 24px sans-serif'; ctx.fillText(String(i+1),colx+20,y+RH/2);
      ctx.fillStyle='#111'; ctx.font=(e?'bold 30px ':'24px ')+'sans-serif';
      var t=e?nm(x):x[2]; if(!e && ctx.measureText(t).width>230){ ctx.font='19px sans-serif'; }
      ctx.fillText(t,colx+64,y+RH/2,210);
      var bx=colx+280, by=y+(RH-BH)/2, bw=CW-300;
      var put=function(st,px,pw,col){ ctx.strokeStyle=col; ctx.lineWidth=2; ctx.strokeRect(px,by,pw,BH); var mx=0; (st||[]).forEach(function(q){ if(!q.e) for(var n=0;n<q.p.length;n+=2) mx=Math.max(mx,q.p[n]); });
        var k=Math.min(1,(pw-8)/Math.max(1,mx)); var tmp=document.createElement('canvas'); tmp.width=pw; tmp.height=BH; var tc=tmp.getContext('2d'); inkPaint(tc,st,0,BH*(1-k)/2,BH*k,1); ctx.drawImage(tmp,px,by); };
      if(tF(c,w)){ put(c.ink[w],bx,250,'#9aa3b2'); put(c.ink[w+'#f'],bx+260,bw-260,'#c2410c'); ctx.fillStyle='#c2410c'; ctx.font='bold 14px sans-serif'; ctx.fillText('형식',bx+266,by+11); }
      else put(c.ink[w],bx,bw,'#9aa3b2');
    }
    out.push(cv.toDataURL('image/png'));
  });
  return out;
}
function tSend(c,btn){
  var m=document.getElementById('tmsg')||document.getElementById('wmsg'), id=tSubId(c);
  if(btn){ btn.disabled=true; btn.textContent='보내는 중…'; }
  var imgs; try{ imgs=tImages(c); }catch(e){ imgs=null; }
  if(!imgs){ if(btn){ btn.disabled=false; btn.textContent='다시 제출하기'; } if(m) m.innerHTML='<div class="qleft">답안 사진을 만들지 못했어. 다시 눌러 줘.</div>'; return; }
  var key=c.queue.map(function(w,i){ var x=find(w); return (i+1)+' '+(c.dir[w]==='e'?w+'→뜻':x[2]+'→'+w)+(tF(c,w)?' [형식: '+tF(c,w)[1]+(tF(c,w)[2]?' | 이것도 맞음: '+tF(c,w)[2]:'')+']':''); }).join(' / ');
  if(c.queue.some(function(w){ return tF(c,w); })) key='채점 기준: 주황 형식 칸이 있는 문제는 단어(뜻)와 형식이 둘 다 맞아야 맞음. 이름 뒤에 -to, -for, -from, -in, -of, -noun-to가 붙은 동사는 같은 동사가 두 번 나와 구별한 이름이니 앞의 동사만 쓰면 맞음. 틀린 번호를 적을 때는 이 이름 그대로 적기. 괄호나 + 빠짐, 동명사(= -ing), 원형이나 V(= 동사원형)는 맞음. 명사/-ing는 하나만 써도 맞음. 전치사 뒤 명사 자리에 -ing라고 써도 맞음. 전치사나 형식이 다르거나, A to B처럼 자리에 무엇이 오는지 안 쓰면 틀림. · '+key;
  var body=JSON.stringify({ lesson: LESSON, note: '영어 동사 단어 '+DAYNAME[day]+' '+SL(c)+' '+tLabel(c)+' · '+c.queue.length+'문제 · 채점 기록 번호 '+id+' · '+key, answers: imgs.map(function(d,i){ return { no: id+'-p'+(i+1), data: d }; }) });
  fetch(API,{ method:'POST', credentials:'omit', redirect:'follow', headers:{'Content-Type':'text/plain;charset=utf-8'}, body: body })
    .then(function(r){ return r.json(); })
    .then(function(res){ if(!res||!res.ok) throw new Error(res&&res.error?res.error:'알 수 없는 오류');
      c.phase='wait'; c.sub={id:id, at:new Date().toISOString(), n:c.queue.length}; save(); render(); })
    .catch(function(err){ if(btn){ btn.disabled=false; btn.textContent='다시 제출하기'; } if(m) m.innerHTML='<div class="qleft">보내지 못했어. 인터넷을 확인하고 다시 눌러 줘. ('+esc(err&&err.message?err.message:err)+')</div>'; });
}
function tFetchGrade(c,cb){
  fetch(API+'?api=lesson',{credentials:'omit',redirect:'follow'}).then(function(r){ return r.json(); }).then(function(res){
    var it=null; ((res&&res.data&&res.data.items)||[]).forEach(function(x){ if(x.kind==='단어채점' && String(x.no)===c.sub.id) it=x; });
    cb(null,it);
  }).catch(function(e){ cb(e); });
}
function tParse(c,txt){
  var t=String(txt||'').trim(); if(!t || /^(없음|0개|모두 맞음|다 맞음)/.test(t)) return [];
  var nums=[]; t.replace(/\d+/g,function(d){ var n=parseInt(d,10); if(n>=1&&n<=c.queue.length&&nums.indexOf(n)<0) nums.push(n); return d; });
  return nums.sort(function(a,b){return a-b;});
}
function waitView(){
  var c=curOf(), at=new Date(c.sub.at);
  var h='<div class="qwrap"><div class="top-nav"><button class="link" id="back">← 세트 목록</button><span class="badge">'+SL(c)+' · '+tLabel(c)+'</span></div>';
  h+='<div class="card center"><div class="party">📝</div><div style="font-size:22px;font-weight:800">채점 기다리는 중</div><div class="sub" style="margin-top:8px">'+(at.getMonth()+1)+'/'+at.getDate()+' '+at.getHours()+':'+('0'+at.getMinutes()).slice(-2)+'에 '+c.sub.n+'문제 답안을 보냈어.<br>채점이 끝나면 여기서 결과가 보여.</div><div id="wmsg" class="sub" style="margin-top:10px"></div></div>';
  h+='<button class="btn" id="check">채점 결과 확인</button><button class="btn gray" id="resend" style="margin-top:10px">답안 다시 보내기</button></div>';
  app.innerHTML=h;
  document.getElementById('back').onclick=function(){ go('?day='+day); };
  var msg=document.getElementById('wmsg');
  var check=function(){ msg.textContent='확인하는 중…'; tFetchGrade(c,function(err,it){
    if(err){ msg.textContent='결과를 불러오지 못했어. 잠시 뒤 다시 눌러 줘.'; return; }
    if(!it){ msg.textContent='아직 채점 전이야.'; return; }
    var pn=/GMT|\d{3,}/.test(String(it.text))?null:tParse(c,it.text); if(!pn){ msg.textContent='채점 기록을 읽지 못했어. 다시 채점해 달라고 말해 줘.'; return; } finishGraded(c,pn,it.size||'');
  }); };
  document.getElementById('check').onclick=check;
  var rArm=0; document.getElementById('resend').onclick=function(){ var b=this; if(Date.now()-rArm>3000){ rArm=Date.now(); b.textContent='한 번 더 누르면 다시 보내'; return; }
    b.disabled=true; b.textContent='보내는 중…'; tSend(c,null); setTimeout(function(){ b.disabled=false; b.textContent='답안 다시 보내기'; },4000); };
  check();
  window.scrollTo(0,0);
}
function retestQ(c){
  if(c.s4) return (c.study||[]).slice(); var wr=(c.study||[]).slice();
  var rest=shuffle(words(day,c.si).map(function(x){return x[0];}).filter(function(w){ return wr.indexOf(w)<0; }));
  return wr.concat(rest.slice(0,Math.max(0,RETEST-wr.length)));
}
function finishGraded(c,nums,memo){
  var st=dayState(day), si=c.si;
  var s=st.sets[si]||(st.sets[si]={passed:false,best:0,tries:0});
  var wrong=nums.map(function(n){ return c.queue[n-1]; }), n=c.queue.length, ok=n-wrong.length;
  if(c.round===1) s.tries=(s.tries||0)+1;
  var first=c.round===1;
  var passedNow = (first&&!c.s4) ? ok>=NEED : wrong.length===0;
  if(passedNow){ s.passed=true; if(first) s.best=Math.max(s.best||0,ok); else s.re=true; s.at=new Date().toISOString(); }
  var mine={}; wrong.forEach(function(w){ mine[w]={ink:c.ink[w]||[],e:c.dir[w]==='e',f:tF(c,w)?(c.ink[w+'#f']||[]):null}; });
  c.phase='result'; c.res={round:c.round,first:first,ok:ok,n:n,wrong:wrong,mine:mine,memo:memo,passed:passedNow};
  if(passedNow && DONE(day) && !st.doneAt){ st.doneAt=new Date().toISOString(); c.res.dayDone=true; }
  save(); if(!c._q) resultView();
}
function wrongTable(ws,mine){
  return '<table class="vt vf" style="margin-top:8px"><tbody>'+ws.map(function(w){ var x=find(w), m=mine&&mine[w];
    return '<tr><td class="w" data-say="'+esc(nm(x))+'">'+SAY.word(nm(x))+fmH(x)+'<small>'+esc(x[1])+'</small></td><td class="m">'+esc(x[2])+'</td><td class="s">'+(m?'<div class="mine">내가 쓴 답 ('+(m.e?'뜻 쓰기':'영어 쓰기')+')</div><canvas class="mink" data-w="'+esc(w)+'"></canvas>'+(m.f?'<div class="mlab">형식 칸</div><canvas class="mink" data-f="1" data-w="'+esc(w)+'"></canvas>':''):'')+'</td></tr>'; }).join('')+'</tbody></table>';
}
function paintMine(mine){
  var dpr=window.devicePixelRatio||1;
  app.querySelectorAll('canvas.mink').forEach(function(cv){ var m=mine[cv.getAttribute('data-w')]; var W=220,H=46; cv.width=W*dpr; cv.height=H*dpr; cv.style.width=W+'px'; cv.style.height=H+'px'; var ctx=cv.getContext('2d'); if(ctx&&m) inkPaint(ctx,cv.getAttribute('data-f')?m.f:m.ink,0,0,H,dpr); });
}
function resultView(){
  var st=dayState(day), c=curOf(), r=c.res;
  if(r.first===undefined){ r.first=r.round===1; r.ok=r.roundOk; r.n=r.roundN; }
  var label=c.s4?(r.round>1?'재시험 '+(r.round-1)+'차':'시험'):(r.first?'1차 시험':'재시험 '+(r.round-1)+'차');
  var h='<div class="qwrap"><div class="top-nav"><button class="link" id="back">← 세트 목록</button><span class="badge">'+SL(c)+' · '+label+'</span></div>';
  if(r.passed){
    h+='<div class="card center"><div class="party">'+(r.dayDone?'🏆':'🎉')+'</div><div class="big">'+r.ok+' / '+r.n+'</div><div style="font-size:22px;font-weight:800;color:#14803c">'+SL(c)+' 통과!</div>'+(r.dayDone?'<div class="done" style="margin:14px auto 0">'+DAYNAME[day]+' 영어 동사 최종 통과!</div>':'')+(r.memo?'<div class="sub" style="margin-top:8px">'+esc(r.memo)+'</div>':'')+'</div>';
    if(r.wrong.length) h+='<div class="card"><div style="font-weight:800;font-size:18px">틀린 단어 '+r.wrong.length+'개, 한 번 더 보고 가자</div>'+wrongTable(r.wrong,r.mine)+'</div>';
    h+='<button class="btn green" id="next">'+(c.si<SETS-1?'다음 세트로 →':'세트 목록으로')+'</button>';
  } else {
    var nn=c.s4?r.wrong.length:Math.max(RETEST,r.wrong.length);
    h+='<div class="card center"><div class="big">'+r.ok+' / '+r.n+'</div><div style="font-size:19px;font-weight:800;color:#9a4a00">아직 통과 전이야 ('+(r.first&&!c.s4?NEED+'개 이상이면 통과':r.n+'문제 모두 맞혀야 통과')+')</div>'+(r.memo?'<div class="sub" style="margin-top:6px">'+esc(r.memo)+'</div>':'')+'<div class="sub" style="margin-top:8px">틀린 단어를 다시 공부하고 재시험 '+nn+'문제를 봐. 틀린 단어'+(r.wrong.length<RETEST&&!c.s4?' + 세트에서 무작위로 고른 단어':'')+'가 나오고, 모두 맞혀야 통과야.</div></div>';
    h+='<div class="card"><div style="font-weight:800;font-size:18px">틀린 단어 '+r.wrong.length+'개</div>'+wrongTable(r.wrong,r.mine)+'</div>';
    h+='<button class="btn" id="retry">틀린 단어 다시 공부하고 재시험 '+nn+'문제 →</button>';
  }
  h+=(r.passed&&!c.s4?'<button class="btn gray" id="review">동사 표 다시 보기</button>':'')+'<button class="btn gray" id="mypages">내가 낸 답안 보기</button><div id="mybox"></div>';
  app.innerHTML=h+'</div>';
  paintMine(r.mine||{});
  document.getElementById('back').onclick=function(){ go('?day='+day); };
  document.getElementById('mypages').onclick=function(){ var b=this, box=document.getElementById('mybox'); if(box.innerHTML){ box.innerHTML=''; b.textContent='내가 낸 답안 보기'; return; } if(!(c.queue&&c.queue.length)){ box.innerHTML='<div class="sub" style="margin-top:10px">낸 답안 사진은 공부 미션 화면의 “시험 기록 · 답안 보기”에서 볼 수 있어.</div>'; b.textContent='답안 닫기'; return; } box.innerHTML=tImages(c).map(function(u){ return '<img src="'+u+'" style="width:100%;border:1px solid #e5e7eb;border-radius:10px;margin-top:10px">'; }).join(''); b.textContent='답안 닫기'; };
  var rw=document.getElementById('review'); if(rw) rw.onclick=function(){ RV=true; studyView(); };
  var nx=document.getElementById('next');
  if(nx) nx.onclick=function(){ if(c.si<SETS-1) go('?day='+day+'&set='+(c.si+1)); else go('?day='+day); };
  var rt=document.getElementById('retry');
  if(rt) rt.onclick=function(){ c.study=r.wrong.slice(); c.round++; c.phase='study'; c.queue=null; c.ink={}; c.page=0; c.ans={}; c.dir={}; c.sub=null; save(); render(); };
  window.scrollTo(0,0);
}


function S4ON(){ return day==='sun'; }
function SL(c){ return c&&c.s4?'4단계':(1+c.si)+'세트'; }
function s4Words(items){
  var re=new RegExp('^'+LESSON+'-'+day+'-s[1-3]-r\\d+$'), out=[];
  (items||[]).forEach(function(x){ if(x.kind!=='단어채점'||!re.test(String(x.no))) return;
    wordsIn(x.text).forEach(function(w){ if(out.indexOf(w)<0) out.push(w); }); });
  return out;
}
function s4Start(){
  var st=dayState(day);
  app.innerHTML='<div class="narrow"><div class="top-nav"><button class="link" id="back">← 세트 목록</button></div><div class="card center"><div style="font-size:20px;font-weight:800">4단계 준비 중…</div><div class="sub" id="s4m" style="margin-top:8px">1·2세트에서 틀린 단어를 모으는 중이야.</div></div></div>';
  document.getElementById('back').onclick=function(){ go('?day='+day); };
  fetch(API+'?api=lesson',{credentials:'omit',redirect:'follow'}).then(function(r){ return r.json(); }).then(function(res){
    if(setIdx!==S4I) return;
    var ws=s4Words(res&&res.data&&res.data.items);
    if(!ws.length){ st.sets[S4I]={passed:true,best:0,tries:0,none:true,at:new Date().toISOString()}; save();
      app.innerHTML='<div class="narrow"><div class="top-nav"><button class="link" id="back">← 세트 목록</button></div><div class="card center"><div class="party">🏆</div><div style="font-size:22px;font-weight:800;color:#14803c">4단계 통과!</div><div class="sub" style="margin-top:8px">1·2세트에서 틀린 단어가 하나도 없어.</div></div></div>';
      document.getElementById('back').onclick=function(){ go('?day='+day); }; return; }
    st.cur[S4I]={si:S4I,s4:true,phase:'study',study:ws,round:1,queue:null,pos:0,step:'a',okWords:[],ans:{}}; save(); render();
  }).catch(function(){ var m=document.getElementById('s4m'); if(m) m.textContent='틀린 단어를 불러오지 못했어. 인터넷을 확인하고 다시 열어 줘.'; });
}
function s4Btn(st,n){
  if(!S4ON()) return '';
  var s=st.sets[S4I], c=st.cur[S4I], badge, cls='go', dis='';
  if(n<SETS){ badge='<span class="badge">1·2세트 통과 후 열려</span>'; dis=' disabled style="opacity:.55"'; }
  else if(s&&s.passed){ cls='pass'; badge='<span class="badge ok">통과 ✓</span>'; }
  else if(c){ badge='<span class="badge mid">'+(c.phase==='wait'?'채점 대기':'하는 중')+'</span>'; }
  else badge='<span class="badge">시작</span>';
  return '<div class="sub" style="margin:16px 0 6px">4단계: 1·2세트에서 한 번이라도 틀린 단어를 모아서 한 번 더 시험을 봐. 모두 맞혀야 통과야.</div><button class="setbtn '+cls+'" data-set="'+S4I+'"'+dis+'><span>4단계 <span style="font-weight:500;color:#4b5563;font-size:16px">(틀린 단어 모아 시험)</span></span>'+badge+'</button>';
}
function DONE(d){ var st=S[d]; if(passedCount(d)<SETS) return false; if(d!=='sun') return true; return !!(st&&st.sets&&st.sets[S4I]&&st.sets[S4I].passed); }
function wRows(items){
  var re=new RegExp('^'+LESSON+'-'+day+'-s([1-4])-r(\\d+)$'), rows=[];
  (items||[]).forEach(function(x){ var m=String(x.no).match(re); if(x.kind!=='단어채점'||!m) return; var t=String(x.text||''), ws=wordsIn(t);
    var bad=!/\S/.test(t)||/GMT|\d{3,}/.test(t);
    var nums=/^\s*(없음|0개|모두 맞음|다 맞음)/.test(t)||/GMT|\d{3,}/.test(t)?[]:(t.match(/\d+/g)||[]);
    rows.push({s:+m[1],r:+m[2],ws:ws,nn:nums.length,memo:String(x.size||''),bad:bad}); });
  rows.sort(function(a,b){ return a.s-b.s||a.r-b.r; }); return rows;
}
function wBtn(){ return '<div class="sub" style="margin:16px 0 6px">채점에서 틀린 단어는 여기서 언제든 다시 볼 수 있어.</div><button class="setbtn go" id="wlist"><span>틀린 단어 다시 보기</span><span class="badge">보기</span></button>'; }
function wView(){
  app.innerHTML='<div class="narrow"><div class="top-nav"><button class="link" id="back">← 세트 목록</button></div><h1>'+DAYNAME[day]+' 틀린 단어</h1><div id="wl" class="sub">채점 기록을 불러오는 중…</div></div>';
  document.getElementById('back').onclick=function(){ go('?day='+day); };
  fetch(API+'?api=lesson',{credentials:'omit',redirect:'follow'}).then(function(r){ return r.json(); }).then(function(res){
    var el=document.getElementById('wl'); if(!el) return;
    var rows=wRows(res&&res.data&&res.data.items);
    if(!rows.length){ el.textContent='아직 채점된 시험이 없어.'; return; }
    var h='';
    rows.forEach(function(x){
      var t=x.s===4?'4단계 '+(x.r>1?'재시험 '+(x.r-1)+'차':'시험'):x.s+'세트 '+(x.r>1?'재시험 '+(x.r-1)+'차':'1차 시험');
      h+='<div class="card"><div style="font-weight:800;font-size:18px;color:#111827">'+t+(x.nn?' · 틀린 단어 '+x.nn+'개':' · 다 맞았어')+'</div>';
      if(x.ws.length) h+=wrongTable(x.ws,null); else if(x.nn) h+='<div class="sub" style="margin-top:6px">틀린 번호만 적혀 있어.</div>';
      if(x.memo) h+='<div class="sub" style="margin-top:8px">'+esc(x.memo)+'</div>';
      h+='</div>';
    });
    el.className=''; el.innerHTML=h;
  }).catch(function(){ var el=document.getElementById('wl'); if(el) el.textContent='채점 기록을 불러오지 못했어. 인터넷을 확인하고 다시 열어 줘.'; });
}
var REC={};
function recover(si){
  app.innerHTML='<div class="narrow"><div class="card center"><div style="font-size:18px;font-weight:700">'+(si+1)+'세트 불러오는 중…</div></div></div>';
  var done=function(){ if(setIdx!==si) return; if(!curOf()) newCur(si); render(); };
  fetch(API+'?api=lesson',{credentials:'omit',redirect:'follow'}).then(function(r){ return r.json(); }).then(function(res){
    if(setIdx!==si||curOf()) return done();
    var st=dayState(day); if(st.sets[si]&&st.sets[si].passed) return done();
    var rows=wRows(res&&res.data&&res.data.items).filter(function(x){ return !x.bad&&x.s===si+1; }), x=rows[rows.length-1];
    if(x){ var fail=x.r===1?(SIZE-x.nn<NEED):x.nn>0;
      if(fail&&x.ws.length){ st.cur[si]={si:si,phase:'study',study:x.ws.slice(),round:x.r+1,queue:null,pos:0,step:'a',okWords:[],ans:{},ink:{},dir:{},page:0,sub:null,rec:true}; save(); } }
    done();
  }).catch(done);
}
function syncWait(){
  if(!day||syncWait.busy) return; var st=dayState(day), ws=[];
  for(var i=0;i<=S4I;i++){ var c=st.cur[i]; if(c&&c.phase==='wait'&&c.sub&&c.sub.id&&c.queue) ws.push(c); }
  if(!ws.length) return; syncWait.busy=1;
  fetch(API+'?api=lesson',{credentials:'omit',redirect:'follow'}).then(function(r){ return r.json(); }).then(function(res){
    syncWait.busy=0; var items=(res&&res.data&&res.data.items)||[], ch=false;
    ws.forEach(function(c){ var it=null; items.forEach(function(x){ if(x.kind==='단어채점'&&String(x.no)===c.sub.id) it=x; });
      if(!it||/GMT|\d{3,}/.test(String(it.text))||c.phase!=='wait') return;
      c._q=1; finishGraded(c,tParse(c,it.text),it.size||''); delete c._q; ch=true; });
    if(ch){ save(); if(setIdx===null&&day) dayView(); }
  }).catch(function(){ syncWait.busy=0; });
}
var SYNCAT={}, SYNCQ=[], SYNCING=0;
function loading(msg){ app.innerHTML='<div class="narrow"><div class="card center"><div style="font-size:18px;font-weight:700">'+esc(msg)+'</div></div></div>'; }
/* 시트에서 불통과를 통과로 바꾼 경우: 아직 쓰지 않은 재시험(round-1 이 직전 회차)을 통과로 돌린다. 쓰기 시작한 답은 그대로 둔다. */
function freshRe(c){ if(!c||!(c.round>1)) return false; if(c.phase==='study') return true; if(c.phase!=='quiz') return false; var k=c.ink||{}; return !Object.keys(k).some(function(w){ return k[w]&&k[w].length; }); }
function prevPass(items){
  var st=dayState(day), ch=false;
  Object.keys(st.cur).forEach(function(k){ var c=st.cur[k]; if(!freshRe(c)) return;
    var r=c.round-1, no=LESSON+'-'+day+'-s'+(c.si+1)+'-r'+r, it=null;
    (items||[]).forEach(function(x){ if(x.kind==='단어채점'&&String(x.no)===no) it=x; });
    if(!it) return; var t=String(it.text||'').trim(), nn=0, first=r===1&&!c.s4;
    if(!t||/GMT|\d{3,}/.test(t)) return;
    if(!/^(없음|0개|모두 맞음|다 맞음)/.test(t)){ nn=(t.match(/\d+/g)||[]).length; if(!nn) return; }
    if(first?SIZE-nn<NEED:nn>0) return;
    var s=st.sets[k]||(st.sets[k]={passed:false,best:0,tries:0}), memo=String(it.size||''), wrong=(c.study||[]).slice(), m=memo.match(/^\s*(\d+)\s*\/\s*(\d+)/);
    var n=m?+m[2]:first?SIZE:c.s4?Math.max(wrong.length,(c.res&&c.res.n)||0):RETEST, ok=m?+m[1]:Math.max(0,n-(nn||wrong.length));
    if(!s.passed){ s.passed=true; s.at=new Date().toISOString(); if(first) s.best=Math.max(s.best||0,ok); else s.re=true; }
    st.cur[k]={si:c.si,s4:c.s4,phase:'result',round:r,queue:[],ink:{},dir:{},ans:{},res:{round:r,first:first,ok:ok,n:n,wrong:wrong,mine:(c.res&&c.res.round===r&&c.res.mine)||{},memo:memo,passed:true}};
    ch=true; });
  if(ch&&DONE(day)&&!st.doneAt) st.doneAt=new Date().toISOString();
  return ch;
}
function srvAdvance(items){
  var st=dayState(day), sets=st.sets||(st.sets={}), rows=wRows(items).filter(function(x){ return !x.bad&&x.s>=1&&x.s<=SETS; }), ch=prevPass(items);
  for(var si=0;si<SETS;si++){
    if(sets[si]&&sets[si].passed) continue;
    var x=null; rows.forEach(function(r){ if(r.s===si+1&&(!x||r.r>=x.r)) x=r; });
    if(!x) continue;
    var fail=x.r===1?(SIZE-x.nn<NEED):x.nn>0, c=st.cur[si], cr=c?(c.round||1):0;
    if(fail){
      if(!x.ws.length||(c&&cr>x.r)) continue;
      st.cur[si]={si:si,phase:'study',study:x.ws.slice(),round:x.r+1,queue:null,pos:0,step:'a',okWords:[],ans:{},ink:{},dir:{},page:0,sub:null,rec:true}; ch=true;
    }else{
      var s=sets[si]||(sets[si]={passed:false,best:0,tries:0}), tn=x.r===1?SIZE:RETEST;
      s.passed=true; if(x.r===1) s.best=Math.max(s.best||0,SIZE-x.nn); else s.re=true; if(!s.at) s.at=new Date().toISOString();
      if(!c||cr<=x.r) st.cur[si]={si:si,phase:'result',round:x.r,queue:[],res:{round:x.r,first:x.r===1,ok:tn-x.nn,n:tn,wrong:x.ws.slice(),mine:{},memo:x.memo,passed:true}};
      ch=true;
    }
  }
  if(ch) save(); return ch;
}
function syncServer(cb,force){
  if(!day){ if(cb) cb(false); return; }
  if(cb) SYNCQ.push(cb);
  if(SYNCING) return;
  if(!force&&Date.now()-(SYNCAT[day]||0)<3000){ var q0=SYNCQ; SYNCQ=[]; for(var i=0;i<q0.length;i++) q0[i](false); return; }
  SYNCING=1;
  fetch(API+'?api=lesson',{credentials:'omit',redirect:'follow'}).then(function(r){ return r.json(); }).then(function(res){
    SYNCING=0; SYNCAT[day]=Date.now(); var ch=srvAdvance(res&&res.data&&res.data.items), q=SYNCQ; SYNCQ=[]; for(var i=0;i<q.length;i++) q[i](ch);
  }).catch(function(){ SYNCING=0; var q=SYNCQ; SYNCQ=[]; for(var i=0;i<q.length;i++) q[i](false); });
}
function render(){
  if(!day){ home(); return; }
  if(setIdx===null){ dayView(); return; }
  if(setIdx===S4I){ if(passedCount(day)<SETS){ setIdx=null; dayView(); return; } if(!curOf()){ if(dayState(day).sets[S4I]&&dayState(day).sets[S4I].passed){ setIdx=null; dayView(); return; } s4Start(); return; } }
  var c=curOf(); if(!c){ if(setIdx<SETS&&!REC[day+setIdx]&&!(dayState(day).sets[setIdx]&&dayState(day).sets[setIdx].passed)){ REC[day+setIdx]=1; recover(setIdx); return; } newCur(setIdx); c=curOf(); }
  if(c.phase==='quiz' && (!c.dir || !c.queue)){ c.phase='study'; c.queue=null; c.ans={}; c.order={}; c.pos=0; save(); }
  if(c.phase==='study') studyView(); else if(c.phase==='quiz') testView(); else if(c.phase==='wait') waitView(); else if(c.phase==='result') resultView(); else dayView();
}
function route(){ var p=new URLSearchParams(location.search); day=p.get('day'); if(DAYS.indexOf(day)<0) day=null; setDay(); RV=false; var si=parseInt(p.get('set'),10); setIdx=(day&&si>=0&&(si<SETS||(si===S4I&&S4ON())))?si:null;
  if(day&&setIdx!==null&&setIdx<SETS&&Date.now()-(SYNCAT[day]||0)>3000){ loading('최신 채점 확인 중…'); syncServer(function(){ render(); }); return; }
  render(); }
if(window.LiveShot) LiveShot.use(function(){ if(!app.querySelector('canvas.ink')) return null; var c=curOf(); if(!c||c.phase!=='quiz') return null; var p=c.page||0; return {no:tSubId(c)+'-p'+(p+1),title:'영어 동사 단어 '+DAYNAME[day]+' '+SL(c)+' '+tLabel(c)+' '+(p+1)+'쪽',img:tImages(c)[p]}; });
route();
document.addEventListener('sp-sync',function(ev){ try{ var ks=(ev&&ev.detail&&ev.detail.keys)||[]; if(ks.indexOf(LS)>=0){ S=load(LS)||S; render(); } }catch(x){} });
})();

// 주말 미션 대시보드 (home.html) + 다른 페이지의 "주말 미션으로" 버튼
// 아이 이름, 정답은 이 파일에 없음.
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec';
  var FLAG = 'sp-from-dash';

  // ===== 설정 (주말마다 여기만 바꾸면 됨) =====
  // math.rule: null = 그날 수학 과제 기준이 아직 없음 (게임 시간에 안 셈, 보너스도 잠김)
  var WEEKENDS = [
    {
      sat: '2026-12-19', sun: '2026-12-20',
      vocab: { sat: 'vocab-w1-sat', sun: 'vocab-w1-sun' },
      vocabUrl: { sat: 'vocab.html?day=sat', sun: 'vocab.html?day=sun' },
      math: { set: '오답1217', label: '12/17 오답 단계 풀기', rule: null }
    }
  ];
  var REWARD = { eng: 60, math: 60, kor: 30, sci: 30, his: 30, bonus: 30 };
  // ===========================================

  function isStandalone() {
    try { return window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches; } catch (e) { return false; }
  }

  // 대시보드가 아닌 페이지(vocab.html, answer.html)에서는 돌아가기 버튼만 붙임
  if (!document.getElementById('dash')) {
    var fromDash = false;
    try { fromDash = sessionStorage.getItem(FLAG) === '1'; } catch (e) {}
    if (!fromDash && !isStandalone()) return;
    var addHome = function () {
      var a = document.createElement('a');
      a.href = 'home.html';
      a.textContent = '🏠 주말 미션';
      a.setAttribute('style', 'position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:40;background:#1d2430;color:#fff;text-decoration:none;font:600 16px -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;padding:11px 16px;border-radius:24px;box-shadow:0 4px 14px rgba(0,0,0,.25)');
      document.body.appendChild(a);
      document.body.style.paddingBottom = '70px';
    };
    if (document.body) addHome(); else document.addEventListener('DOMContentLoaded', addHome);
    return;
  }

  var css = document.createElement('style');
  css.textContent = [
    '*{box-sizing:border-box}',
    'body{margin:0;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;background:#f3f5f9;color:#1d2430;-webkit-text-size-adjust:100%}',
    '.wrap{max-width:860px;margin:0 auto;padding:calc(18px + env(safe-area-inset-top)) 18px 60px}',
    'h1{font-size:28px;margin:4px 0 2px}',
    '.date{color:#5a6577;font-size:17px;margin:0 0 16px}',
    '.days{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px}',
    '.day{border:2px solid #d9dfea;background:#fff;border-radius:16px;padding:12px;font-size:19px;font-weight:700;text-align:center;color:#1d2430}',
    '.day.on{border-color:#3b6fd8;background:#eaf0fc;color:#2d5bb8}',
    '.day small{display:block;font-size:14px;font-weight:500;color:#5a6577;margin-top:2px}',
    '.earn{background:#1d2430;color:#fff;border-radius:22px;padding:20px 22px;margin-bottom:18px}',
    '.earn .l{font-size:17px;opacity:.85}',
    '.earn .big{font-size:44px;font-weight:900;margin:4px 0 8px;letter-spacing:-.5px}',
    '.earn .bar{height:12px;border-radius:8px;background:rgba(255,255,255,.18);overflow:hidden}',
    '.earn .bar i{display:block;height:100%;background:#4cd27a;border-radius:8px;width:0}',
    '.earn .s{font-size:15px;opacity:.8;margin-top:8px}',
    '.grid{display:grid;grid-template-columns:1fr;gap:14px}',
    '@media(min-width:640px){.grid{grid-template-columns:1fr 1fr}}',
    'a.m,div.m{display:block;background:#fff;border-radius:20px;padding:18px 18px 16px;box-shadow:0 2px 10px rgba(20,30,60,.07);color:inherit;text-decoration:none;border:3px solid transparent;position:relative;min-height:150px}',
    '.m.done{border-color:#2e9d53;background:#f1fbf4}',
    '.m.wait{opacity:.55;box-shadow:none;background:#eceff4}',
    '.m .top{display:flex;align-items:center;gap:10px}',
    '.m .ic{font-size:34px;line-height:1}',
    '.m .name{font-size:23px;font-weight:800}',
    '.m .chip{margin-left:auto;font-size:16px;font-weight:800;padding:5px 12px;border-radius:20px;background:#fff3d6;color:#a35d00;white-space:nowrap}',
    '.m.done .chip{background:#2e9d53;color:#fff}',
    '.m.wait .chip{background:#dde2ea;color:#5a6577}',
    '.m .what{font-size:17px;line-height:1.5;margin:10px 0 8px;color:#3a4456}',
    '.m .st{font-size:17px;font-weight:700;color:#2d5bb8}',
    '.m.done .st{color:#2e7d32}',
    '.m.wait .st{color:#5a6577;font-weight:600}',
    '.m .note{font-size:14px;color:#8a5a00;margin-top:6px}',
    '.m .go{position:absolute;right:16px;bottom:14px;font-size:16px;font-weight:700;color:#3b6fd8}',
    '.m.done .go{color:#2e7d32}',
    '.dots{display:flex;gap:6px;margin-top:8px}',
    '.dots i{flex:1;height:10px;border-radius:6px;background:#e4e8f0}',
    '.dots i.on{background:#2e9d53}',
    '.bonus{margin-top:14px;background:#fff8e6;border:2px dashed #f3c969;border-radius:20px;padding:16px 18px;font-size:18px;line-height:1.5}',
    '.bonus b{font-size:20px}',
    '.bonus.ok{background:#f1fbf4;border:3px solid #2e9d53}',
    '.bonus .s{font-size:15px;color:#5a6577}'
  ].join('\n');
  document.head.appendChild(css);

  var root = document.getElementById('dash');
  var mathP = null, mathErr = null, mathLoading = false;
  var DAYKO = { sat: '토요일', sun: '일요일' };
  var picked = null;

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function md(s) { var p = s.split('-'); return Number(p[1]) + '월 ' + Number(p[2]) + '일'; }
  function hm(min) {
    if (!min) return '0분';
    var h = Math.floor(min / 60), m = min % 60;
    return (h ? h + '시간' : '') + (h && m ? ' ' : '') + (m ? m + '분' : '');
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function readLS(k) { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } }

  function pickWeekend(today) {
    for (var i = 0; i < WEEKENDS.length; i++) { if (today <= WEEKENDS[i].sun) return { w: WEEKENDS[i], when: today >= WEEKENDS[i].sat ? 'now' : 'next' }; }
    return { w: WEEKENDS[WEEKENDS.length - 1], when: 'past' };
  }

  function loadMath(w) {
    if (mathLoading || mathP) return;
    mathLoading = true;
    fetch(API + '?api=progress&set=' + encodeURIComponent(w.math.set), { credentials: 'omit', redirect: 'follow' })
      .then(function (r) { return r.json(); })
      .then(function (res) { if (!res || !res.ok) throw new Error('불러오기 실패'); mathP = res.data; })
      .catch(function (e) { mathErr = e && e.message ? e.message : String(e); })
      .then(function () { mathLoading = false; render(); });
  }

  function mathState() {
    if (!mathP) return { text: mathErr ? '진행 상황을 못 불러왔어' : '진행 상황 불러오는 중…', allDone: false };
    var S = mathP.stages, names = { 1: '1단계 다시 풀기', 2: '2단계 쌍둥이', 3: '3단계 응용' };
    var passed = 0; for (var s = 1; s <= 3; s++) if (S[s] && S[s].passed) passed++;
    if (passed === 3) return { text: '3단계 모두 통과 🎉', allDone: true, passed: 3 };
    var cur = 1; for (s = 1; s <= 3; s++) { if (S[s] && S[s].open && !S[s].passed) { cur = s; break; } }
    var st = S[cur];
    return { text: '지금 ' + names[cur] + ' · ' + st.right + '/' + st.total + ' 맞힘 (통과 ' + st.need + '문제)', allDone: false, passed: passed };
  }

  function render() {
    var now = new Date(), today = ymd(now), dow = now.getDay();
    var pw = pickWeekend(today), w = pw.w;
    var todayKey = today === w.sat ? 'sat' : (today === w.sun ? 'sun' : null);
    var day = picked || todayKey || 'sat';
    var dateStr = day === 'sat' ? w.sat : w.sun;
    var isToday = todayKey === day;
    loadMath(w);

    // 영어
    var v = readLS(w.vocab[day]) || { passed: 0, total: 3, done: false };
    var vt = 3;
    if (v.total !== 3 && !v.done) v = { passed: 0, total: 3, done: false };
    var engDone = !!v.done;
    // 수학
    var ms = mathState();
    var mathCounted = w.math.rule !== null;
    var mathDone = false; // 기준(rule)이 정해지면 여기서 판정

    var counted = [{ id: 'eng', done: engDone }];
    if (mathCounted) counted.push({ id: 'math', done: mathDone });
    var earned = 0, max = 0, doneN = 0;
    counted.forEach(function (c) { max += REWARD[c.id]; if (c.done) { earned += REWARD[c.id]; doneN++; } });
    var bonusOpen = mathCounted; // 수학 기준이 없으면 보너스 잠김
    var allDone = bonusOpen && doneN === counted.length;
    if (bonusOpen) { max += REWARD.bonus; if (allDone) earned += REWARD.bonus; }

    var h = '';
    h += '<h1>🎮 주말 미션</h1>';
    var lead = pw.when === 'past' ? '지난 주말 미션이야. 다음 주말 미션은 준비 중!' : (pw.when === 'next' ? '이번 주말 미션 미리 보기' : '학원 숙제 끝나고 하나씩 깨 보자');
    h += '<p class="date">' + md(dateStr) + ' ' + DAYKO[day] + ' · ' + lead + '</p>';
    h += '<div class="days">';
    ['sat', 'sun'].forEach(function (d) {
      var vv = readLS(w.vocab[d]);
      var tag = (todayKey === d ? '오늘' : md(d === 'sat' ? w.sat : w.sun)) + (vv && vv.done ? ' · 영어 ✓' : '');
      h += '<button class="day' + (d === day ? ' on' : '') + '" data-day="' + d + '">' + DAYKO[d] + '<small>' + tag + '</small></button>';
    });
    h += '</div>';

    h += '<div class="earn"><div class="l">' + (isToday ? '오늘' : DAYKO[day] + '에') + ' 번 게임 시간</div>';
    h += '<div class="big">' + hm(earned) + '</div>';
    h += '<div class="bar"><i style="width:' + (max ? Math.round(earned / max * 100) : 0) + '%"></i></div>';
    h += '<div class="s">미션 ' + doneN + '/' + counted.length + ' 완료 · 지금 벌 수 있는 시간 ' + hm(max) + '</div></div>';

    h += '<div class="grid">';
    // 영어 카드
    var dots = ''; for (var i = 0; i < vt; i++) dots += '<i class="' + (i < (v.passed || 0) ? 'on' : '') + '"></i>';
    h += '<a class="m' + (engDone ? ' done' : '') + '" href="' + w.vocabUrl[day] + '" data-go="1">';
    h += '<div class="top"><span class="ic">🔤</span><span class="name">영어 단어</span><span class="chip">' + (engDone ? '✓ +' : '+') + hm(REWARD.eng) + '</span></div>';
    h += '<div class="what">단어 150개 · 50개씩 3세트<br>세트마다 1차 48개 이상, 아니면 재시험 25문제 모두 맞히면 통과</div>';
    h += '<div class="st">' + (engDone ? '✓ 완료!' : ((v.passed || 0) ? (v.passed + '/' + vt + ' 세트 통과') : '시작 전')) + '</div>';
    h += '<div class="dots">' + dots + '</div>';
    h += '<span class="go">' + (engDone ? '복습하기 ›' : '하러 가기 ›') + '</span></a>';

    // 수학 카드
    h += '<a class="m' + (mathCounted && mathDone ? ' done' : '') + '" href="answer.html?set=' + encodeURIComponent(w.math.set) + '" data-go="1">';
    h += '<div class="top"><span class="ic">📐</span><span class="name">수학</span><span class="chip">+' + hm(REWARD.math) + '</span></div>';
    h += '<div class="what">' + esc(w.math.label) + '<br>단계 통과하면 용돈도 쌓여</div>';
    h += '<div class="st">' + esc(ms.text) + '</div>';
    if (!mathCounted) h += '<div class="note">오늘 할 분량이 정해지면 여기서 체크돼.</div>';
    h += '<span class="go">하러 가기 ›</span></a>';

    // 준비 중 카드
    [['📖', '국어'], ['🔬', '과학'], ['🏛️', '역사']].forEach(function (x) {
      h += '<div class="m wait"><div class="top"><span class="ic">' + x[0] + '</span><span class="name">' + x[1] + '</span><span class="chip">+' + hm(30) + '</span></div>';
      h += '<div class="what">미션 준비 중</div><div class="st">곧 열려</div></div>';
    });
    h += '</div>';

    h += '<div class="bonus' + (allDone ? ' ok' : '') + '"><b>🎁 ' + (allDone ? '모두 완료! 보너스 +30분 받았어' : '그날 미션 모두 완료하면 +30분') + '</b>';
    if (!bonusOpen) h += '<div class="s">수학 기준이 정해지면 열려</div>';
    h += '</div>';

    root.innerHTML = h;
    root.querySelectorAll('[data-day]').forEach(function (b) { b.onclick = function () { picked = b.getAttribute('data-day'); render(); window.scrollTo(0, 0); }; });
    root.querySelectorAll('[data-go]').forEach(function (a) { a.addEventListener('click', function () { try { sessionStorage.setItem(FLAG, '1'); } catch (e) {} }); });
  }

  function refresh() { mathP = null; mathErr = null; render(); }
  window.addEventListener('pageshow', function (e) { if (e.persisted) refresh(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') refresh(); });
  render();
})();
