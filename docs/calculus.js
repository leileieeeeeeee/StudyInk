const MATH=[["看懂 f(x)，把数代进去","已知 f(x) = x²，分别求 f(3) 和 f(−2)。","f(x) = x²~读作“f 括号 x 等于 x 的平方”。f 是这条规则的名字，x 是要放进去的数。∷f(3) = 3² = 3 × 3 = 9~把右边的 x 换成 3。平方就是自己乘自己。∷f(−2) = (−2)² = (−2) × (−2) = 4~把 −2 整体放在括号里。两个负数相乘得到正数。","函数值~若 f(x) = x²，则 f(a) = a²~括号里给什么数，就把右边每个 x 换成这个数。先写代入式，再算结果。","① 已知 f(x) = x²，求 f(2)。\n② 还是 f(x) = x²，求 f(−3)。\n③ 换一个规则 g(x) = 2x + 1，求 g(4)。","① f(2) = 2² = 2 × 2 = 4。\n② f(−3) = (−3)² = (−3) × (−3) = 9。\n③ g(4) = 2 × 4 + 1 = 8 + 1 = 9。","f(3) 要读成“把 3 代入函数 f”。这里的括号表示输入。","先照例题写一行。第 ③ 题里，2x 表示 2 × x。","画一个边长 3 的正方形。每行 3 格，一共 3 行，面积是 9。把 3 换成 4，面积就是 4 × 4。负数也能平方，但长度的比喻只适合非负输入。"],["展开括号，合并同类项","已知 f(x) = x²，化简 f(2 + h) − f(2)。字母 h 暂时代表任意一个数。","f(2 + h) = (2 + h)²~输入从 2 变成 2 + h。先把它作为一个整体，放进平方的括号里。∷(2 + h)(2 + h) = 4 + 2h + 2h + h²~左边的 2 和 h 分别去乘右边的每一项。∷f(2 + h) − f(2) = 4 + 4h + h² − 4 = 4h + h²~两个 2h 合成 4h。再减去原来的 2²，常数 4 抵消。","完全平方公式与平方差公式~(a + b)² = a² + 2ab + b²∷(a − b)² = a² − 2ab + b²∷a² − b² = (a − b)(a + b)~先认准括号内的两项。平方差可以拆成两个因式，为下一课的约分做准备。","① 展开 (x + 3)²。\n② 把 x² − 9 分解成两个一次因式。\n③ 已知 f(x) = x²，化简 f(3 + h) − f(3)。","① x² + 2 × x × 3 + 3² = x² + 6x + 9。\n② x² − 3² = (x − 3)(x + 3)。\n③ (3 + h)² − 3² = 9 + 6h + h² − 9 = 6h + h²。","把 (2 + h)² 写成 4 + h² 会漏掉两项 2h。","遇到平方，不确定就把两个相同的括号写出来，逐项相乘。","试试平方差。把 2 + h 当成整体 a，把 2 当成 b。结果是 [(2 + h) − 2][(2 + h) + 2] = h(4 + h) = 4h + h²。"],["极限，先代入再判断","当 x 趋近于 2 时，(x² − 4)/(x − 2) 趋近于多少？","x = 2 时，分子和分母都为 0~直接代入出现 0/0，原式在这一点没有定义。先研究它附近的数。∷(x² − 4)/(x − 2) = (x − 2)(x + 2)/(x − 2) = x + 2~靠近 2 时，只要 x ≠ 2，公因式 x − 2 就可以约掉。∷x = 1.99 → 3.99，x = 2.01 → 4.01~从两边靠近，都在趋近 4。因此极限等于 4。","极限与连续~lim (x→a) f(x) = L∷连续时，lim (x→a) f(x) = f(a)~lim 读作“极限”。两侧的值都趋近同一个有限数 L，双侧有限极限才存在。多项式处处连续，可以直接代入。","① 求 lim (x→2) (3x + 1)。\n② 求 lim (x→3) (x² − 9)/(x − 3)。\n③ 求 lim (x→0) (√(1 + x) − 1)/x。","① 多项式直接代入，3 × 2 + 1 = 7。\n② x ≠ 3 时约去 x − 3，剩 x + 3，极限为 6。\n③ 分子分母同乘 √(1 + x) + 1，分子化为 x。约分后得 1/(√(1 + x) + 1)，极限为 1/2。","0/0 表明直接代入无法确定极限。不能把它当成 0 或 1。","第 ③ 题把根号式看作 a，试用 (a − 1)(a + 1) = a² − 1。","认出导数定义也能解。分子是 x² − 2²，分母是 x − 2，正好表示曲线 y = x² 上两点之间的斜率。学完第 4 课再回来，就能从切线斜率得到 4。"],["导数，一条切线有多陡","曲线 y = x² 在 x = 2 的位置，切线斜率是多少？","第一点 (2, 4)，第二点 (2 + h, (2 + h)²)~横坐标往右挪 h。斜率就是纵向变化量除以横向变化量。∷[(2 + h)² − 4]/h = (4h + h²)/h = 4 + h~用第 2 课的展开式。两点还没重合，所以 h ≠ 0。∷当 h → 0，4 + h → 4，所以 f′(2) = 4~两点之间的平均斜率趋近切线斜率。f′(2) 读作“f 在 2 处的导数”。","导数的定义~f′(a) = lim (h→0) [f(a + h) − f(a)] / h~只要右边的有限极限存在，它就是函数在 a 处的瞬时变化率。先求变化量、再除以步长、最后取极限。","① f(x) = x²，从 x = 1 到 x = 3 的平均斜率是多少？\n② 用定义求 f(x) = x² 在 x = 1 处的导数。\n③ 写出 y = x² 在点 (2, 4) 处的切线方程。","① (9 − 1)/(3 − 1) = 8/2 = 4。\n② [(1 + h)² − 1]/h = 2 + h。令 h → 0，得到 2。\n③ 斜率为 4，直线过 (2,4)。用 y − 4 = 4(x − 2)，得 y = 4x − 4。","f(a) 是高度，f′(a) 是斜率。在 x = 2 处恰好同为 4，换成 x = 1 就不同。","第 ③ 题可用点斜式 y − y₀ = k(x − x₀)，k 表示斜率。","用左右对称的两点验算。取横坐标 2 − h 和 2 + h，两点间斜率为 [(2 + h)² − (2 − h)²]/(2h) = 4。对这条抛物线，取任意非零 h 都得到 4。一般函数还需先确认可导。"],["幂函数与多项式求导","设 f(x) = 3x² − 4x + 7，求 f′(x) 和 f′(2)。","x² → 2x，3x² → 3 × 2x = 6x~平方的指数 2 先乘到前面，指数再减去 1。原来的系数 3 保留。∷−4x → −4，7 → 0~一次项的斜率就是系数。常数画出来是水平线，斜率为 0。∷f′(x) = 6x − 4，f′(2) = 6 × 2 − 4 = 8~先对含 x 的式子求导，再代入指定点。","幂法则与线性法则~(xⁿ)′ = n · xⁿ⁻¹　（n 为正整数）∷(c)′ = 0，(cu + v)′ = cu′ + v′~撇号表示求导。c 为常数，u、v 是可导函数。写成 dy/dx 也表示 y 对 x 的导数。","① 求 y = x³ 的导数。\n② 求 y = 5x² − 2x + 8 的导数。\n③ 已知 f(x) = 2x³ − 3x² + 1，求 f′(−1)。","① y′ = 3x²。\n② y′ = 5 × 2x − 2 = 10x − 2。\n③ f′(x) = 6x² − 6x，所以 f′(−1) = 6 + 6 = 12。","要算 f′(2)，先代入 2 会丢掉 x 的变化信息。先求导，再代数。","把加号、减号分开的每一项单独写一行，最末一行再合起来。","用定义核对。把 f(2 + h) − f(2) 展开，得到 8h + 3h²。除以 h 后是 8 + 3h，当 h 趋近 0，答案仍是 8。"],["乘法与除法求导","求 y = (x² + 1)/(x + 1) 的导数，其中 x ≠ −1。","u = x² + 1，v = x + 1，u′ = 2x，v′ = 1~先把分子分母分开，各求一次导数。∷y′ = [2x(x + 1) − (x² + 1) × 1] / (x + 1)²~分子按“上导下不导，减去上不导下导”填写。∷y′ = (x² + 2x − 1)/(x + 1)²~展开后合并同类项，分母保留平方。","乘积法则与商法则~(uv)′ = u′v + uv′∷(u/v)′ = (u′v − uv′)/v²，v ≠ 0~这里 u、v 都可导。乘积的两项相加，商的两项有次序地相减。","① 求 y = x(x² + 2) 的导数。\n② 求 y = (x − 1)/(x + 1) 的导数。\n③ 求 y = (x² + 1)(x − 2) 在 x = 2 处的导数。","① y′ = x² + 2 + 2x² = 3x² + 2。\n② y′ = [(x + 1) − (x − 1)]/(x + 1)² = 2/(x + 1)²，其中 x ≠ −1。\n③ y′ = 2x(x − 2) + x² + 1。代入 2 得 0 + 5 = 5。","乘积求导时，直接把两个导数相乘会漏项。","第 ① 题可以先乘开再求导，和乘积法则的结果互相核验。","先把分子改写成 (x + 1)(x − 1) + 2，原式就是 x − 1 + 2/(x + 1)。求导得 1 − 2/(x + 1)²，通分后与上面相同。"],["指数、对数与三角函数","已知 y = x ln x，求 y′ 和 y′(1)。","ln x 是自然对数，ln 1 = 0，(ln x)′ = 1/x~自然对数的底数是 e，约为 2.718。ln x 表示 e 的多少次方等于 x。实数范围内要求 x > 0。∷y′ = 1 × ln x + x × (1/x)~x 和 ln x 都随 x 变化，使用乘积法则。∷y′ = ln x + 1，y′(1) = 0 + 1 = 1~代入 ln 1 = 0 即可。","常见导数表~(eˣ)′ = eˣ，(ln x)′ = 1/x（x > 0）∷(sin x)′ = cos x，(cos x)′ = −sin x∷(1/x)′ = −1/x²（x ≠ 0），(√x)′ = 1/(2√x)（x > 0）~sin 是正弦，cos 是余弦。微积分中角度用弧度。常用值有 sin 0 = 0，cos 0 = 1，e⁰ = 1。","① 求 y = eˣ + 3 ln x 的导数，x > 0。\n② 求 y = sin x + cos x 在 x = 0 处的导数。\n③ 求 y = x eˣ 的导数。","① y′ = eˣ + 3/x。\n② y′ = cos x − sin x，故 y′(0) = 1。\n③ y′ = eˣ + x eˣ = (1 + x)eˣ。","cos x 求导前面有负号。注意 ln x 的定义域。","第 ③ 题先写 (uv)′ = u′v + uv′，再换成 x 和 eˣ。","用定义检查 x = 1 处的结果。令 x = 1 + h，差商为 (1 + h) ln(1 + h)/h。第 11 课会得到后半部分的极限为 1，所以导数也是 1。"],["复合函数与链式法则","求 y = (3x − 1)² 的导数。","内层 u = 3x − 1，外层 y = u²~先做括号里的运算，再平方。用字母 u 代表整个括号。∷dy/du = 2u，du/dx = 3~外层对 u 求导，再求内层对 x 的导数。∷dy/dx = 2u × 3 = 6(3x − 1)~两个变化率相乘，最后把 u 换回去。也可展开成 9x² − 6x + 1 再求导核对。","链式法则~y = f(u)，u = g(x)∷dy/dx = (dy/du) × (du/dx)∷[g(x)²]′ = 2g(x)g′(x)~内层和外层在相应位置可导时成立。先找外层是什么运算，再看括号里的函数。","① 求 y = (2x + 5)² 的导数。\n② 求 y = (x² + 1)³ 的导数。\n③ 求 y = ln(1 + x²) 的导数。","① y′ = 2(2x + 5) × 2 = 4(2x + 5)。\n② y′ = 3(x² + 1)² × 2x = 6x(x² + 1)²。\n③ y′ = [1/(1 + x²)] × 2x = 2x/(1 + x²)。","写完外层导数后，检查内层导数有没有乘进去。","给每一层画一个圈，在旁边写出这一层的导数，再把它们相乘。","把原式展开为 9x² − 6x + 1，逐项求导是 18x − 6。与 6(3x − 1) 完全相同。多项式层数较少时，两个做法可以互相检查。"],["回到平方损失的导数","一个数 w 先乘 3，再减去目标值 9，最后平方。令 L(w) = (3w − 9)²，求 w = 2 时的输出、损失和损失的导数。","输出 = 3 × 2 = 6，误差 = 6 − 9 = −3~在 AI 题里，输出也叫预测值，常写作 ŷ，读作“y 帽”。这里 w 是能调整的数。∷L(2) = (6 − 9)² = 9~把误差平方得到损失。预测得越接近目标，损失越小。∷L′(w) = 2(3w − 9) × 3，所以 L′(2) = −18~现在变量叫 w，用的仍是上一课的链式法则。负号表示从这里往右挪一小步，损失会变小。","平方损失的导数~ŷ = wx，L(w) = (wx − y)²∷dL/dw = 2(wx − y) × x~求导时 x 和目标值 y 固定，w 可变。dL/dw 与 L′(w) 是同一件事。","① 原题给 x = 2，目标 y = 6，w = 1。求预测值 ŷ = wx 和误差 ŷ − y。\n② 用上题数据算 L(1) = (ŷ − y)²。\n③ 先写 L(w) = (2w − 6)²，对 w 求导，再代入 w = 1。w 往哪边挪一小步能减小损失？","① ŷ = 1 × 2 = 2。误差为 2 − 6 = −4。\n② L(1) = (−4)² = 16。\n③ L′(w) = 2(2w − 6) × 2。代入 1 得 −16。w 稍微增大可减小损失，例如 w = 1.1 时 L = 14.44。","损失本身是平方，不会小于 0。损失的导数表示增减方向，可以为负。","先把 x 和 y 换成题里的数字，暂时只留下 w。完全可以像上一课一样算。","直接展开 L(w) = 9w² − 54w + 81，得到 L′(w) = 18w − 54。代入 2 得 −18。字母从 x 换成 w，幂法则照用。"],["单调性与极值","在区间 [0, 5] 上，求 f(x) = x² − 4x + 5 的最大值和最小值。","f′(x) = 2x − 4，令它等于 0，得到 x = 2~先找内部斜率为 0 的点。它是一个候选点。∷f(0) = 5，f(2) = 1，f(5) = 10~区间两端都要检查。把三个位置代入原函数。∷最小值为 1，在 x = 2 取得。最大值为 10，在 x = 5 取得~也可以把原式写成 (x − 2)² + 1 看出最低点。","闭区间最值与导数符号~f′ > 0 时递增，f′ < 0 时递减∷内部可导的极值点满足 f′ = 0~连续函数在闭区间上有最大、最小值。比较两端、内部导数为 0 的点和不可导的点。","① 求 f(x) = x² − 6x 的递增和递减区间。\n② 求 f(x) = x² − 2x 在 [0, 3] 上的最值。\n③ 函数 f(x) = x³ 在 x = 0 处导数为 0。这里是极值点吗？","① f′ = 2x − 6，在 (−∞, 3) 递减，在 (3, +∞) 递增。\n② 候选位置 0、1、3 的函数值是 0、−1、3。最小值 −1，最大值 3。\n③ 不是。0 左侧的函数值小于 0，右侧大于 0，函数穿过 0 时仍递增。","导数等于 0 只能帮你找候选点。还要看两侧符号或直接比较函数值。","先画一条数轴，把候选点标上去，再分别代入。","配方可得 f(x) = (x − 2)² + 1。离 2 越远，平方越大。在 [0,5] 中离 2 最远的是 5，最近的是 2。立刻得到最大值 10、最小值 1。"],["未定式与洛必达法则","求 lim (x→0) (eˣ − 1)/x。","e⁰ − 1 = 0，分母也趋近 0~这是 0/0 型。先检查能否用洛必达法则。∷分子求导得 eˣ，分母求导得 1~两个函数在 0 附近可导，分母的导数不为 0。∷lim (x→0) eˣ/1 = 1~导数比的极限存在，所以原极限也等于 1。","洛必达法则~lim f(x)/g(x) = lim f′(x)/g′(x)~适用于 0/0 或 ∞/∞ 型。在所考察点的去心邻域内，两函数可导且 g′ 不为 0。右侧极限存在或为无穷时，才可据此得出结论。","① 求 lim (x→0) ln(1 + x)/x。\n② 求 lim (x→0) (1 − cos x)/x²。\n③ 求 lim (x→0) (1 + x)/(2 + x)。能直接用洛必达吗？","① 0/0 型。分子分母分别求导，极限为 lim (x→0) 1/(1 + x) = 1。\n② 第一次得 sin x/(2x)，仍是 0/0 型。第二次得 cos x/2，极限为 1/2。\n③ 原式直接代入得 1/2。这里不满足未定式条件，不能使用洛必达。","这里是分别求导后求比值。商的求导法则适用于求整个商的导数，目的不同。","每次使用之前都写下分子和分母各自趋近什么。","把 eˣ − 1 看成 eˣ − e⁰。原式正是 eˣ 在 0 处的导数定义。已知 (eˣ)′ = eˣ，就能直接写出 e⁰ = 1。留意不要用同一个极限反过来证明这条导数公式。"],["泰勒公式与近似","不按计算器，用二次多项式估算 e 的 0.1 次方。","f(x) = eˣ，f(0) = f′(0) = f″(0) = 1~函数在 0 附近，用它在 0 处的值、斜率和弯曲程度近似。二阶导数就是对一阶导数再求导。∷eˣ ≈ 1 + x + x²/2~二次项除以 2，因为 x² 的二阶导数是 2。∷1 + 0.1 + 0.01/2 = 1.105~省略了三次及更高阶的影响，所以这里使用约等号。","在 0 处的二阶泰勒展开~f(x) = f(0) + f′(0)x + f″(0)x²/2 + R₂(x)~若函数在 0 与 x 之间足够光滑，例如有连续三阶导数，则 R₂(x) = f‴(ξ)x³/6，ξ 在 0 与 x 之间。","① 求 f(x) = x³ 的二阶导数。\n② 用二阶展开估算 e 的 0.2 次方。\n③ 求 cos x 在 0 处的二阶泰勒多项式，估算 cos(0.1)。","① f′ = 3x²，f″ = 6x。\n② 1 + 0.2 + 0.2²/2 = 1.22。\n③ 函数值、一次和二次导数在 0 处依次为 1、0、−1。多项式为 1 − x²/2，估算值为 0.995。","泰勒多项式通常只在展开点附近效果好。别忘了余项或约等号。","先把原函数、一阶导数、二阶导数各写一行，逐行代入 0。","把指数函数在 0 处的切线 y = 1 + x 当成一次近似，得到 1.1。二次近似比它多出 0.005，体现了曲线向上弯的影响。"],["不定积分，倒过来找导数","求 ∫(3x² + 4x − 2) dx。","找一个函数，求导后能回到 3x² + 4x − 2~积分号 ∫ 后面是要处理的式子，dx 表示对 x 积分。∷3x² → x³，4x → 2x²，−2 → −2x~每一项先把幂次加 1，再除以新的幂次。∷∫(3x² + 4x − 2) dx = x³ + 2x² − 2x + C~任意常数求导都为 0，所以答案用 C 表示任意常数。把结果求导即可验算。","原函数与基本积分~若 F′(x) = f(x)，则 ∫ f(x) dx = F(x) + C∷∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C　（n ≠ −1）∷∫ (1/x) dx = ln｜x｜ + C，∫ eˣ dx = eˣ + C~公式在相应函数有定义的区间上使用。遇到 1/x 要单独记，不能除以 0。","① 求 ∫ 4x³ dx。\n② 求 ∫(6x² − 2x + 5) dx。\n③ 在 x > 0 时求 ∫(2/x + eˣ) dx，并求导验算。","① x⁴ + C。\n② 2x³ − x² + 5x + C。\n③ 2 ln x + eˣ + C，求导后为 2/x + eˣ。","不定积分的结果是一族函数，记得写 + C。","忘了系数就试着求一次导，看差了多少倍。","设原函数为 Ax³ + Bx² + Dx + C。求导为 3Ax² + 2Bx + D。对照题目系数得 A = 1、B = 2、D = −2。"],["定积分，从速率算总量","某入口在前 3 分钟的客流速率是 q(t) = 2t 人/分钟，t 表示从开始经过的分钟数。共通过多少人？","总人数 = ∫₀³ 2t dt~时间从 0 到 3。每小段的人数约为速率乘以这段时间，把它们加起来。∷2t 的一个原函数是 t²~因为 (t²)′ = 2t。∷[t²]₀³ = 3² − 0² = 9 人~也可以画图检查。底 3、高 6 的三角形面积为 3 × 6 ÷ 2 = 9。","微积分基本定理~∫ₐᵇ f(x) dx = F(b) − F(a)~f 在 [a,b] 连续，F 是它的原函数。先代上限，再减去代下限的结果。横轴下方的面积按负号累计。","① 求 ∫₀² 3 dx。\n② 求 ∫₁³ 2x dx。\n③ 求 ∫₋₁¹ x dx，再求这段直线与横轴围出的两块三角形总面积。","① [3x]₀² = 6。\n② [x²]₁³ = 9 − 1 = 8。\n③ 积分是 [x²/2]₋₁¹ = 0。两个三角形面积各 1/2，几何面积之和为 1。","定积分算完是一个数。常数 C 在相减时抵消。","第 ③ 题先画 y = x，把 x 轴上方和下方的三角形分开标。","画速率图，0 分钟时为 0，3 分钟时为 6。由于速率是线性的，平均速率恰好是 (0 + 6)/2 = 3。再乘 3 分钟得到 9 人。一般曲线不能直接取首尾平均。"],["换元积分","求 ∫ 2x(x² + 1)³ dx。","令 u = x² + 1，则 du = 2x dx~括号里的式子求导后是 2x，外面恰好有这一项。∷∫ 2x(x² + 1)³ dx = ∫ u³ du = u⁴/4 + C~将 2x 和 dx 一起换成 du，剩下一个基本幂积分。∷结果为 (x² + 1)⁴/4 + C~换回 x。求导时，外层 4 和分母 4 抵消，再乘内层导数 2x。","换元法~令 u = g(x)，du = g′(x) dx∷∫ f(g(x))g′(x) dx = F(g(x)) + C~F′ = f。它把链式法则倒过来用。若是定积分，换成 u 后记得同步换上下限。","① 求 ∫ 2x(x² + 3) dx。\n② 求 ∫ x/(1 + x²) dx。\n③ 求 ∫₀¹ 2x e^(x²) dx。","① 令 u = x² + 3，得到 ∫u du = (x² + 3)²/2 + C。\n② 令 u = 1 + x²，x dx = du/2。结果为 ln(1 + x²)/2 + C。\n③ 令 u = x²，积分上下限恰好仍为 0 和 1。结果是 ∫₀¹ eᵘ du = e − 1。","换元后同一个积分里不能混着没处理的 x 和 u。","先在括号下划线。它的导数和外面的因子只差常数时，把常数补齐。","尝试对 (x² + 1)⁴ 求导。链式法则给出 4(x² + 1)³ × 2x，比被积函数多出 4 倍，所以原函数应先除以 4，再补常数。"],["分部积分","求 ∫ x eˣ dx。","取 u = x，dv = eˣ dx~让 x 去求导，因为求导后就变成 1。eˣ 积分后仍是 eˣ。∷du = dx，v = eˣ~把四个量写成两列，再代公式。∷∫ x eˣ dx = x eˣ − ∫ eˣ dx = (x − 1)eˣ + C~对最后的式子求导，结果是 eˣ + (x − 1)eˣ = x eˣ。","分部积分公式~∫ u dv = uv − ∫ v du~由乘积求导公式整理得到。另记 ∫ sin x dx = −cos x + C，∫ cos x dx = sin x + C。","① 求 ∫ x cos x dx。\n② 在 x > 0 时求 ∫ ln x dx。\n③ 求 ∫₀¹ x eˣ dx。","① 取 u = x，dv = cos x dx，得到 x sin x − ∫ sin x dx = x sin x + cos x + C。\n② 写成 ∫(ln x) × 1 dx。取 u = ln x，dv = dx，得 x ln x − x + C。\n③ 沿用例题，[(x − 1)eˣ]₀¹ = 0 − (−1) = 1。","先写公式里的减号。积分 sin x 时出现的负号也要保留。","第 ② 题看似只有一项，可以乘上 1 再分部。","猜原函数是 (ax + b)eˣ。求导得到 (ax + a + b)eˣ。与 x eˣ 对比，a = 1，a + b = 0，因此 b = −1。再补任意常数 C。"],["偏导数与梯度","设 f(x,y) = x² + 3xy + y²，求点 (1,2) 处的梯度。","对 x 求偏导，∂f/∂x = 2x + 3y~先把 y 当作固定的数。3xy 对 x 的导数是 3y，y² 的导数是 0。∷对 y 求偏导，∂f/∂y = 3x + 2y~这一次固定 x。符号 ∂ 表示只沿其中一个变量求导。∷∇f(1,2) = (2 × 1 + 3 × 2, 3 × 1 + 2 × 2) = (8, 7)~把两个偏导按 x、y 的次序排在一起，就得到了梯度。","梯度与一次更新~∇f = (∂f/∂x, ∂f/∂y)∷新位置 = 原位置 − 步长 × 梯度~对可微函数，梯度非零时，负梯度是欧氏距离下局部下降最快的方向。步长太大仍可能越过最低点。","① 求 f(x,y) = x² + y² 的两个偏导。\n② 求 g(x,y) = x²y + y 在 (2,3) 处的梯度。\n③ 对第 ① 题，从 (1,2) 出发，步长取 0.1，沿负梯度更新一次，求新位置和新函数值。","① ∂f/∂x = 2x，∂f/∂y = 2y。\n② ∇g = (2xy, x² + 1)，代入得 (12, 5)。\n③ 梯度为 (2,4)。新位置是 (1,2) − 0.1(2,4) = (0.8,1.6)。函数值从 5 降到 0.64 + 2.56 = 3.2。","对 x 求偏导时，y 是常数，但它仍可以作为系数保留下来。","先只写第一行偏导，再单独写第二行。最后才代入坐标。","分别做一元题。固定 y = 2 得 x² + 6x + 4，在 x = 1 处求导得 8。固定 x = 1 得 1 + 3y + y²，在 y = 2 处求导得 7。"],["二重积分与综合复习","区域为 0 ≤ x ≤ 2，0 ≤ y ≤ 1。求函数 x + y 在这个矩形上的二重积分。","先固定 x，计算 ∫₀¹ (x + y) dy~把矩形切成一条条细长的竖条。在每条上先沿 y 方向累加。∷[xy + y²/2] 从 y = 0 到 1 得 x + 1/2~x 只是当前竖条的参数，内层积分后仍保留它。∷再算 ∫₀² (x + 1/2) dx = [x²/2 + x/2]₀² = 3~把所有竖条的贡献沿 x 方向加起来。","矩形区域上的累次积分~∫ₐᵇ [ ∫ 从 c 到 d 的 f(x, y) dy ] dx~若 f 在矩形 [a,b] × [c,d] 上连续，可以依次做两次定积分。先对 y 积分，再对 x 积分。也可对调积分次序和相应上下限。","① 在矩形 0 ≤ x ≤ 2、0 ≤ y ≤ 1 上，求常数 1 的二重积分。\n② 在同一矩形内，把被积函数改成 xy，先对 y 再对 x 积分。\n③ 在同一矩形内对 x + y 积分，先对 x 再对 y，核对结果。","① 先对 y 从 0 到 1 积分得 1，再对 x 从 0 到 2 积分得 2，恰好等于矩形面积。\n② 内层积分为 x/2。外层 [x²/4]₀² = 1。\n③ 内层 ∫₀²(x + y) dx = 2 + 2y。外层 ∫₀¹ (2 + 2y) dy = 3，与例题一致。","看清哪一个变量在内层，它的上下限也要一起换。","内层只用第 14 课的定积分。上一行算出了什么，下一行就对它积分。","用矩形中心验算。这个函数沿两轴都是线性的，矩形上的平均值等于中心处的函数值 1 + 1/2 = 1.5。乘上面积 2 得 3。一般非线性函数不满足这条捷径。"]];
D.push(...MATH);
const labelOf=i=>i>30?'高数第 '+(i-30)+' 课':'AI 第 '+i+' 天';
const calcKey='studyink-calculus-v1';
const cBands=[[1,3,'函数与极限'],[4,9,'一元微分'],[10,12,'导数的应用'],[13,16,'一元积分'],[17,18,'多元微积分']];
let cIndex=1,cDone=new Set(),cInitial=true;
try{
 const p=JSON.parse(localStorage.getItem(calcKey)||'{}');
 if(Number.isInteger(p.lesson)&&p.lesson>=1&&p.lesson<=MATH.length)cIndex=p.lesson;
 cDone=new Set((p.completed||[]).filter(n=>n>0&&n<=MATH.length));
 cInitial=p.section!=='ai'
}catch(e){}
const cNew=(tag,txt='',cls='')=>{const e=document.createElement(tag);e.textContent=txt;e.className=cls;return e};
function recordCalc(){
 try{localStorage.setItem(calcKey,JSON.stringify({lesson:cIndex,completed:[...cDone],section:$('calc').hidden?'ai':'calc'}))}
 catch(e){put('calcGoal','本浏览器无法保存进度。请先保存重要笔迹。')}
}
function cHeader(on){
 document.body.classList.toggle('mathActive',on);
 put('headK',on?'STUDYINK    /    CALCULUS':'STUDYINK    /    APPLIED AI');
 put('headTitle',on?'高等数学 · 快速复习':'从工程图到 AI');
 put('headSub',on?'经典例题　→　定理公式　→　手写作业':'30 天实践课　·　用一条尺寸，学会怎样验证一个模型');
 document.title=on?('高数第 '+cIndex+' 课 · '+MATH[cIndex-1][0]):'StudyInk · 高数与 AI 自习室';
 (on?$('calcLink'):$('solution').parentElement).append($('connectBox'))
}
const baseView=view;
view=function(id){baseView(id);cHeader(id==='calc');recordCalc()};
function courseProgress(){
 put('calcCount',cDone.size+' / '+MATH.length);$('calcProgress').value=cDone.size;$('calcDone').checked=cDone.has(cIndex);
 all('#calcList button').forEach((b,k)=>{b.setAttribute('aria-current',k+1===cIndex?'step':'false');b.classList.toggle('finished',cDone.has(k+1))});
}
function showCalc(n){
 if(n<1||n>MATH.length)return;
 cIndex=n;const [title,question,steps,rule,work,answers,trap,hint,alternate]=MATH[n-1];
 const group=cBands.find(([a,b])=>a<=n&&n<=b);
 put('calcStage','第 '+pad(n)+' 课　/　'+group[2]);put('calcTitle',title);
 put('calcQuestion',question);$('calcPick').value=String(n);
 $('calcSteps').replaceChildren();
 for(const [j,l] of steps.split('∷').entries()){
   const [expr,reason]=l.split('~'),li=cNew('li'),detail=cNew('div');detail.append(cNew('div',expr,'eq'),cNew('p',reason));li.append(cNew('span',j+1),detail);$('calcSteps').append(li)
 }
 $('calcAlt').open=false;put('calcOther',alternate);
 const [name,forms,why]=rule.split('~');
 put('calcRuleName',name);put('calcRuleWhy',why);put('calcTrap','容易出错的地方　'+trap);
 $('calcEquations').replaceChildren(...forms.split('∷').map(t=>cNew('div',t,'eq')));
 if(n===18)$('calcEquations').innerHTML='<math display="block" aria-label="先沿 y 从 c 到 d，再沿 x 从 a 到 b 积分"><msubsup><mo>∫</mo><mi>a</mi><mi>b</mi></msubsup><mo>[</mo><msubsup><mo>∫</mo><mi>c</mi><mi>d</mi></msubsup><mi>f</mi><mo>(</mo><mi>x</mi><mo>,</mo><mi>y</mi><mo>)</mo><mi>d</mi><mi>y</mi><mo>]</mo><mi>d</mi><mi>x</mi></math>';
 $('calcHint').open=false;put('calcHintText',hint);$('calcTasks').replaceChildren();
 const keys=answers.split('\n');
 work.split('\n').forEach((q,j)=>{
  const li=cNew('li'),d=cNew('details');d.append(cNew('summary','做完再看解法'),cNew('p',keys[j].slice(2)));
  li.append(cNew('b',['① 基础','② 同类','③ 变式'][j]),cNew('span',q.slice(2)),d);$('calcTasks').append(li)
 });
 const ext={7:['高阶导数','高阶导数'],11:['洛必达失效','洛必达法则的适用条件'],12:['罕见泰勒展开','泰勒展开'],16:['你真的懂分部积分吗','分部积分']};
 $('candyMore').hidden=!ext[n];
 if(ext[n]){$('candyMore').href='https://miracle606.github.io/mathcandy/AM/'+encodeURIComponent(ext[n][0])+'/';put('candyMore','进阶选读 · '+ext[n][1])}
 $('calcPrev').disabled=n===1;put('calcNext',n===MATH.length?'去 AI 第一课 →':'下一课 →');
 initViz(n);courseProgress();view('calc')
}
function initViz(n){
 const configs={
  1:['滑动看看，输入和结果有什么关系？',-4,4,1,3],
  3:['试着从 2 的两侧靠近',1,3,.01,1.9],
  4:['把第二个点慢慢移近第一个点',.01,1,.01,.8],
  9:['把 w 往右移，损失会怎样变？',1,5,.1,2],
  14:['改变时间，看累计人数',0,3,.1,2]
 };
 $('calcVisual').hidden=!configs[n];if(!configs[n])return;
 const [title,min,max,step,value]=configs[n];put('calcVizTitle',title);Object.assign($('calcSlider'),{min,max,step,value});drawCurve()
}
function drawCurve(){
 const v=Number($('calcSlider').value),n=cIndex,f=x=>Number(x.toFixed(4)),fmt=x=>x<0?'('+x+')':String(x);
 const axes={1:[-4.5,4.5,-2,18],3:[.75,3.25,2.6,5.4],4:[.9,3.25,.3,10.6],9:[.75,5.25,-4,42],14:[0,3.3,0,7]};
 if(!axes[n])return;
 const [a,b,c,d]=axes[n],X=x=>f(25+256*(x-a)/(b-a)),Y=y=>f(157-139*(y-c)/(d-c));
 const fx=x=>n===3?x+2:n===9?(3*x-9)**2:n===14?2*x:x*x;
 const line=(x,y,u,v,color='#a1b7bf',dash='')=>'<path stroke="'+color+'" stroke-width="1.4" stroke-dasharray="'+dash+'" d="M'+X(x)+' '+Y(y)+' L'+X(u)+' '+Y(v)+'"/>';
 const dot=(x,y,fill='#d26929')=>'<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="4.8" fill="'+fill+'" stroke="#fff" stroke-width="1.6"/>';
 const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" font-family="system-ui" font-size="12" fill="#345164" text-anchor="middle">'+t+'</text>';
 let g='<defs><clipPath id="cCrop"><rect x="21" y="10" width="267" height="152"/></clipPath></defs>';
 if(n===14)g+='<path fill="#b9e5d4" d="M25 157 L'+X(v)+' 157 L'+X(v)+' '+Y(2*v)+' Z"/>';
 const ox=Math.max(0,a),oy=Math.max(0,c);
 g+=line(a,oy,b,oy)+line(ox,c,ox,d)+label(13,16,n===9?'L':n===14?'q':'y')+label(291,Y(oy)+4,n===9?'w':n===14?'t':'x');
 let pts=[];for(let j=0;j<=140;j++){const xx=a+(b-a)*j/140;pts.push(X(xx)+','+Y(fx(xx)))}
 g+='<polyline clip-path="url(#cCrop)" fill="none" stroke-width="2.5" stroke="#08675e" points="'+pts.join(' ')+'"/>';
 let answer='',why='',p=v;
 if(n===4){p=f(2+v);g+=line(1.1,.4,3.25,9,'#67809b','4,4')+line(2,4,p,fx(p),'#ce5e23')+dot(2,4,'#244865')+label(X(2),Y(4)-11,'A');
  answer='h = '+v+'，斜率 = '+f(4+v);why='绿色是抛物线，虚线是切线。步长 h 越接近 0，两点间的斜率就越接近 4。'}
 if(n===1){answer='f('+v+') = '+fmt(v)+'² = '+fx(v);why='橙点的横坐标是输入，纵坐标是平方后的结果。试试 3 和 −3。'}
 if(n===3){answer=v===2?'x = 2，原式无定义':'x = '+v+'，函数值 = '+f(v+2);why='空心圆表示这里没有函数值。靠近空心圆时，纵坐标却能趋近 4。'}
 if(n===9){answer='w = '+v+'，损失 = '+f(fx(v));why='w = 3 时，输出和目标相等。两边的损失都比最低点大。'}
 if(n===14){answer='t = '+v+'，累计 '+f(v*v)+' 人';why='阴影面积表示累计人数的模型估计。速率是 2t，累计量是 t²。'}
 const valY=f(fx(p));
 g+=line(p,oy,p,valY,'#bd7339','4,3')+line(ox,valY,p,valY,'#bd7339','4,3');
 if(n!==3||p!==2)g+=dot(p,valY);
 if(n===3)g+='<circle cx="'+X(2)+'" cy="'+Y(4)+'" r="4" fill="white" stroke="#08675e" stroke-width="2"/>';
 g+=label(X(p),174,p);
 if(n!==4)g+=label(n===1?X(0)+(v<=0?18:-18):11,Y(valY)+4,valY);
 $('calGraph').innerHTML=g;$('calGraph').setAttribute('aria-label',answer+'。'+why);put('calcVizNumber',answer);put('calcVizHint',why)
}
for(const [start,end,title] of cBands){
 $('calcList').append(cNew('h4',title));
 const og=cNew('optgroup');og.label=title;
 for(let i=start;i<=end;i++){
  const t=MATH[i-1][0],b=cNew('button'),o=cNew('option',pad(i)+'　'+t);
  b.append(cNew('i',pad(i)),cNew('span',t));b.onclick=()=>showCalc(i);$('calcList').append(b);o.value=i;og.append(o)
 }
 $('calcPick').append(og)
}
$('calcSlider').oninput=drawCurve;
$('calcPick').onchange=e=>showCalc(Number(e.target.value));
$('calcDone').onchange=()=>{if($('calcDone').checked)cDone.add(cIndex);else cDone.delete(cIndex);courseProgress();recordCalc()};
$('calcPrev').onclick=()=>showCalc(cIndex-1);
$('calcNext').onclick=()=>cIndex===MATH.length?choose(1):showCalc(cIndex+1);
$('calcPrint').onclick=()=>window.print();
$('calcTab').onclick=()=>showCalc(cIndex);
showCalc(cIndex);if(!cInitial)view('study');
