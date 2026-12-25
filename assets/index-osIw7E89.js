var V=Object.defineProperty;var W=(a,t,e)=>t in a?V(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var g=(a,t,e)=>W(a,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();const G=[{id:"analog-01",subjectId:"analog",stem:"在本征半导体硅中掺入少量五价元素（如磷），形成的杂质半导体类型及其多数载流子分别是？",options:["N型半导体，自由电子","P型半导体，空穴","N型半导体，空穴","P型半导体，自由电子"],answer:0,explanation:"五价元素提供多余的自由电子，形成 N 型半导体，多子为自由电子。",isBuiltin:!0},{id:"analog-02",subjectId:"analog",stem:"当 PN 结外加反向电压时，其空间电荷区（耗尽层）的宽度变化为？",options:["变宽","变窄","保持不变","瞬间消失"],answer:0,explanation:"反向偏置增强内电场，使多子进一步远离结面，空间电荷区变宽。",isBuiltin:!0},{id:"analog-03",subjectId:"analog",stem:"常温下，普通硅二极管正向导通时的管压降典型值约为？",options:["0.2 V","0.7 V","1.5 V","3.3 V"],answer:1,explanation:"硅二极管正向导通压降约 0.7V，锗管约 0.2~0.3V。",isBuiltin:!0},{id:"analog-04",subjectId:"analog",stem:"双极型三极管（BJT）正常工作在放大区时，两个 PN 结的偏置条件应为？",options:["发射结正偏，集电结正偏","发射结反偏，集电结反偏","发射结正偏，集电结反偏","发射结反偏，集电结正偏"],answer:2,explanation:"放大区条件：发射结正偏、集电结反偏；两结均正偏为饱和区，均反偏为截止区。",isBuiltin:!0},{id:"analog-05",subjectId:"analog",stem:"在基本共射极放大电路中，输出电压与输入电压的相位关系是？",options:["同相（0°）","反相（180°）","超前 90°","滞后 90°"],answer:1,explanation:"共射放大电路具有电压反相放大特性，输出与输入相位差 180°。",isBuiltin:!0},{id:"analog-06",subjectId:"analog",stem:"共集电极放大电路（射极跟随器）最显著的特点是？",options:["电压放大倍数很大，输入电阻很低","电压放大倍数约等于 1，输入电阻高、输出电阻低","输出与输入反相，输出电阻极高","只能放大直流信号，不能放大交流信号"],answer:1,explanation:"射极跟随器电压增益略小于 1 且同相，高输入电阻、低输出电阻，常作缓冲级。",isBuiltin:!0},{id:"analog-07",subjectId:"analog",stem:"在放大电路中引入电压串联负反馈，对其输入电阻和输出电阻的影响分别是？",options:["增大输入电阻，减小输出电阻","减小输入电阻，增大输出电阻","两者均增大","两者均减小"],answer:0,explanation:"串联负反馈增大输入电阻，电压负反馈稳定输出电压并减小输出电阻。",isBuiltin:!0},{id:"analog-08",subjectId:"analog",stem:"理想运算放大器工作在线性区（深度负反馈）时，分析电路的两个基本法则是？",options:["虚短与虚断","开路与饱和","谐振与截止","同相与反相"],answer:0,explanation:"线性区理想运放满足 u+ = u-（虚短）且 i+ = i- = 0（虚断）。",isBuiltin:!0},{id:"analog-09",subjectId:"analog",stem:"理想运放构成的反相比例运算电路中，输入电阻 R1 = 10 kΩ，反馈电阻 Rf = 50 kΩ，则闭环电压放大倍数 Au 为？",options:["+5","-5","+6","-0.2"],answer:1,explanation:"反相比例放大器 Au = -Rf / R1 = -50 / 10 = -5。",isBuiltin:!0},{id:"analog-10",subjectId:"analog",stem:"NPN 共射极放大电路出现截止失真时，通常说明静态工作点 Q 过低，应如何调整？",options:["减小基极偏置电阻 Rb，增大 IBQ","增大基极偏置电阻 Rb，减小 IBQ","断开直流电源 VCC","大幅增大输入信号幅度"],answer:0,explanation:"截止失真因 Q 点过低引起，减小 Rb 可增大基极静态电流 IBQ，抬高 Q 点。",isBuiltin:!0},{id:"analog-11",subjectId:"analog",stem:"乙类互补对称功率放大电路（OCL）由于三极管存在死区电压，容易产生哪种特有失真？",options:["交越失真","相位失真","群延时失真","混叠失真"],answer:0,explanation:"乙类功放信号过零附近两管均截止，产生交越失真，通常改为甲乙类偏置消除。",isBuiltin:!0},{id:"analog-12",subjectId:"analog",stem:"正弦波振荡电路满足自激振荡的相位平衡条件是环路总相移等于？",options:["(2n + 1)π","2nπ（n 为整数）","π / 2","π / 4"],answer:1,explanation:"自激振荡要求正反馈，环路总相移 φA + φF = 2nπ，且起振时 |AF| > 1。",isBuiltin:!0},{id:"complex-01",subjectId:"complex",stem:"设虚数单位 i 满足 i² = -1，则 i²⁰²⁵ 的值为？",options:["1","-1","i","-i"],answer:2,explanation:"2025 = 4 × 506 + 1，因 i⁴ = 1，故 i²⁰²⁵ = i¹ = i。",isBuiltin:!0},{id:"complex-02",subjectId:"complex",stem:"复数 z = 1 - √3 i 的模 |z| 与主辐角 arg(z) 分别是？",options:["|z| = 2，arg(z) = -π/3","|z| = 2，arg(z) = π/3","|z| = 4，arg(z) = -π/6","|z| = √2，arg(z) = -π/4"],answer:0,explanation:"|z| = √(1² + (-√3)²) = 2，z 在第四象限，tanθ = -√3，主辐角为 -π/3。",isBuiltin:!0},{id:"complex-03",subjectId:"complex",stem:"根据欧拉公式 e^(iθ) = cosθ + i sinθ，复指数 e^(iπ) 的值等于？",options:["1","-1","i","0"],answer:1,explanation:"e^(iπ) = cosπ + i sinπ = -1。",isBuiltin:!0},{id:"complex-04",subjectId:"complex",stem:"复变函数 f(z) = u(x,y) + i v(x,y) 在一点可导的必要条件（柯西-黎曼方程）是？",options:["∂u/∂x = ∂v/∂y 且 ∂u/∂y = -∂v/∂x","∂u/∂x = -∂v/∂y 且 ∂u/∂y = ∂v/∂x","∂u/∂x = ∂u/∂y 且 ∂v/∂x = ∂v/∂y","∂u/∂x + ∂v/∂y = 0"],answer:0,explanation:"柯西-黎曼（C-R）方程为 ux = vy 且 uy = -vx。",isBuiltin:!0},{id:"complex-05",subjectId:"complex",stem:"若 f(z) 在单连通区域 D 内处处解析，C 为 D 内任意一条简单闭曲线，则积分 ∮_C f(z)dz 等于？",options:["2πi","1","0","f(0)"],answer:2,explanation:"由柯西积分定理，单连通解析区域内沿任意闭曲线的积分为 0。",isBuiltin:!0},{id:"complex-06",subjectId:"complex",stem:"沿正向单位圆周 |z| = 1 的复积分 ∮ (1/z) dz 的结果为？",options:["0","πi","2πi","2π"],answer:2,explanation:"令 z = e^(iθ)，dz = i e^(iθ)dθ，积分从 0 到 2π 得 2πi。",isBuiltin:!0},{id:"complex-07",subjectId:"complex",stem:"点 z = 0 是函数 f(z) = (sin z) / z 的哪一类孤立奇点？",options:["可去奇点","一阶极点","二阶极点","本性奇点"],answer:0,explanation:"因为 lim(z→0) (sin z)/z = 1 为有限值，故 z = 0 是可去奇点。",isBuiltin:!0},{id:"complex-08",subjectId:"complex",stem:"点 z = 0 是函数 f(z) = e^(1/z) 的哪一类孤立奇点？",options:["可去奇点","一阶极点","本性奇点","解析点"],answer:2,explanation:"e^(1/z) 在 z = 0 的洛朗展开含无穷多个负幂项，故为本性奇点。",isBuiltin:!0},{id:"complex-09",subjectId:"complex",stem:"函数 f(z) = 1 / [z(z - 2)] 在一阶极点 z = 2 处的留数 Res[f(z), 2] 等于？",options:["2","-1/2","1/2","0"],answer:2,explanation:"一阶极点留数 Res[f, 2] = lim(z→2) (z-2)·f(z) = lim(z→2) 1/z = 1/2。",isBuiltin:!0},{id:"complex-10",subjectId:"complex",stem:"函数 f(z) = e^z / z² 在 z = 0 处的留数 Res[f(z), 0] 等于？",options:["0","1","2","1/2"],answer:1,explanation:"e^z / z² = 1/z² + 1/z + 1/2 + ...，z⁻¹ 项的系数即留数为 1。",isBuiltin:!0},{id:"complex-11",subjectId:"complex",stem:"区域内解析函数 f(z) = u(x,y) + i v(x,y) 的实部 u 与虚部 v 必定满足拉普拉斯方程，因此它们都是？",options:["调和函数","奇函数","有界常数","周期函数"],answer:0,explanation:"解析函数的实部与虚部均满足 ∂²u/∂x² + ∂²u/∂y² = 0，互为共轭调和函数。",isBuiltin:!0},{id:"complex-12",subjectId:"complex",stem:"复幂级数 ∑(n=0 到 ∞) (zⁿ / 2ⁿ) 的收敛半径 R 等于？",options:["1/2","1","2","∞"],answer:2,explanation:"该级数为公比 z/2 的几何级数，当 |z/2| < 1 即 |z| < 2 时收敛，R = 2。",isBuiltin:!0},{id:"linear-01",subjectId:"linear",stem:"设 A 为 3 阶方阵，且行列式 |A| = 2，则 |2A| 的值为？",options:["4","6","8","16"],answer:3,explanation:"n 阶方阵满足 |kA| = kⁿ|A|，故 |2A| = 2³ × 2 = 16。",isBuiltin:!0},{id:"linear-02",subjectId:"linear",stem:"设 A、B 均为 n 阶可逆矩阵，则乘积矩阵的逆 (AB)⁻¹ 等于？",options:["A⁻¹B⁻¹","B⁻¹A⁻¹","AB⁻¹","(BA)⁻¹"],answer:1,explanation:"矩阵乘积求逆遵循“穿脱原则”：(AB)⁻¹ = B⁻¹A⁻¹。",isBuiltin:!0},{id:"linear-03",subjectId:"linear",stem:"n 阶方阵 A 可逆（非奇异）的充分必要条件是？",options:["|A| = 0","|A| ≠ 0","A 为对称矩阵","A 的所有元素非零"],answer:1,explanation:"方阵可逆 ⇔ 行列式 |A| ≠ 0 ⇔ 满秩 r(A) = n。",isBuiltin:!0},{id:"linear-04",subjectId:"linear",stem:"已知 3 阶方阵 A 的三个特征值分别为 1、2、-3，则行列式 |A| 等于？",options:["0","6","-6","-1"],answer:2,explanation:"方阵行列式等于其所有特征值的乘积：1 × 2 × (-3) = -6。",isBuiltin:!0},{id:"linear-05",subjectId:"linear",stem:"方阵 A 主对角线元素之和称为矩阵的迹 tr(A)，它始终等于 A 的？",options:["所有特征值之和","所有特征值之积","行列式的绝对值","矩阵的秩"],answer:0,explanation:"矩阵的迹等于所有特征值（计重数）之和。",isBuiltin:!0},{id:"linear-06",subjectId:"linear",stem:"设 A 为 m × n 矩阵，则齐次线性方程组 Ax = 0 有非零解的充分必要条件是？",options:["r(A) = n","r(A) < n","r(A) = m","m = n"],answer:1,explanation:"当系数矩阵秩小于未知数个数 n 时，存在自由未知量，方程组有非零解。",isBuiltin:!0},{id:"linear-07",subjectId:"linear",stem:"三维向量组 α1 = (1, 0, 0)，α2 = (0, 1, 0)，α3 = (1, 1, 0) 的秩为？",options:["1","2","3","0"],answer:1,explanation:"α3 = α1 + α2，而 α1 与 α2 线性无关，故该向量组的秩为 2。",isBuiltin:!0},{id:"linear-08",subjectId:"linear",stem:"实对称矩阵属于不同特征值的特征向量之间具有什么关系？",options:["相互平行","相互正交","必线性相关","模长必相等"],answer:1,explanation:"实对称矩阵对应于不同特征值的特征向量必彼此正交（内积为 0）。",isBuiltin:!0},{id:"linear-09",subjectId:"linear",stem:"二阶矩阵 A 的第一行为 [3, 1]，第二行为 [2, 4]，则行列式 |A| 的值为？",options:["10","14","8","12"],answer:0,explanation:"|A| = 3 × 4 - 1 × 2 = 12 - 2 = 10。",isBuiltin:!0},{id:"linear-10",subjectId:"linear",stem:"若实方阵 A 满足 AᵀA = E（单位矩阵），则 A 被称为正交矩阵，其行列式 |A| 的可能取值是？",options:["只能为 0","只能为 1","1 或 -1","任意非零实数"],answer:2,explanation:"|AᵀA| = |A|² = |E| = 1，因此 |A| = ±1。",isBuiltin:!0},{id:"linear-11",subjectId:"linear",stem:"对一个矩阵施行有限次初等行变换，下列哪项性质一定保持不变？",options:["矩阵的秩","矩阵的迹","矩阵的行列式值","矩阵的特征值"],answer:0,explanation:"初等变换不改变矩阵的秩，但可能改变行列式、迹与特征值。",isBuiltin:!0},{id:"linear-12",subjectId:"linear",stem:"非齐次线性方程组 Ax = b 有解的充分必要条件是？",options:["r(A) = r(A, b)","r(A) < r(A, b)","r(A) = 0","|A| = 0"],answer:0,explanation:"系数矩阵的秩等于增广矩阵 (A, b) 的秩时，方程组有解。",isBuiltin:!0},{id:"em-01",subjectId:"em",stem:"静电场是保守场（无旋场），其电场强度 E 满足的微分方程是？",options:["∇ × E = 0","∇ · E = 0","∇ × E = J","∇ · E = -∂B/∂t"],answer:0,explanation:"静电场环路积分为零，微分形式即 ∇ × E = 0。",isBuiltin:!0},{id:"em-02",subjectId:"em",stem:"磁感应强度 B 满足磁通连续性原理（磁场无源性），其微分形式为？",options:["∇ · B = 0","∇ × B = 0","∇ · B = ρ","∇ · B = μ₀J"],answer:0,explanation:"自然界不存在孤立磁单极子，磁力线总是闭合的，故 ∇ · B = 0。",isBuiltin:!0},{id:"em-03",subjectId:"em",stem:"真空中静止点电荷 q 在距离 r 处产生的电场强度大小与距离 r 的关系是？",options:["与 r 成正比","与 r 成反比","与 r² 成反比","与 r³ 成反比"],answer:2,explanation:"由库仑定律 E = q / (4πε₀r²)，电场强度大小与距离平方成反比。",isBuiltin:!0},{id:"em-04",subjectId:"em",stem:"麦克斯韦对安培环路定律做出关键修正，引入的位移电流密度 Jd 表达式为？",options:["Jd = ∂D / ∂t","Jd = ∂B / ∂t","Jd = σE","Jd = ∇ × H"],answer:0,explanation:"变化的电位移矢量产生位移电流：Jd = ∂D / ∂t。",isBuiltin:!0},{id:"em-05",subjectId:"em",stem:"电磁波在真空中的传播速度 c 与真空介电常数 ε₀、磁导率 μ₀ 的关系是？",options:["c = 1 / √(μ₀ε₀)","c = √(μ₀ε₀)","c = √(μ₀ / ε₀)","c = μ₀ε₀"],answer:0,explanation:"真空中光速 c = 1 / √(μ₀ε₀) ≈ 3 × 10⁸ m/s。",isBuiltin:!0},{id:"em-06",subjectId:"em",stem:"描述电磁场能量流动方向与功率密度的坡印廷矢量（Poynting Vector）定义为？",options:["S = E × H","S = E · H","S = D × B","S = E / H"],answer:0,explanation:"坡印廷矢量 S = E × H，单位为 W/m²，方向与电磁波能流方向一致。",isBuiltin:!0},{id:"em-07",subjectId:"em",stem:"在两种理想介质的分界面上，电场强度 E 的切向分量满足的边界条件是？",options:["切向分量连续（E1t = E2t）","切向分量之和为零","切向分量与介电常数成正比","切向分量恒等于零"],answer:0,explanation:"由 ∇ × E 导出，任意媒质分界面上电场强度切向分量总是连续的。",isBuiltin:!0},{id:"em-08",subjectId:"em",stem:"静电平衡状态下，理想导体外表面附近的电场强度方向总是？",options:["垂直于导体表面","平行于导体表面","与导体表面成 45° 角","方向完全随机"],answer:0,explanation:"理想导体为等位体，表面切向电场为零，故表面电场垂直于导体表面。",isBuiltin:!0},{id:"em-09",subjectId:"em",stem:"法拉第电磁感应定律（时变磁场产生涡旋电场）的微分形式是？",options:["∇ × E = -∂B / ∂t","∇ × H = ∂D / ∂t","∇ · D = ρ","∇ · B = 0"],answer:0,explanation:"法拉第定律微分形式为 ∇ × E = -∂B / ∂t，负号体现楞次定律。",isBuiltin:!0},{id:"em-10",subjectId:"em",stem:"高频电磁波在良导体表面传播时会发生趋肤效应，频率 f 越高，趋肤深度 δ 将？",options:["越小","越大","不变","先增大后不变"],answer:0,explanation:"δ = 1 / √(πfμσ)，频率越高，趋肤深度越小，电流越集中于表面。",isBuiltin:!0},{id:"em-11",subjectId:"em",stem:"自由空间中的均匀平面电磁波属于横电磁波（TEM 波），其 E、H 与传播方向 k 满足？",options:["E、H、k 三者两两互相垂直","E 与 k 平行，H 与 k 垂直","E 与 H 平行，均垂直于 k","H 与 k 平行，E 与 k 垂直"],answer:0,explanation:"TEM 波中电场、磁场均无传播方向分量，且 E、H、k 构成右手正交系。",isBuiltin:!0},{id:"em-12",subjectId:"em",stem:"忽略边缘效应时，平行板电容器电容量 C = εS / d。若仅将极板间距 d 增大为原来的 2 倍，则电容 C 变为？",options:["原来的 1/2","原来的 2 倍","原来的 4 倍","保持不变"],answer:0,explanation:"电容与极板间距 d 成反比，d 翻倍则电容减半。",isBuiltin:!0}],U=[{id:"english-01",subjectId:"english",stem:"If I ____ you, I would review all the wrong questions before the final exam.",options:["am","was","were","be"],answer:2,explanation:"与现在事实相反的虚拟语气条件句中，be 动词统一用 were。",isBuiltin:!0},{id:"english-02",subjectId:"english",stem:"Not only ____ the experiment on time, but she also wrote a thorough report.",options:["she finished","did she finish","she did finish","finished she"],answer:1,explanation:"Not only 置于句首时，前一个分句需要部分倒装，借助助动词 did。",isBuiltin:!0},{id:"english-03",subjectId:"english",stem:"____ from the top of the watchtower, the whole wasteland camp looks calm.",options:["Seeing","Seen","To see","Having seen"],answer:1,explanation:"逻辑主语 the whole wasteland camp 与 see 为被动关系，故用过去分词 Seen。",isBuiltin:!0},{id:"english-04",subjectId:"english",stem:"The new curriculum is designed to ____ the gap between theory and engineering practice.",options:["bridge","break","split","drop"],answer:0,explanation:"bridge the gap 为固定搭配，意为“弥合差距、架起桥梁”。",isBuiltin:!0},{id:"english-05",subjectId:"english",stem:"This is the exact laboratory ____ we tested the amplifier circuit last week.",options:["which","that","where","what"],answer:2,explanation:"定语从句中主谓宾完整，先行词 laboratory 在从句中作地点状语，用关系副词 where。",isBuiltin:!0},{id:"english-06",subjectId:"english",stem:"Despite repeated failures, the research team chose to ____ until they found a solution.",options:["persevere","abandon","hesitate","postpone"],answer:0,explanation:"persevere 意为“坚持不懈”，符合句意；abandon 放弃，hesitate 犹豫，postpone 推迟。",isBuiltin:!0},{id:"english-07",subjectId:"english",stem:"The professor strongly suggested that every student ____ the lab report by Friday.",options:["submits","submitted","submit","will submit"],answer:2,explanation:"suggest 表“建议”时，宾语从句用虚拟语气 (should) + 动词原形，即 submit。",isBuiltin:!0},{id:"english-08",subjectId:"english",stem:"By the end of next semester, we ____ all the required core courses.",options:["complete","have completed","will have completed","had completed"],answer:2,explanation:"by the end of + 将来时间，主句应使用将来完成时 will have done。",isBuiltin:!0},{id:"english-09",subjectId:"english",stem:'In modern cities, smartphones have become "ubiquitous". The word "ubiquitous" most closely means ____.',options:["extremely expensive","existing everywhere","rapidly outdated","rarely noticed"],answer:1,explanation:"ubiquitous 意为“无处不在的”，与 existing everywhere 同义。",isBuiltin:!0},{id:"english-10",subjectId:"english",stem:"After months of training, he is thoroughly familiar ____ the operating procedures.",options:["to","with","for","at"],answer:1,explanation:"be familiar with sth. 表示“（人）熟悉某事物”。",isBuiltin:!0},{id:"english-11",subjectId:"english",stem:"____ challenging the final exam may be, staying calm will help you perform better.",options:["However","Whatever","Whenever","Wherever"],answer:0,explanation:"修饰形容词 challenging 引导让步状语从句，应使用 However（= No matter how）。",isBuiltin:!0},{id:"english-12",subjectId:"english",stem:"The data from the second trial were ____ with our previous findings, confirming the hypothesis.",options:["consistent","contradictory","reluctant","irrelevant"],answer:0,explanation:"be consistent with 表示“与……一致”，与后文 confirming the hypothesis 呼应。",isBuiltin:!0},{id:"history-01",subjectId:"history",stem:"中国近代史的开端标志是下列哪一历史事件？",options:["1840年鸦片战争","1851年金田起义","1894年甲午战争","1911年辛亥革命"],answer:0,explanation:"1840 年鸦片战争后，中国开始沦为半殖民地半封建社会，是中国近代史的开端。",isBuiltin:!0},{id:"history-02",subjectId:"history",stem:"1842年，清政府被迫与英国签订的中国近代史上第一个不平等条约是？",options:["《北京条约》","《马关条约》","《南京条约》","《辛丑条约》"],answer:2,explanation:"1842 年中英签订《南京条约》，是中国近代史上第一个不平等条约。",isBuiltin:!0},{id:"history-03",subjectId:"history",stem:"19世纪60至90年代，洋务运动的核心指导思想通常概括为？",options:["民主与科学","中学为体，西学为用","驱除鞑虏，恢复中华","实业救国，教育兴邦"],answer:1,explanation:"洋务派主张在不改变封建根本制度的前提下学习西方先进技术，即“中体西用”。",isBuiltin:!0},{id:"history-04",subjectId:"history",stem:"1898年戊戌维新运动（百日维新）的主要代表人物包括？",options:["康有为、梁启超","林则徐、魏源","曾国藩、李鸿章","孙中山、黄兴"],answer:0,explanation:"康有为、梁启超、谭嗣同等维新派推动了 1898 年戊戌变法。",isBuiltin:!0},{id:"history-05",subjectId:"history",stem:"1911年爆发的辛亥革命具有重大历史意义，它直接推翻了清朝统治并结束了中国两千多年的？",options:["奴隶社会制度","封建君主专制制度","半殖民地半封建社会","军阀割据局面"],answer:1,explanation:"辛亥革命推翻了清王朝，结束了中国两千多年的封建君主专制制度，建立了中华民国。",isBuiltin:!0},{id:"history-06",subjectId:"history",stem:"1915年，陈独秀在上海创办哪本刊物，标志着新文化运动的兴起？",options:["《民报》","《青年杂志》（后改名《新青年》）","《时务报》","《每周评论》"],answer:1,explanation:"1915 年陈独秀创办《青年杂志》（第二卷起改名《新青年》），拉开新文化运动序幕。",isBuiltin:!0},{id:"history-07",subjectId:"history",stem:"1919年爆发的五四运动是中国近代史上的重大转折点，它标志着中国革命进入？",options:["旧民主主义革命时期","新民主主义革命时期","社会主义改造时期","改革开放新时期"],answer:1,explanation:"五四运动中工人阶级登上政治舞台，标志着新民主主义革命的开端。",isBuiltin:!0},{id:"history-08",subjectId:"history",stem:"中国共产党第一次全国代表大会召开的时间和最初地点是？",options:["1921年7月，上海（后移至嘉兴南湖）","1922年7月，广州","1927年8月，南昌","1919年5月，北京"],answer:0,explanation:"1921 年 7 月中共一大在上海召开，最后一天转移至浙江嘉兴南湖游船上完成。",isBuiltin:!0},{id:"history-09",subjectId:"history",stem:"1935年1月召开的哪次会议，在危急关头挽救了党、挽救了红军、挽救了中国革命？",options:["八七会议","古田会议","遵义会议","瓦窑堡会议"],answer:2,explanation:"长征途中的遵义会议开始确立以毛泽东为主要代表的马克思主义正确路线在党中央的领导地位。",isBuiltin:!0},{id:"history-10",subjectId:"history",stem:"1937年7月7日爆发的哪一事件，标志着中国全民族抗日战争的开始？",options:["九一八事变","一·二八事变","卢沟桥事变（七七事变）","西安事变"],answer:2,explanation:"1937 年 7 月 7 日卢沟桥事变标志着日本全面侵华和中国全民族抗战的开始。",isBuiltin:!0},{id:"history-11",subjectId:"history",stem:"1945年8月15日，日本天皇裕仁以广播《终战诏书》形式宣布无条件投降，标志着什么取得伟大胜利？",options:["北伐战争","中国人民抗日战争","解放战争","护国运动"],answer:1,explanation:"1945 年 8 月 15 日日本宣布无条件投降，9 月 2 日签署投降书，抗日战争取得伟大胜利。",isBuiltin:!0},{id:"history-12",subjectId:"history",stem:"1949年10月1日中华人民共和国的成立，标志着中国实现了？",options:["新民主主义革命的基本胜利","社会主义三大改造的完成","工业化体系的全面建成","第一次国共合作的开始"],answer:0,explanation:"新中国成立结束了半殖民地半封建社会历史，标志着新民主主义革命取得基本胜利。",isBuiltin:!0},{id:"ai-01",subjectId:"ai",stem:"1950年发表《计算机器与智能》并提出“图灵测试”的计算机科学先驱是？",options:["艾伦·图灵（Alan Turing）","克劳德·香农（Claude Shannon）","冯·诺依曼（John von Neumann）","杰弗里·辛顿（Geoffrey Hinton）"],answer:0,explanation:"艾伦·图灵于 1950 年提出模仿游戏（即图灵测试），探讨机器是否能思考。",isBuiltin:!0},{id:"ai-02",subjectId:"ai",stem:"1956年被公认为“人工智能（Artificial Intelligence）”作为独立学科正式诞生的会议是？",options:["达特茅斯会议","索尔维会议","日内瓦会议","图灵研讨会"],answer:0,explanation:"1956 年麦卡锡等人在美国达特茅斯学院召开研讨会，正式提出“人工智能”术语。",isBuiltin:!0},{id:"ai-03",subjectId:"ai",stem:"在启发式搜索算法 A* 中，估价函数 f(n) = g(n) + h(n)，其中 g(n) 表示？",options:["从起点到当前节点 n 的实际代价","从节点 n 到目标节点的估计代价","节点 n 的子节点总数","搜索树的最大深度"],answer:0,explanation:"g(n) 为起点到 n 的已知实际路径代价，h(n) 为 n 到目标的启发式估计代价。",isBuiltin:!0},{id:"ai-04",subjectId:"ai",stem:"机器学习中，模型在训练集上误差极低，但在未见过的测试集上表现很差，这种现象称为？",options:["过拟合（Overfitting）","欠拟合（Underfitting）","梯度消失","特征归一化"],answer:0,explanation:"过拟合指模型过度记忆了训练数据中的噪声与细节，导致泛化能力下降。",isBuiltin:!0},{id:"ai-05",subjectId:"ai",stem:"下列哪一种算法属于典型的无监督学习（Unsupervised Learning）？",options:["K-Means 聚类","逻辑回归（Logistic Regression）","支持向量机（SVM）","随机森林分类器"],answer:0,explanation:"K-Means 无需样本标签即可对数据进行聚类，属于无监督学习。",isBuiltin:!0},{id:"ai-06",subjectId:"ai",stem:"多层神经网络训练中，利用链式求导法则从输出层向输入层高效计算权重梯度的算法是？",options:["反向传播算法（Backpropagation）","广度优先搜索（BFS）","迪杰斯特拉算法（Dijkstra）","快速排序（QuickSort）"],answer:0,explanation:"反向传播（BP）通过链式法则将误差梯度逐层回传，用于更新网络参数。",isBuiltin:!0},{id:"ai-07",subjectId:"ai",stem:"在二分类任务评估中，精确率（Precision）和召回率（Recall）的调和平均数称为？",options:["F1 分数（F1-Score）","均方误差（MSE）","交叉熵（Cross-Entropy）","学习率（LR）"],answer:0,explanation:"F1 = 2PR / (P + R)，综合衡量精确率与召回率。",isBuiltin:!0},{id:"ai-08",subjectId:"ai",stem:"2017年论文《Attention Is All You Need》提出的 Transformer 架构，其核心机制是？",options:["自注意力机制（Self-Attention）","循环隐藏状态（RNN）","遗传变异算子","规则专家系统"],answer:0,explanation:"Transformer 摒弃循环结构，完全基于自注意力机制并行建模序列依赖。",isBuiltin:!0},{id:"ai-09",subjectId:"ai",stem:"在强化学习（Reinforcement Learning）框架中，智能体（Agent）学习最优策略的主要反馈信号是？",options:["环境返回的奖励（Reward）","人工标注的分类标签","无标签样本的聚类中心","固定的解析公式"],answer:0,explanation:"强化学习通过与环境交互试错，以最大化长期累积奖励为目标优化策略。",isBuiltin:!0},{id:"ai-10",subjectId:"ai",stem:"卷积神经网络（CNN）中，池化层（Pooling Layer，如最大池化）的主要作用是？",options:["下采样降低特征图尺寸、减少计算量并增强局部平移不变性","增加输入图像的像素分辨率","替代损失函数计算分类准确率","将所有权重强制归零"],answer:0,explanation:"池化层通过空间降采样压缩特征维度、抑制过拟合，并提升平移鲁棒性。",isBuiltin:!0},{id:"ai-11",subjectId:"ai",stem:"深度学习中常用的正则化技术 Dropout，在模型训练阶段的具体做法是？",options:["按一定概率随机失活（丢弃）部分神经元输出","永久删除训练集中一半的样本","将学习率每步扩大两倍","只训练网络的第一层参数"],answer:0,explanation:"Dropout 在每次前向传播时随机屏蔽部分神经元，减少共适应以抑制过拟合。",isBuiltin:!0},{id:"ai-12",subjectId:"ai",stem:"使用梯度下降法优化目标函数时，若学习率（Learning Rate）设置过大，最容易导致？",options:["损失函数剧烈震荡甚至发散，无法收敛","模型参数完全不发生变化","必然直接跳到全局最优解","训练数据自动增加一倍"],answer:0,explanation:"学习率过大会使更新步长越过极小值点，导致损失震荡甚至发散。",isBuiltin:!0}],M=[...G,...U],f={CUSTOM_QUESTIONS:"fezd_custom_questions_v1",DELETED_BUILTIN:"fezd_deleted_builtin_ids_v1",WRONG_POOL:"fezd_wrong_pool_v1",SETTINGS:"fezd_settings_v1",RECORDS:"fezd_records_v1"};function B(a,t){try{const e=localStorage.getItem(a);return e?JSON.parse(e):t}catch{return t}}function x(a,t){try{localStorage.setItem(a,JSON.stringify(t))}catch{}}function I(){return B(f.CUSTOM_QUESTIONS,[])}function T(){return B(f.DELETED_BUILTIN,[])}function $(a){const t=new Set(T()),e=M.filter(n=>n.subjectId===a&&!t.has(n.id));return[...I().filter(n=>n.subjectId===a),...e]}function F(a){var i;const t=I(),e={id:`custom-${a.subjectId}-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,subjectId:a.subjectId,stem:a.stem.trim(),options:[a.options[0].trim(),a.options[1].trim(),a.options[2].trim(),a.options[3].trim()],answer:a.answer,explanation:((i=a.explanation)==null?void 0:i.trim())||void 0,isBuiltin:!1};return t.unshift(e),x(f.CUSTOM_QUESTIONS,t),e}function J(a,t){if(t){const e=new Set(T());e.add(a),x(f.DELETED_BUILTIN,Array.from(e))}else{const e=I().filter(i=>i.id!==a);x(f.CUSTOM_QUESTIONS,e)}q(a)}function K(){const a=T().length;return x(f.DELETED_BUILTIN,[]),{restoredBuiltins:a}}function v(){return B(f.WRONG_POOL,{})}function Z(a){const t=v(),e=t[a.id];t[a.id]={questionId:a.id,subjectId:a.subjectId,wrongCount:((e==null?void 0:e.wrongCount)??0)+1,lastWrongAt:Date.now()},x(f.WRONG_POOL,t)}function q(a){const t=v();return t[a]?(delete t[a],x(f.WRONG_POOL,t),!0):!1}function X(a){const t=v();let e=0;for(const i of Object.keys(t))t[i].subjectId===a&&(delete t[i],e++);return x(f.WRONG_POOL,t),e}function L(a){const t=v(),e=Object.values(t);if(!a)return e.length;const i=new Set($(a).map(n=>n.id));return e.filter(n=>n.subjectId===a&&i.has(n.questionId)).length}function Y(){const a=v(),t=new Set(T()),e=new Set([...M.filter(i=>!t.has(i.id)).map(i=>i.id),...I().map(i=>i.id)]);return Object.keys(a).filter(i=>e.has(i)).length}function tt(a){const t=[...a];for(let e=t.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1));[t[e],t[i]]=[t[i],t[e]]}return t}function _(a){const t=$(a),e=v(),i=[],n=[];for(const o of t)e[o.id]?i.push(o):n.push(o);i.sort((o,r)=>{const c=e[o.id],d=e[r.id];return d.wrongCount!==c.wrongCount?d.wrongCount-c.wrongCount:d.lastWrongAt-c.lastWrongAt});const s=new Set(i.map(o=>o.id));return{queue:[...i,...tt(n)],wrongIdSet:s}}function R(){return B(f.SETTINGS,{soundEnabled:!0})}function et(a){x(f.SETTINGS,{...R(),soundEnabled:a})}function Q(){return B(f.RECORDS,{})}function it(a){if(!a.victory)return;const t=Q(),e=t[a.subjectId]??{cleared:0,bestAccuracy:0,bestTimeSec:null},i=a.correctCount+a.wrongCount,n=i>0?Math.round(a.correctCount/i*100):0;t[a.subjectId]={cleared:e.cleared+1,bestAccuracy:Math.max(e.bestAccuracy,n),bestTimeSec:e.bestTimeSec===null?a.elapsedSec:Math.min(e.bestTimeSec,a.elapsedSec)},x(f.RECORDS,t)}class st{constructor(){g(this,"ctx",null);g(this,"enabled",R().soundEnabled)}isEnabled(){return this.enabled}toggle(){return this.enabled=!this.enabled,et(this.enabled),this.enabled&&this.playClick(),this.enabled}ensureContext(){if(!this.enabled)return null;try{if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}catch{return null}}playClick(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,i=t.createOscillator(),n=t.createGain();i.type="triangle",i.frequency.setValueAtTime(520,e),i.frequency.exponentialRampToValueAtTime(240,e+.045),n.gain.setValueAtTime(.08,e),n.gain.exponentialRampToValueAtTime(.001,e+.05),i.connect(n).connect(t.destination),i.start(e),i.stop(e+.055)}playShoot(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,i=Math.floor(t.sampleRate*.12),n=t.createBuffer(1,i,t.sampleRate),s=n.getChannelData(0);for(let h=0;h<i;h++)s[h]=(Math.random()*2-1)*Math.exp(-h/(i*.22));const o=t.createBufferSource();o.buffer=n;const r=t.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1400,e),r.frequency.exponentialRampToValueAtTime(280,e+.11);const c=t.createGain();c.gain.setValueAtTime(.24,e),c.gain.exponentialRampToValueAtTime(.001,e+.12),o.connect(r).connect(c).connect(t.destination),o.start(e);const d=t.createOscillator(),u=t.createGain();d.type="sawtooth",d.frequency.setValueAtTime(260,e),d.frequency.exponentialRampToValueAtTime(55,e+.11),u.gain.setValueAtTime(.18,e),u.gain.exponentialRampToValueAtTime(.001,e+.12),d.connect(u).connect(t.destination),d.start(e),d.stop(e+.125)}playCrit(){this.playShoot();const t=this.ensureContext();if(!t)return;const e=t.currentTime;[660,990,1320].forEach((n,s)=>{const o=t.createOscillator(),r=t.createGain();o.type="square",o.frequency.setValueAtTime(n,e+s*.035),r.gain.setValueAtTime(.09,e+s*.035),r.gain.exponentialRampToValueAtTime(.001,e+s*.035+.16),o.connect(r).connect(t.destination),o.start(e+s*.035),o.stop(e+s*.035+.17)})}playWrong(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,i=t.createOscillator(),n=t.createGain();i.type="sawtooth",i.frequency.setValueAtTime(175,e),i.frequency.linearRampToValueAtTime(92,e+.28),n.gain.setValueAtTime(.18,e),n.gain.exponentialRampToValueAtTime(.001,e+.3),i.connect(n).connect(t.destination),i.start(e),i.stop(e+.31);const s=t.createOscillator(),o=t.createGain();s.type="square",s.frequency.setValueAtTime(125,e+.05),s.frequency.linearRampToValueAtTime(68,e+.32),o.gain.setValueAtTime(.11,e+.05),o.gain.exponentialRampToValueAtTime(.001,e+.33),s.connect(o).connect(t.destination),s.start(e+.05),s.stop(e+.34)}playUpgrade(){const t=this.ensureContext();if(!t)return;const e=t.currentTime;[440,554.37,659.25,880].forEach((n,s)=>{const o=t.createOscillator(),r=t.createGain();o.type="triangle",o.frequency.setValueAtTime(n,e+s*.065),r.gain.setValueAtTime(.12,e+s*.065),r.gain.exponentialRampToValueAtTime(.001,e+s*.065+.22),o.connect(r).connect(t.destination),o.start(e+s*.065),o.stop(e+s*.065+.24)})}playVictory(){const t=this.ensureContext();if(!t)return;const e=t.currentTime;[392,523.25,659.25,783.99,1046.5].forEach((n,s)=>{const o=t.createOscillator(),r=t.createGain();o.type="triangle",o.frequency.setValueAtTime(n,e+s*.08),r.gain.setValueAtTime(.13,e+s*.08),r.gain.exponentialRampToValueAtTime(.001,e+s*.08+.36),o.connect(r).connect(t.destination),o.start(e+s*.08),o.stop(e+s*.08+.38)})}playDefeat(){const t=this.ensureContext();if(!t)return;const e=t.currentTime;[311.13,277.18,233.08,174.61].forEach((n,s)=>{const o=t.createOscillator(),r=t.createGain();o.type="sawtooth",o.frequency.setValueAtTime(n,e+s*.12),r.gain.setValueAtTime(.1,e+s*.12),r.gain.exponentialRampToValueAtTime(.001,e+s*.12+.32),o.connect(r).connect(t.destination),o.start(e+s*.12),o.stop(e+s*.12+.35)})}}const p=new st,j=[{id:"analog",subjectName:"模拟电子技术",shortName:"模电",bossName:"放大电路巨兽",bossTitle:"终局灾厄 · 非线性失真之王",difficulty:5,difficultyLabel:"★★★★★ 终局",maxHp:420,timePerQuestion:16,minionHp:45,bossHealOnWrong:25,accentColor:"#ff3b6b",secondaryColor:"#a83bff",isFinalBoss:!0,dialogue:{intro:"「静态工作点已彻底偏移！准备在饱和与截止失真中化为灰烬吧！」",hit:["「哼，这点小信号模型也想撼动我的增益？」","「负反馈回路启动……疼，算你有点门道！」","「电路板冒烟了？不可能，我的压摆率没有极限！」"],crit:["「警告！共模抑制比崩溃！这一枪直接打穿了我的放大区！」","「虚短被强行击碎！该死，我的静态电流在狂泄！」"],wrong:["「哈哈！交越失真吞噬了你的答案！杂散电容小怪，给我上！」","「算错了增益还敢开枪？看我回血再召一只噪声丧尸！」"],defeat:"「不可能……我的电源轨……归零了……你竟然真的熬过了模电终局……」",victory:"「你的防线已彻底进入截止区。回去重修三极管特性曲线吧！」"}},{id:"complex",subjectName:"复变函数",shortName:"复变",bossName:"留数幽灵",bossTitle:"奇点游荡者 · 围道收割者",difficulty:4,difficultyLabel:"★★★★☆ 高危",maxHp:300,timePerQuestion:16,minionHp:38,bossHealOnWrong:20,accentColor:"#2ee6d6",secondaryColor:"#1b8fff",dialogue:{intro:"「踏入我的复平面围道，所有不解析的灵魂都将被留数定理吞没……」",hit:["「唔……你竟然精准绕过了我的本性奇点！」","「洛朗级数在崩裂……你的收敛半径怎么这么广？」"],crit:["「柯西积分直击核心！我的虚部正在剧烈蒸发！」","「连极点阶数都被你看穿了吗？！」"],wrong:["「积分路径走偏了！从奇点裂缝里爬出来吧，残渣们！」","「柯西-黎曼方程都不满足，还想活着走出复平面？」"],defeat:"「围道闭合……积分归零……我在实轴上消散了……」",victory:"「迷失在无穷远奇点吧，你的考卷已经发散了！」"}},{id:"em",subjectName:"工程电磁场",shortName:"电磁场",bossName:"麦克斯韦暴君",bossTitle:"高压磁暴主宰 · 涡旋雷霆",difficulty:4,difficultyLabel:"★★★★☆ 高危",maxHp:320,timePerQuestion:16,minionHp:40,bossHealOnWrong:22,accentColor:"#4da6ff",secondaryColor:"#00e5ff",dialogue:{intro:"「旋度与散度皆归我掌控！在高频趋肤风暴中颤抖吧，凡人！」",hit:["「电磁屏蔽层被击穿了？好精准的边界条件！」","「坡印廷能流在倒灌……你竟敢逆转我的场强？」"],crit:["「暴击贯穿磁力线！我的位移电流彻底失控了！」","「静电平衡被打破，高能脉冲烧穿了核心线圈！」"],wrong:["「方向搞反了！右手螺旋法则都不会，吃我一记感应涡流小怪！」","「反射系数拉满！你的错误化作了我的充能电流！」"],defeat:"「场强衰减至零……电磁波停止了振荡……你守住了防线。」",victory:"「在高压电弧下化为焦土吧，回去背熟麦克斯韦方程组！」"}},{id:"linear",subjectName:"线性代数",shortName:"线代",bossName:"矩阵军团长",bossTitle:"秩零统帅 · 特征值铁骑",difficulty:3,difficultyLabel:"★★★☆☆ 中等",maxHp:280,timePerQuestion:15,minionHp:35,bossHealOnWrong:18,accentColor:"#ff8c32",secondaryColor:"#ff4d4d",dialogue:{intro:"「全军列阵！行列式为零者当场降秩，无关向量立刻出列！」",hit:["「可恶，我的主对角线被高斯消元撕开了缺口！」","「正交化打击？我的方阵阵型正在松动！」"],crit:["「特征值暴跌！你竟然一枪打出了我的逆矩阵！」","「暴击降维！军团的秩被你硬生生削掉了一阶！」"],wrong:["「矩阵乘法都敢随便交换顺序？奇异小兵，全军压上！」","「方程组无解！你的失误为我补齐了增广军团！」"],defeat:"「军团化为零矩阵……你确实掌握了线性空间的法则……」",victory:"「你的防线已线性相关、彻底坍塌！重做一遍初等行变换吧！」"}},{id:"ai",subjectName:"人工智能导论",shortName:"AI导论",bossName:"过拟合魔像",bossTitle:"梯度风暴体 · 幻觉核心",difficulty:3,difficultyLabel:"★★★☆☆ 中等",maxHp:280,timePerQuestion:15,minionHp:35,bossHealOnWrong:18,accentColor:"#e855ff",secondaryColor:"#5b7cff",dialogue:{intro:"「训练集 100% 又如何？在我的废土测试集里，你的泛化能力必将崩溃！」",hit:["「Dropout 命中！我的隐藏层节点正在大片失活！」","「损失函数飙升……你的正则化火力太猛了！」"],crit:["「精准反向传播！梯度爆炸直接掀翻了我的权重矩阵！」","「注意力头全被锁定！这发暴击让我彻底欠拟合了！」"],wrong:["「哈哈，陷入局部极小值了吧！噪声样本小怪，去污染他的防线！」","「学习率炸了！你的错误让我的置信度再次飙升！」"],defeat:"「测试集准确率归零……模型早停……你通过了图灵防线测试。」",victory:"「你的防线已经严重过拟合，回家重新调参吧！」"}},{id:"english",subjectName:"大学英语",shortName:"大英",bossName:"长难句噬魂者",bossTitle:"嵌套从句魔 · 词汇迷雾",difficulty:2,difficultyLabel:"★★☆☆☆ 适中",maxHp:240,timePerQuestion:14,minionHp:32,bossHealOnWrong:16,accentColor:"#72e05a",secondaryColor:"#26c485",dialogue:{intro:"「从句套从句，倒装叠虚拟！在我的生词毒雾里，你根本读不到句号！」",hit:["「嘶……你竟然一眼拆穿了主谓宾主干！」","「语法盾牌出现裂痕，好流利的反击！」"],crit:["「完美命中固定搭配！我的长难句骨架散架了！」","「暴击破防！你的词汇量怎么比我的毒雾还深？」"],wrong:["「时态和虚拟语气都分不清？熟词僻义小怪，去咬碎他的防线！」","「掉进干扰项陷阱了吧！看我吞噬错误恢复活力！」"],defeat:"「句号落下……迷雾散尽……你的语感击穿了长夜。」",victory:"「阅读超时！回去把高频词汇和虚拟语气再背三遍吧！」"}},{id:"history",subjectName:"中国近代史纲要",shortName:"近代史",bossName:"尘封编年傀儡",bossTitle:"时间沙暴守卫 · 断代残影",difficulty:2,difficultyLabel:"★★☆☆☆ 适中",maxHp:240,timePerQuestion:14,minionHp:32,bossHealOnWrong:16,accentColor:"#e8b84b",secondaryColor:"#d96b27",dialogue:{intro:"「百年风云皆化作时间沙暴！记不清历史坐标者，将被尘埃掩埋！」",hit:["「年代与史实丝毫不差……我的铁甲正在剥落！」","「这记精准史证震碎了我的沙漏核心！」"],crit:["「历史脉络贯通！暴击直穿百年尘封！」","「连关键转折点都牢记于心？不可思议！」"],wrong:["「年份张冠李戴！尘暴残影，给我冲垮他的防线！」","「混淆了历史坐标！时间的迷雾正在修复我的躯壳！」"],defeat:"「沙漏静止，铭记历史者终将赢得未来……」",victory:"「历史时间轴已错乱，翻开课本重新梳理百年脉络吧！」"}}],A=j.reduce((a,t)=>(a[t.id]=t,a),{}),nt={analog:["噪声丧尸","温漂爬虫","杂散电容怪"],complex:["孤立奇点怪","发散级数灵","支割幽魂"],em:["涡流电尸","趋肤火花怪","杂散磁场怪"],linear:["奇异小兵","零行向量怪","非满秩傀儡"],ai:["噪声样本怪","梯度消失灵","幻觉残影"],english:["生词毒尸","倒装爬虫","长难句藤怪"],history:["尘暴残影","断代沙傀","迷雾旧影"]},ot=[{id:"hint_cards",name:"战术提示卡 ×2",icon:"🎯",tag:"排错",desc:"获得 2 张提示卡，答题时可立即划掉一个错误选项。"},{id:"double_damage",name:"双倍穿甲弹匣",icon:"⚡",tag:"爆发",desc:"接下来 3 次答对造成 200% 双倍伤害，快速融化 Boss。"},{id:"revive_armor",name:"废土复活甲",icon:"🛡️",tag:"保命",desc:"获得 1 层复活甲，受到致命伤时免死并立刻恢复 2 点生命。"},{id:"extra_time",name:"神经加速芯片",icon:"⏱️",tag:"续航",desc:"本局后续每道题的作答时间永久增加 +4 秒。"},{id:"heal_hp",name:"战地急救包",icon:"💉",tag:"回复",desc:"立即恢复 2 点生命值；若已满血，则最大生命 +1 并回满。"},{id:"armor_pierce",name:"高能钨芯弹头",icon:"🔥",tag:"强化",desc:"基础射击伤害永久 +15，连击暴击收益同步提升。"}],k="示例题，可自行修改，不代表考试范围";function N(a,t,e){switch(a){case"analog":return`
        <svg viewBox="0 0 180 150" class="boss-svg" aria-hidden="true">
          <defs>
            <radialGradient id="g-analog" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stop-color="${t}" stop-opacity="0.45"/>
              <stop offset="100%" stop-color="${e}" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="90" cy="76" r="66" fill="url(#g-analog)"/>
          <!-- 背后电子管与散热鳍 -->
          <rect x="30" y="24" width="14" height="36" rx="6" fill="#23162b" stroke="${e}" stroke-width="2"/>
          <rect x="136" y="24" width="14" height="36" rx="6" fill="#23162b" stroke="${e}" stroke-width="2"/>
          <circle cx="37" cy="36" r="4" fill="${t}"/>
          <circle cx="143" cy="36" r="4" fill="${t}"/>
          <!-- 巨型运放三角形主躯干 -->
          <polygon points="34,34 148,78 34,122" fill="#18121f" stroke="${t}" stroke-width="3.5"/>
          <polygon points="44,47 128,78 44,109" fill="#26172f" stroke="${e}" stroke-width="1.5" opacity="0.8"/>
          <!-- 正负输入端尖刺 -->
          <line x1="10" y1="56" x2="34" y2="56" stroke="${t}" stroke-width="4"/>
          <line x1="10" y1="100" x2="34" y2="100" stroke="${e}" stroke-width="4"/>
          <line x1="148" y1="78" x2="172" y2="78" stroke="${t}" stroke-width="4"/>
          <!-- 巨兽机械眼与裂口 -->
          <text x="50" y="64" fill="${t}" font-size="16" font-weight="900">+</text>
          <text x="51" y="102" fill="${e}" font-size="18" font-weight="900">−</text>
          <circle cx="92" cy="78" r="14" fill="#0d0812" stroke="${t}" stroke-width="3"/>
          <circle cx="92" cy="78" r="6" fill="${t}"/>
          <!-- 锯齿电压波形 -->
          <polyline points="24,132 46,132 54,118 64,142 74,124 84,132 156,132" fill="none" stroke="${t}" stroke-width="2" opacity="0.8"/>
        </svg>`;case"complex":return`
        <svg viewBox="0 0 180 150" class="boss-svg" aria-hidden="true">
          <defs>
            <radialGradient id="g-complex" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stop-color="${t}" stop-opacity="0.4"/>
              <stop offset="100%" stop-color="${e}" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="90" cy="75" r="65" fill="url(#g-complex)"/>
          <!-- 围道积分环 -->
          <ellipse cx="90" cy="78" rx="64" ry="24" fill="none" stroke="${t}" stroke-width="2.5" stroke-dasharray="8 5"/>
          <polygon points="150,74 158,82 146,84" fill="${t}"/>
          <!-- 幽灵斗篷躯体 -->
          <path d="M52,70 C52,32 128,32 128,70 L132,126 L114,114 L98,130 L82,114 L66,130 L48,118 Z" fill="#101f29" stroke="${t}" stroke-width="3"/>
          <!-- 极点双眼 (×) -->
          <g stroke="${t}" stroke-width="3.5" stroke-linecap="round">
            <line x1="68" y1="62" x2="80" y2="74"/><line x1="80" y1="62" x2="68" y2="74"/>
            <line x1="100" y1="62" x2="112" y2="74"/><line x1="112" y1="62" x2="100" y2="74"/>
          </g>
          <text x="84" y="102" fill="${e}" font-size="18" font-weight="900">∮</text>
        </svg>`;case"linear":return`
        <svg viewBox="0 0 180 150" class="boss-svg" aria-hidden="true">
          <defs>
            <radialGradient id="g-linear" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stop-color="${t}" stop-opacity="0.38"/>
              <stop offset="100%" stop-color="${e}" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="90" cy="75" r="64" fill="url(#g-linear)"/>
          <!-- 左右矩阵铁甲括号 -->
          <path d="M46,24 L30,24 L30,126 L46,126" fill="none" stroke="${t}" stroke-width="5"/>
          <path d="M134,24 L150,24 L150,126 L134,126" fill="none" stroke="${t}" stroke-width="5"/>
          <!-- 军团长装甲核心 -->
          <rect x="48" y="34" width="84" height="82" rx="10" fill="#1b1512" stroke="${e}" stroke-width="2.5"/>
          <!-- 3x3 战术网格 -->
          <g fill="${t}" opacity="0.9" font-size="13" font-weight="800" font-family="monospace">
            <text x="58" y="58">1</text><text x="86" y="58">0</text><text x="114" y="58">λ</text>
            <text x="58" y="84">0</text><text x="86" y="84">1</text><text x="114" y="84">0</text>
            <text x="58" y="108">λ</text><text x="86" y="108">0</text><text x="114" y="108">1</text>
          </g>
          <!-- 红色护目镜 -->
          <rect x="54" y="62" width="72" height="14" rx="4" fill="${e}" opacity="0.85"/>
          <line x1="60" y1="69" x2="120" y2="69" stroke="#fff" stroke-width="2"/>
        </svg>`;case"em":return`
        <svg viewBox="0 0 180 150" class="boss-svg" aria-hidden="true">
          <defs>
            <radialGradient id="g-em" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stop-color="${t}" stop-opacity="0.42"/>
              <stop offset="100%" stop-color="${e}" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="90" cy="75" r="64" fill="url(#g-em)"/>
          <!-- 磁力线环 -->
          <circle cx="90" cy="75" r="52" fill="none" stroke="${e}" stroke-width="1.8" stroke-dasharray="6 4"/>
          <!-- 双特斯拉线圈 -->
          <rect x="26" y="42" width="16" height="64" rx="4" fill="#122133" stroke="${t}" stroke-width="2.5"/>
          <rect x="138" y="42" width="16" height="64" rx="4" fill="#122133" stroke="${t}" stroke-width="2.5"/>
          <circle cx="34" cy="36" r="9" fill="${e}"/>
          <circle cx="146" cy="36" r="9" fill="${e}"/>
          <!-- 暴君面甲 -->
          <polygon points="90,26 128,54 118,118 62,118 52,54" fill="#101c2c" stroke="${t}" stroke-width="3"/>
          <polygon points="70,66 86,72 70,78" fill="${e}"/>
          <polygon points="110,66 94,72 110,78" fill="${e}"/>
          <!-- 中央闪电 -->
          <polyline points="94,82 82,98 93,98 85,114" fill="none" stroke="${e}" stroke-width="3.5" stroke-linejoin="round"/>
        </svg>`;case"english":return`
        <svg viewBox="0 0 180 150" class="boss-svg" aria-hidden="true">
          <defs>
            <radialGradient id="g-eng" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stop-color="${t}" stop-opacity="0.38"/>
              <stop offset="100%" stop-color="${e}" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="90" cy="76" r="64" fill="url(#g-eng)"/>
          <!-- 展开的废土词典翅膀 -->
          <path d="M90,40 Q52,20 26,48 L36,112 Q64,96 90,114 Z" fill="#132217" stroke="${t}" stroke-width="3"/>
          <path d="M90,40 Q128,20 154,48 L144,112 Q116,96 90,114 Z" fill="#132217" stroke="${t}" stroke-width="3"/>
          <!-- 毒雾双眼与獠牙 -->
          <circle cx="64" cy="68" r="8" fill="${t}"/>
          <circle cx="116" cy="68" r="8" fill="${t}"/>
          <polygon points="62,92 70,104 78,92 86,104 94,92 102,104 110,92 118,104" fill="#0b140d" stroke="${e}" stroke-width="2"/>
          <text x="42" y="54" fill="${e}" font-size="11" font-weight="800">THAT</text>
          <text x="108" y="54" fill="${e}" font-size="11" font-weight="800">WHICH</text>
        </svg>`;case"history":return`
        <svg viewBox="0 0 180 150" class="boss-svg" aria-hidden="true">
          <defs>
            <radialGradient id="g-his" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stop-color="${t}" stop-opacity="0.38"/>
              <stop offset="100%" stop-color="${e}" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="90" cy="75" r="64" fill="url(#g-his)"/>
          <!-- 锈蚀时钟外环 -->
          <circle cx="90" cy="75" r="52" fill="#1d1810" stroke="${t}" stroke-width="4" stroke-dasharray="14 6"/>
          <!-- 沙漏核心 -->
          <polygon points="60,36 120,36 90,75" fill="#2b2113" stroke="${t}" stroke-width="2.5"/>
          <polygon points="60,114 120,114 90,75" fill="#2b2113" stroke="${e}" stroke-width="2.5"/>
          <polygon points="74,44 106,44 90,64" fill="${t}" opacity="0.75"/>
          <polygon points="74,108 106,108 90,92" fill="${e}" opacity="0.85"/>
          <!-- 傀儡双目 -->
          <rect x="64" y="68" width="14" height="6" rx="2" fill="${t}"/>
          <rect x="102" y="68" width="14" height="6" rx="2" fill="${t}"/>
        </svg>`;case"ai":return`
        <svg viewBox="0 0 180 150" class="boss-svg" aria-hidden="true">
          <defs>
            <radialGradient id="g-ai" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stop-color="${t}" stop-opacity="0.4"/>
              <stop offset="100%" stop-color="${e}" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="90" cy="75" r="64" fill="url(#g-ai)"/>
          <!-- 神经网络连线 -->
          <g stroke="${e}" stroke-width="1.8" opacity="0.8">
            <line x1="36" y1="44" x2="90" y2="75"/>
            <line x1="36" y1="106" x2="90" y2="75"/>
            <line x1="144" y1="44" x2="90" y2="75"/>
            <line x1="144" y1="106" x2="90" y2="75"/>
            <line x1="90" y1="22" x2="90" y2="75"/>
          </g>
          <circle cx="36" cy="44" r="7" fill="${t}"/>
          <circle cx="36" cy="106" r="7" fill="${e}"/>
          <circle cx="144" cy="44" r="7" fill="${t}"/>
          <circle cx="144" cy="106" r="7" fill="${e}"/>
          <circle cx="90" cy="22" r="7" fill="${t}"/>
          <!-- 魔像六边形核心 -->
          <polygon points="90,38 124,58 124,96 90,116 56,96 56,58" fill="#1a1126" stroke="${t}" stroke-width="3"/>
          <circle cx="90" cy="76" r="16" fill="#0d0714" stroke="${e}" stroke-width="3"/>
          <circle cx="90" cy="76" r="7" fill="${t}"/>
        </svg>`}}function at(a){return`
    <svg viewBox="0 0 48 48" class="minion-svg" aria-hidden="true">
      <circle cx="24" cy="22" r="14" fill="#1a221c" stroke="${a}" stroke-width="2.2"/>
      <circle cx="19" cy="20" r="3" fill="${a}"/>
      <circle cx="29" cy="20" r="3" fill="${a}"/>
      <path d="M17,29 L21,26 L24,29 L27,26 L31,29" fill="none" stroke="#ff5c6c" stroke-width="2" stroke-linecap="round"/>
      <path d="M12,42 C12,34 36,34 36,42" fill="#141b17" stroke="${a}" stroke-width="2"/>
    </svg>`}const w=["A","B","C","D"],C=4,z=3;class rt{constructor(t){g(this,"root");g(this,"screen","menu");g(this,"battle",null);g(this,"lastResult",null);g(this,"bankSubject","analog");g(this,"timerHandle",null);g(this,"nextQuestionTimeout",null);g(this,"toastTimeout",null);g(this,"hideOrientationTip",!1);g(this,"handleKeyDown",t=>{if(this.screen!=="battle"||!this.battle||this.battle.locked||this.battle.showingUpgrade)return;const e=t.key.toUpperCase(),i={1:0,2:1,3:2,4:3,A:0,B:1,C:2,D:3};if(e in i){const n=i[e];this.battle.eliminatedOptions.has(n)||this.submitAnswer(n)}});this.root=t,window.addEventListener("keydown",this.handleKeyDown),this.render()}escapeHtml(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}showToast(t){this.toastTimeout!==null&&window.clearTimeout(this.toastTimeout);const e=document.querySelector(".toast");e&&e.remove();const i=document.createElement("div");i.className="toast",i.textContent=t,document.body.appendChild(i),this.toastTimeout=window.setTimeout(()=>{i.remove()},2400)}clearBattleTimers(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),this.nextQuestionTimeout!==null&&(window.clearTimeout(this.nextQuestionTimeout),this.nextQuestionTimeout=null)}formatTime(t){const e=Math.floor(t/60),i=t%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}pickRandom(t){return t[Math.floor(Math.random()*t.length)]}startBattle(t){const e=A[t],{queue:i,wrongIdSet:n}=_(t);if(i.length===0){this.showToast("该科目题库为空，请先在题库管理中恢复示例题或添加题目！");return}p.playClick(),this.clearBattleTimers();const s=i[0],o=e.timePerQuestion;this.battle={boss:e,bossHp:e.maxHp,playerHp:5,playerMaxHp:5,reviveArmor:0,hintCards:1,doubleDamageCharges:0,bonusTimeSec:0,baseDamage:38,combo:0,maxCombo:0,correctCount:0,wrongCount:0,waveProgress:0,waveNumber:1,minions:[],minionsKilled:0,queue:i,queueIndex:0,wrongIdSet:n,currentQuestion:s,eliminatedOptions:new Set,dialogue:e.dialogue.intro,timeLimit:o,timeLeft:o,startedAt:Date.now(),locked:!1,showingUpgrade:!1,upgradeChoices:[],wrongLogs:[],feedback:{type:"idle",text:"快速作答即可开火！连对触发暴击，答错 Boss 会回血并召唤小怪。"},selectedOption:null},this.screen="battle",this.render(),this.startQuestionTimer()}startQuestionTimer(){if(this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),!this.battle)return;const t=100;this.timerHandle=window.setInterval(()=>{!this.battle||this.battle.locked||this.battle.showingUpgrade||(this.battle.timeLeft=Math.max(0,+(this.battle.timeLeft-t/1e3).toFixed(2)),this.updateTimerDom(),this.battle.timeLeft<=0&&this.submitAnswer(null))},t)}updateTimerDom(){if(!this.battle)return;const t=document.getElementById("timer-fill"),e=document.getElementById("timer-num"),i=Math.max(0,this.battle.timeLeft/this.battle.timeLimit*100),n=this.battle.timeLeft<=4;t&&(t.style.width=`${i}%`,t.classList.toggle("danger",n)),e&&(e.textContent=`${Math.ceil(this.battle.timeLeft)}s`,e.classList.toggle("danger",n))}spawnFloatText(t,e){const i=document.getElementById("fx-layer");if(!i)return;const n=document.createElement("div");n.className=`float-text ${e}`,n.textContent=t;const s=Math.round((Math.random()-.5)*70);n.style.left=`calc(50% + ${s}px)`,i.appendChild(n),window.setTimeout(()=>n.remove(),980)}triggerArenaEffect(t){if(t==="hurt"){const i=document.getElementById("arena-panel");i&&(i.classList.remove("player-hurt"),i.offsetWidth,i.classList.add("player-hurt"));return}const e=document.getElementById("boss-avatar");e&&(e.classList.remove("hit","crit","summon"),e.offsetWidth,e.classList.add(t))}useHintCard(){if(!this.battle||this.battle.locked||this.battle.showingUpgrade||this.battle.hintCards<=0)return;const t=this.battle.currentQuestion,e=[0,1,2,3].filter(n=>n!==t.answer&&!this.battle.eliminatedOptions.has(n));if(e.length===0){this.showToast("已没有可划掉的错误选项");return}const i=this.pickRandom(e);this.battle.eliminatedOptions.add(i),this.battle.hintCards-=1,p.playClick(),this.render()}submitAnswer(t){const e=this.battle;if(!e||e.locked||e.showingUpgrade)return;e.locked=!0,e.selectedOption=t;const i=e.currentQuestion;if(t===i.answer){e.correctCount+=1,e.combo+=1,e.maxCombo=Math.max(e.maxCombo,e.combo),e.waveProgress+=1;const s=q(i.id);s&&e.wrongIdSet.delete(i.id);const o=1+Math.min(e.combo-1,5)*.2,r=e.combo>=3;let c=Math.round(e.baseDamage*o),d=!1;e.doubleDamageCharges>0&&(c*=2,e.doubleDamageCharges-=1,d=!0);let u=c,h="";if(e.minions.length>0){const l=e.minions[0];u>=l.hp?(u-=l.hp,e.minions.shift(),e.minionsKilled+=1,h=`击杀【${l.name}】`,u>0&&(e.bossHp=Math.max(0,e.bossHp-u),h+=`并贯穿 Boss -${u}！`)):(l.hp-=u,h=`重创【${l.name}】-${u}！`,u=0)}else e.bossHp=Math.max(0,e.bossHp-u);e.dialogue=this.pickRandom(r?e.boss.dialogue.crit:e.boss.dialogue.hit);const m=[r?`连击暴击×${o.toFixed(1)}`:"",d?"双倍弹药":"",s?"错题已攻克":""].filter(Boolean).join(" · ");if(e.feedback={type:"ok",text:`命中开火！造成 ${c} 伤害${h?`（${h}）`:""}${m?` [${m}]`:""}`},r||d?p.playCrit():p.playShoot(),this.render(),this.triggerArenaEffect(r||d?"crit":"hit"),this.spawnFloatText(r||d?`暴击 -${c}!`:`-${c}`,r||d?"crit":"dmg"),e.bossHp<=0){this.nextQuestionTimeout=window.setTimeout(()=>{this.finishBattle(!0)},720);return}if(e.waveProgress>=C){e.waveProgress=0,e.waveNumber+=1,this.nextQuestionTimeout=window.setTimeout(()=>{this.openUpgradeModal()},680);return}this.nextQuestionTimeout=window.setTimeout(()=>{this.advanceQuestion()},720)}else{e.wrongCount+=1,e.combo=0,Z(i),e.wrongIdSet.add(i.id),e.wrongLogs.push({question:i,userAnswerIndex:t,reason:t===null?"timeout":"wrong"});const s=e.boss.bossHealOnWrong;e.bossHp=Math.min(e.boss.maxHp,e.bossHp+s);let o="";if(e.minions.length<z){const u=this.pickRandom(nt[e.boss.id]);e.minions.push({id:`m-${Date.now()}-${Math.random().toString(36).slice(2,5)}`,name:u,hp:e.boss.minionHp,maxHp:e.boss.minionHp,spawning:!0}),o=`，并召唤【${u}】！`}else o="（场上小怪已满）！";e.playerHp-=1;let r="";e.playerHp<=0&&e.reviveArmor>0&&(e.reviveArmor-=1,e.playerHp=Math.min(e.playerMaxHp,2),r=" 🛡️ 复活甲生效，恢复 2 点生命！"),e.dialogue=this.pickRandom(e.boss.dialogue.wrong);const c=`${w[i.answer]}. ${i.options[i.answer]}`,d=t===null?"超时未开枪！":"弹道偏离（答错）！";if(e.feedback={type:"bad",text:`${d}正确答案：${c}。Boss 回血 +${s}${o}${r}`},p.playWrong(),this.render(),this.triggerArenaEffect("summon"),this.triggerArenaEffect("hurt"),this.spawnFloatText(`Boss +${s} HP`,"heal"),window.setTimeout(()=>{this.spawnFloatText(t===null?"超时 -1 ♥":"召唤小怪!","warn")},150),e.playerHp<=0){this.nextQuestionTimeout=window.setTimeout(()=>{this.finishBattle(!1)},900);return}this.nextQuestionTimeout=window.setTimeout(()=>{this.advanceQuestion()},1150)}}openUpgradeModal(){const t=this.battle;if(!t)return;const e=[...ot],i=[];for(;i.length<3&&e.length>0;){const n=Math.floor(Math.random()*e.length);i.push(e.splice(n,1)[0])}t.showingUpgrade=!0,t.upgradeChoices=i,p.playUpgrade(),this.render()}applyUpgrade(t){const e=this.battle;if(e){switch(p.playClick(),t){case"hint_cards":e.hintCards+=2,this.showToast("获得战术提示卡 ×2");break;case"double_damage":e.doubleDamageCharges+=3,this.showToast("双倍穿甲弹匣装填（3 次）");break;case"revive_armor":e.reviveArmor+=1,this.showToast("装备废土复活甲 ×1");break;case"extra_time":e.bonusTimeSec+=4,this.showToast("后续每题作答时间 +4 秒");break;case"heal_hp":e.playerHp>=e.playerMaxHp?(e.playerMaxHp+=1,e.playerHp=e.playerMaxHp,this.showToast("生命上限 +1 并已回满")):(e.playerHp=Math.min(e.playerMaxHp,e.playerHp+2),this.showToast("已恢复 2 点生命"));break;case"armor_pierce":e.baseDamage+=15,this.showToast("基础伤害永久 +15");break}e.showingUpgrade=!1,e.upgradeChoices=[],this.advanceQuestion()}}advanceQuestion(){const t=this.battle;if(t){if(t.queueIndex+=1,t.queueIndex>=t.queue.length){const e=_(t.boss.id);t.queue=e.queue,t.wrongIdSet=e.wrongIdSet,t.queueIndex=0}t.currentQuestion=t.queue[t.queueIndex],t.eliminatedOptions=new Set,t.selectedOption=null,t.locked=!1,t.timeLimit=t.boss.timePerQuestion+t.bonusTimeSec,t.timeLeft=t.timeLimit,t.feedback={type:"idle",text:t.minions.length>0?`当前场上存在 ${t.minions.length} 只小怪，答对将优先清除小怪并贯穿 Boss！`:"锁定 Boss 弱点，限时内选出正确答案开火！"},this.render()}}finishBattle(t){const e=this.battle;if(!e)return;this.clearBattleTimers();const i=Math.max(1,Math.round((Date.now()-e.startedAt)/1e3)),n={victory:t,subjectId:e.boss.id,elapsedSec:i,correctCount:e.correctCount,wrongCount:e.wrongCount,maxCombo:e.maxCombo,minionsKilled:e.minionsKilled,wrongLogs:e.wrongLogs};it(n),this.lastResult=n,this.battle=null,this.screen="result",t?p.playVictory():p.playDefeat(),this.render()}render(){let t="";this.screen==="menu"?t=this.renderMenu():this.screen==="battle"?t=this.renderBattle():this.screen==="result"?t=this.renderResult():t=this.renderBank();const e=`
      <div class="orientation-tip ${this.hideOrientationTip?"":"visible"}" id="orientation-tip">
        <span>📱 建议横屏游玩，战场与选项视野更佳（竖屏同样完整可玩）</span>
        <button type="button" id="btn-dismiss-tip">知道了</button>
      </div>
    `;this.root.innerHTML=`${e}${t}`,this.bindEvents()}renderMenu(){const t=Y(),e=Q(),i=p.isEnabled(),n=j.map(s=>{const o=$(s.id).length,r=L(s.id),c=e[s.id];return`
        <article class="boss-card ${s.isFinalBoss?"final-boss":""}" style="--card-accent:${s.accentColor}">
          <div class="boss-card-head">
            <div class="boss-thumb">${N(s.id,s.accentColor,s.secondaryColor)}</div>
            <div class="boss-meta">
              <div class="boss-subject">${this.escapeHtml(s.subjectName)}</div>
              <div class="boss-name">${this.escapeHtml(s.bossName)}</div>
              <div class="boss-title">${this.escapeHtml(s.bossTitle)}</div>
            </div>
          </div>
          <div class="boss-stats-row">
            <span class="tag ${s.isFinalBoss?"final":""}">${s.difficultyLabel}</span>
            <span class="tag">HP ${s.maxHp}</span>
            <span class="tag">限时 ${s.timePerQuestion}s</span>
            <span class="tag">题库 ${o} 题</span>
            ${r>0?`<span class="tag wrong">错题池 ${r}</span>`:""}
            ${c?`<span class="tag cleared">已通关 ${c.cleared}次 · 最高${c.bestAccuracy}%</span>`:""}
          </div>
          <p class="boss-quote">${this.escapeHtml(s.dialogue.intro)}</p>
          <div class="boss-card-foot">
            <button type="button" class="btn btn-primary" data-start-subject="${s.id}">
              🔫 迎战 Boss
            </button>
            <button type="button" class="btn" data-open-bank="${s.id}" title="管理本科题库">
              📝 题库
            </button>
          </div>
        </article>
      `}).join("");return`
      <main class="shell">
        <header class="topbar">
          <div class="brand">
            <div class="brand-badge">☣️</div>
            <div>
              <h1>期末丧尸防线</h1>
              <div class="brand-sub">夜晚废土考场求生 · 限时答题开火击退七科 Boss</div>
            </div>
          </div>
          <div class="topbar-actions">
            <span class="pill ${t>0?"warn":"good"}" id="menu-wrong-count">
              🎯 错题池：${t} 题
            </span>
            <button type="button" class="btn btn-sm" id="btn-goto-bank">📚 题库管理</button>
            <button type="button" class="btn btn-sm" id="btn-toggle-sound">
              ${i?"🔊 音效开":"🔇 音效关"}
            </button>
          </div>
        </header>

        <section class="menu-intro">
          <div>
            <strong>防线法则：</strong>限时答对即开枪（3连击触发暴击），答错/超时扣血且 Boss 回血招小怪；每答对 ${C} 题触发<strong>升级三选一</strong>；错题将自动在下一局优先出题！
          </div>
          <span class="tag">${k}</span>
        </section>

        <section class="boss-grid" aria-label="七科 Boss 列表">
          ${n}
        </section>
      </main>
    `}renderBattle(){const t=this.battle;if(!t)return"";const e=t.boss,i=Math.max(0,Math.min(100,t.bossHp/e.maxHp*100)),n=Math.max(0,Math.min(100,t.timeLeft/t.timeLimit*100)),s=t.timeLeft<=4,o=t.wrongIdSet.has(t.currentQuestion.id),r=p.isEnabled(),c=Array.from({length:t.playerMaxHp},(m,l)=>l<t.playerHp?"❤️":"🖤").join(""),d=t.minions.length===0?'<div class="minion-empty">防线前哨清空 — 下一发答对将直击 Boss 本体！</div>':t.minions.map((m,l)=>{const b=Math.max(0,Math.round(m.hp/m.maxHp*100));return`
                <div class="minion-card ${l===0?"target":""}">
                  ${at(e.accentColor)}
                  <div class="minion-info">
                    <div class="minion-name">${l===0?"🎯 ":""}${this.escapeHtml(m.name)} (${m.hp}/${m.maxHp})</div>
                    <div class="minion-hp-bar"><div class="minion-hp-fill" style="width:${b}%"></div></div>
                  </div>
                </div>
              `}).join(""),u=t.currentQuestion.options.map((m,l)=>{const b=t.eliminatedOptions.has(l);let y="";return t.locked&&(l===t.currentQuestion.answer?y="correct":l===t.selectedOption&&(y="wrong")),`
          <button
            type="button"
            class="option-btn ${b?"eliminated":""} ${y}"
            data-option-idx="${l}"
            ${t.locked||b?"disabled":""}
          >
            <span class="option-key">${w[l]}</span>
            <span>${this.escapeHtml(m)}</span>
          </button>
        `}).join(""),h=t.showingUpgrade?`
        <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="防线补给升级三选一">
          <div class="modal-card">
            <h2 class="modal-title">⚡ 第 ${t.waveNumber-1} 波守卫成功 · 选择一项战术补给</h2>
            <div style="font-size:13px;color:var(--text-dim);">计时已暂停，选择强化后继续迎战【${this.escapeHtml(e.bossName)}】</div>
            <div class="upgrade-grid">
              ${t.upgradeChoices.map(m=>`
                  <button type="button" class="upgrade-card" data-upgrade-id="${m.id}">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span class="upgrade-icon">${m.icon}</span>
                      <span class="tag">${m.tag}</span>
                    </div>
                    <div class="upgrade-name">${this.escapeHtml(m.name)}</div>
                    <div class="upgrade-desc">${this.escapeHtml(m.desc)}</div>
                  </button>
                `).join("")}
            </div>
          </div>
        </div>
      `:"";return`
      <main class="battle-shell" style="--boss-accent:${e.accentColor};--boss-secondary:${e.secondaryColor}">
        <header class="battle-hud">
          <div class="hud-group">
            <button type="button" class="btn btn-sm" id="btn-retreat">⬅ 撤退</button>
            <span class="hp-hearts" title="玩家生命值">${c}</span>
            ${t.reviveArmor>0?`<span class="buff-chip shield">🛡️ 复活甲×${t.reviveArmor}</span>`:""}
            ${t.combo>=2?`<span class="buff-chip combo">🔥 ${t.combo}连击${t.combo>=3?" 暴击!":""}</span>`:""}
            ${t.doubleDamageCharges>0?`<span class="buff-chip double">⚡ 双倍×${t.doubleDamageCharges}</span>`:""}
            <span class="buff-chip">⚔️ 伤害 ${t.baseDamage}</span>
          </div>
          <div class="hud-group">
            <span class="buff-chip">✅ ${t.correctCount} / ❌ ${t.wrongCount}</span>
            <button type="button" class="btn btn-sm" id="btn-toggle-sound">
              ${r?"🔊":"🔇"}
            </button>
          </div>
        </header>

        <section class="battle-grid">
          <div class="arena-panel" id="arena-panel">
            <div class="fx-layer" id="fx-layer"></div>
            <div>
              <div class="boss-header">
                <div>
                  <span style="font-size:12px;color:${e.accentColor};font-weight:700;">${this.escapeHtml(e.subjectName)}</span>
                  <div style="font-size:18px;font-weight:900;">${this.escapeHtml(e.bossName)}</div>
                </div>
                <div class="boss-hp-label">HP ${t.bossHp} / ${e.maxHp}</div>
              </div>
              <div class="hp-bar-track" style="margin-top:6px;">
                <div class="hp-bar-fill" style="width:${i}%"></div>
              </div>
              <div class="wave-progress" style="margin-top:5px;">
                <span>第 ${t.waveNumber} 波防线</span>
                <span>升级补给进度：${t.waveProgress} / ${C}</span>
              </div>
            </div>

            <div class="boss-stage">
              <div class="boss-avatar-wrap" id="boss-avatar">
                ${N(e.id,e.accentColor,e.secondaryColor)}
              </div>
              <div class="boss-dialogue">${this.escapeHtml(t.dialogue)}</div>
            </div>

            <div class="minions-area">
              <div class="minions-label">
                <span>场边丧尸小怪 (${t.minions.length}/${z})</span>
                <span>答对优先清怪</span>
              </div>
              <div class="minions-row">${d}</div>
            </div>
          </div>

          <div class="question-panel">
            <div class="q-meta-row">
              <div class="q-badges">
                ${o?'<span class="tag wrong">🎯 错题池优先</span>':""}
                ${t.currentQuestion.isBuiltin?`<span class="tag">${k}</span>`:'<span class="tag cleared">自定义题</span>'}
              </div>
              <button
                type="button"
                class="btn btn-sm"
                id="btn-use-hint"
                ${t.hintCards<=0||t.locked?"disabled":""}
              >
                🎯 提示卡 ×${t.hintCards}
              </button>
            </div>

            <div class="timer-row">
              <div class="timer-track">
                <div class="timer-fill ${s?"danger":""}" id="timer-fill" style="width:${n}%"></div>
              </div>
              <div class="timer-num ${s?"danger":""}" id="timer-num">${Math.ceil(t.timeLeft)}s</div>
            </div>

            <p class="q-stem">${this.escapeHtml(t.currentQuestion.stem)}</p>

            <div class="options-grid" role="group" aria-label="题目选项">
              ${u}
            </div>

            <div class="q-feedback ${t.feedback.type==="ok"?"ok":t.feedback.type==="bad"?"bad":""}">
              <span>${this.escapeHtml(t.feedback.text)}</span>
            </div>
          </div>
        </section>

        ${h}
      </main>
    `}renderResult(){const t=this.lastResult;if(!t)return this.renderMenu();const e=A[t.subjectId],i=t.correctCount+t.wrongCount,n=i>0?Math.round(t.correctCount/i*100):0,s=t.wrongLogs.length===0?'<div class="panel-card" style="text-align:center;color:var(--green);font-weight:700;">🏆 完美防线！本局没有任何错题，全部一击命中！</div>':t.wrongLogs.map((o,r)=>{const c=`${w[o.question.answer]}. ${o.question.options[o.question.answer]}`,d=o.userAnswerIndex===null?"超时未作答":`${w[o.userAnswerIndex]}. ${o.question.options[o.userAnswerIndex]}`;return`
                <div class="wrong-item">
                  <div class="wrong-item-stem">${r+1}. ${this.escapeHtml(o.question.stem)}</div>
                  <div class="wrong-item-ans">
                    <span class="ans-correct">✔ 正确答案：${this.escapeHtml(c)}</span>
                    <span class="ans-user">✘ 你的答案：${this.escapeHtml(d)}</span>
                  </div>
                  ${o.question.explanation?`<div style="font-size:12px;color:var(--text-dim);">解析：${this.escapeHtml(o.question.explanation)}</div>`:""}
                </div>
              `}).join("");return`
      <main class="shell">
        <section class="result-banner ${t.victory?"victory":"defeat"}">
          <div>
            <div style="font-size:13px;color:${e.accentColor};font-weight:700;">
              ${this.escapeHtml(e.subjectName)} · ${this.escapeHtml(e.bossName)}
            </div>
            <h1 style="margin:4px 0;font-size:26px;">
              ${t.victory?"🏆 防线守卫胜利！Boss 已击溃":"💀 防线失守！请重整弹药再战"}
            </h1>
            <div style="font-size:13px;color:var(--text-dim);">
              ${this.escapeHtml(t.victory?e.dialogue.defeat:e.dialogue.victory)}
            </div>
          </div>
          <div class="topbar-actions">
            <button type="button" class="btn btn-primary" id="btn-retry">🔄 再来一局</button>
            <button type="button" class="btn" id="btn-back-menu">🏠 返回主菜单</button>
            <button type="button" class="btn" id="btn-result-bank">📚 管理题库</button>
          </div>
        </section>

        <section class="stats-grid">
          <div class="stat-box">
            <div class="stat-value">${this.formatTime(t.elapsedSec)}</div>
            <div class="stat-label">本局用时</div>
          </div>
          <div class="stat-box">
            <div class="stat-value">${n}%</div>
            <div class="stat-label">答题正确率</div>
          </div>
          <div class="stat-box">
            <div class="stat-value">${t.correctCount} / ${t.wrongCount}</div>
            <div class="stat-label">答对 / 答错数</div>
          </div>
          <div class="stat-box">
            <div class="stat-value">${t.maxCombo}</div>
            <div class="stat-label">最高连击</div>
          </div>
          <div class="stat-box">
            <div class="stat-value">${t.minionsKilled}</div>
            <div class="stat-label">击杀小怪数</div>
          </div>
        </section>

        <section class="panel-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <h2 style="margin:0;font-size:17px;">📋 本局错题清单（${t.wrongLogs.length} 题，已自动加入错题池）</h2>
            <span class="tag">下次挑战本科将优先出这些错题</span>
          </div>
          <div class="wrong-list">${s}</div>
        </section>
      </main>
    `}renderBank(){const t=A[this.bankSubject],e=$(this.bankSubject),i=v(),n=L(this.bankSubject),s=j.map(r=>{const c=$(r.id).length;return`
        <button
          type="button"
          class="bank-tab ${r.id===this.bankSubject?"active":""}"
          data-bank-tab="${r.id}"
        >
          ${this.escapeHtml(r.shortName)} (${c})
        </button>
      `}).join(""),o=e.length===0?'<div class="minion-empty">本科暂无题目，请在左侧添加新题或点击“恢复示例题库”。</div>':e.map(r=>{const c=!!i[r.id];return`
                <div class="bank-item">
                  <div class="bank-item-top">
                    <div style="font-weight:700;font-size:14px;">${this.escapeHtml(r.stem)}</div>
                    <button
                      type="button"
                      class="btn btn-danger btn-sm"
                      data-del-q="${r.id}"
                      data-del-builtin="${r.isBuiltin?"1":"0"}"
                    >删除</button>
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <span class="tag ${r.isBuiltin?"":"cleared"}">${r.isBuiltin?"示例题":"自定义题"}</span>
                    ${c?`<span class="tag wrong">在错题池中 (错${i[r.id].wrongCount}次)</span>`:""}
                  </div>
                  <div style="font-size:12px;color:var(--text-dim);display:grid;grid-template-columns:1fr 1fr;gap:4px;">
                    ${r.options.map((d,u)=>`<div style="${u===r.answer?"color:var(--green);font-weight:700;":""}">${w[u]}. ${this.escapeHtml(d)}</div>`).join("")}
                  </div>
                  ${r.explanation?`<div style="font-size:12px;color:var(--text-muted);">解析：${this.escapeHtml(r.explanation)}</div>`:""}
                </div>
              `}).join("");return`
      <main class="shell">
        <header class="topbar">
          <div class="brand">
            <div class="brand-badge">📚</div>
            <div>
              <h1>题库管理</h1>
              <div class="brand-sub">${k} · 自加题自动保存至本地浏览器</div>
            </div>
          </div>
          <div class="topbar-actions">
            <button type="button" class="btn btn-sm" id="btn-restore-bank">♻️ 恢复示例题库</button>
            <button type="button" class="btn btn-sm" id="btn-clear-wrong" ${n===0?"disabled":""}>
              🧹 清空本科错题池 (${n})
            </button>
            <button type="button" class="btn btn-primary btn-sm" id="btn-bank-play">
              🔫 去打【${this.escapeHtml(t.shortName)}】
            </button>
            <button type="button" class="btn btn-sm" id="btn-back-menu">🏠 返回主菜单</button>
          </div>
        </header>

        <nav class="bank-tabs" aria-label="选择科目">${s}</nav>

        <section class="bank-layout">
          <form class="panel-card" id="add-question-form">
            <h2 style="margin:0;font-size:16px;">➕ 添加【${this.escapeHtml(t.subjectName)}】新题</h2>
            <div class="form-field">
              <label for="q-stem">题干 *</label>
              <textarea id="q-stem" rows="3" required placeholder="输入题目描述..."></textarea>
            </div>
            <div class="form-field">
              <label for="q-opt-0">选项 A *</label>
              <input id="q-opt-0" type="text" required placeholder="选项 A 内容" />
            </div>
            <div class="form-field">
              <label for="q-opt-1">选项 B *</label>
              <input id="q-opt-1" type="text" required placeholder="选项 B 内容" />
            </div>
            <div class="form-field">
              <label for="q-opt-2">选项 C *</label>
              <input id="q-opt-2" type="text" required placeholder="选项 C 内容" />
            </div>
            <div class="form-field">
              <label for="q-opt-3">选项 D *</label>
              <input id="q-opt-3" type="text" required placeholder="选项 D 内容" />
            </div>
            <div class="form-field">
              <label for="q-answer">正确答案 *</label>
              <select id="q-answer">
                <option value="0">A</option>
                <option value="1">B</option>
                <option value="2">C</option>
                <option value="3">D</option>
              </select>
            </div>
            <div class="form-field">
              <label for="q-exp">解析（可选）</label>
              <input id="q-exp" type="text" placeholder="简短解析，便于错题复盘" />
            </div>
            <button type="submit" class="btn btn-primary">💾 保存题目到本地题库</button>
          </form>

          <div class="panel-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <h2 style="margin:0;font-size:16px;">
                ${this.escapeHtml(t.subjectName)} 题库（共 ${e.length} 题）
              </h2>
              <span class="tag">${k}</span>
            </div>
            <div class="bank-list">${o}</div>
          </div>
        </section>
      </main>
    `}bindEvents(){var e,i,n,s,o,r,c,d,u,h,m;(e=document.getElementById("btn-dismiss-tip"))==null||e.addEventListener("click",()=>{var l;this.hideOrientationTip=!0,(l=document.getElementById("orientation-tip"))==null||l.classList.remove("visible")}),(i=document.getElementById("btn-toggle-sound"))==null||i.addEventListener("click",()=>{p.toggle(),this.render()}),(n=document.getElementById("btn-goto-bank"))==null||n.addEventListener("click",()=>{p.playClick(),this.screen="bank",this.render()}),document.querySelectorAll("[data-start-subject]").forEach(l=>{l.addEventListener("click",()=>{const b=l.dataset.startSubject;this.startBattle(b)})}),document.querySelectorAll("[data-open-bank]").forEach(l=>{l.addEventListener("click",()=>{p.playClick(),this.bankSubject=l.dataset.openBank,this.screen="bank",this.render()})}),(s=document.getElementById("btn-retreat"))==null||s.addEventListener("click",()=>{p.playClick(),this.clearBattleTimers(),this.battle=null,this.screen="menu",this.render()}),(o=document.getElementById("btn-use-hint"))==null||o.addEventListener("click",()=>{this.useHintCard()}),document.querySelectorAll("[data-option-idx]").forEach(l=>{l.addEventListener("click",()=>{const b=Number(l.dataset.optionIdx);this.submitAnswer(b)})}),document.querySelectorAll("[data-upgrade-id]").forEach(l=>{l.addEventListener("click",()=>{const b=l.dataset.upgradeId;this.applyUpgrade(b)})}),(r=document.getElementById("btn-retry"))==null||r.addEventListener("click",()=>{this.lastResult&&this.startBattle(this.lastResult.subjectId)}),(c=document.getElementById("btn-result-bank"))==null||c.addEventListener("click",()=>{p.playClick(),this.lastResult&&(this.bankSubject=this.lastResult.subjectId),this.screen="bank",this.render()}),(d=document.getElementById("btn-back-menu"))==null||d.addEventListener("click",()=>{p.playClick(),this.clearBattleTimers(),this.battle=null,this.screen="menu",this.render()}),document.querySelectorAll("[data-bank-tab]").forEach(l=>{l.addEventListener("click",()=>{p.playClick(),this.bankSubject=l.dataset.bankTab,this.render()})}),(u=document.getElementById("btn-bank-play"))==null||u.addEventListener("click",()=>{this.startBattle(this.bankSubject)}),(h=document.getElementById("btn-restore-bank"))==null||h.addEventListener("click",()=>{p.playClick();const{restoredBuiltins:l}=K();this.showToast(l>0?`已恢复 ${l} 道被删示例题`:"示例题库已完整，无需恢复"),this.render()}),(m=document.getElementById("btn-clear-wrong"))==null||m.addEventListener("click",()=>{p.playClick();const l=X(this.bankSubject);this.showToast(`已清空本科错题池（${l} 题）`),this.render()}),document.querySelectorAll("[data-del-q]").forEach(l=>{l.addEventListener("click",()=>{p.playClick();const b=l.dataset.delQ,y=l.dataset.delBuiltin==="1";J(b,y),this.showToast("已删除该题目"),this.render()})});const t=document.getElementById("add-question-form");t==null||t.addEventListener("submit",l=>{l.preventDefault();const b=document.getElementById("q-stem").value.trim(),y=document.getElementById("q-opt-0").value.trim(),E=document.getElementById("q-opt-1").value.trim(),H=document.getElementById("q-opt-2").value.trim(),S=document.getElementById("q-opt-3").value.trim(),D=Number(document.getElementById("q-answer").value),P=document.getElementById("q-exp").value.trim();if(!b||!y||!E||!H||!S){this.showToast("请完整填写题干与四个选项");return}F({subjectId:this.bankSubject,stem:b,options:[y,E,H,S],answer:D,explanation:P}),p.playUpgrade(),this.showToast("新题已保存到本地题库！"),this.render()})}}const O=document.getElementById("app");O&&new rt(O);
