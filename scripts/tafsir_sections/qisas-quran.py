G = "اقرأ القصة بتأمل، وخذ منها عبرة تطبقها في يومك، واسأل عالمًا أو دار الإفتاء المصرية عمّا يشكل عليك."
def r(s,a,b): return [f"{s}:{i}" for i in range(a,b+1)]
SPEC = {"title": "قصص قرآنية", "export": "QQ", "sections": [
  ("qq-ibra", "قصص العبرة", "أقوام وأشخاص ذكرهم القرآن عبرة."),
  ("qq-iman", "أهل الإيمان والثبات", "رجال ونساء ثبتوا على الحق."),
  ("qq-bani", "من أخبار بني إسرائيل", "وقائع ذكرها القرآن لتؤخذ منها العبرة."),
], "topics": [
 ("qq-ibra","qq-jannatayn","صاحب الجنتين","tree-outline",r(18,32,36),G),
 ("qq-ibra","qq-jannatayn2","موعظة صاحبه وهلاك الجنة","tree-outline",r(18,37,42),G),
 ("qq-ibra","qq-ashab-janna","أصحاب الجنة","fruit-grapes-outline",r(68,17,25),G),
 ("qq-ibra","qq-fil","أصحاب الفيل","elephant",r(105,1,5),G),
 ("qq-ibra","qq-saba","قوم سبأ والنعمة الزائلة","water-off-outline",r(34,15,19),G),
 ("qq-ibra","qq-habil","ابنا آدم","hand-heart-outline",r(5,27,31),G),
 ("qq-iman","qq-mumin-firawn","مؤمن آل فرعون","account-voice",r(40,28,29),G),
 ("qq-iman","qq-imraat-firawn","امرأة فرعون","home-heart",["66:11"],G),
 ("qq-iman","qq-yasin","رجل من أقصى المدينة","run-fast",r(36,20,27),G),
 ("qq-iman","qq-bilqis","ملكة سبأ","crown-outline",["27:32","27:33","27:34","27:35"],G),
 ("qq-bani","qq-baqara","قصة البقرة","cow",r(2,67,71),G),
 ("qq-bani","qq-qarya","الذي مر على قرية","home-city-outline",["2:259"],G),
 ("qq-bani","qq-alf","الذين خرجوا من ديارهم","exit-run",["2:243"],G),
]}
