window.LISAN_STUDY = {
  "chapters": [
    {
      "chapter": 1,
      "title": "第1章 集合及其运算",
      "stage": 1,
      "exam_weight": "约 8%",
      "summary_line": "集合运算律、幂集基数、对称差与容斥计数",
      "cards": [
        {
          "kind": "def",
          "title": "隶属、包含与空集",
          "core": "$A \\subseteq B \\iff \\forall x \\in A, x \\in B$；\n$A = B \\iff A \\subseteq B \\land B \\subseteq A$。\n空集 $\\varnothing = \\{x \\mid x \\neq x\\}$；\n对任意集合 $A$ 恒有 $\\varnothing \\subseteq A$、$A \\subseteq A$。",
          "detail": "证 $\\varnothing \\subseteq A$：前件 $x \\in \\varnothing$ 恒假，故蕴含式 $x \\in \\varnothing \\to x \\in A$ 恒真。\n罗素悖论：构造 $T=\\{A \\mid A \\notin A\\}$ 会导致 $T \\in T \\iff T \\notin T$ 矛盾，故 $T$ 为真类而非集合。",
          "search_kw": "空集"
        },
        {
          "kind": "trap",
          "title": "隶属与包含易错辨析",
          "core": "$\\varnothing \\neq \\{\\varnothing\\}$，且 $\\varnothing \\notin \\varnothing$ 但 $\\varnothing \\subseteq \\varnothing$。\n对空集幂集：$2^\\varnothing = \\{\\varnothing\\}$，$2^{2^\\varnothing} = \\{\\varnothing, \\{\\varnothing\\}\\}$，故 $\\varnothing \\in 2^\\varnothing \\land \\varnothing \\subseteq 2^\\varnothing$。",
          "detail": "判别口诀：$x \\in S$ 看 $x$ 是否为 $S$ 的直接成员；\n$A \\subseteq S$ 看 $A$ 剥掉最外层花括号后的每个成员是否均属于 $S$。",
          "search_kw": "幂集"
        },
        {
          "kind": "def",
          "title": "幂集及其单调性",
          "core": "幂集 $\\mathcal{P}(A) = 2^A = \\{S \\mid S \\subseteq A\\}$，有限集基数 $|2^A| = 2^{|A|}$。\n单调等价：$A \\subseteq B \\iff 2^A \\subseteq 2^B$。",
          "detail": "$|2^X|=2^n$ 归纳骨架：取 $x_{k+1} \\in X$，不含 $x_{k+1}$ 的子集为 $\\mathcal{P}(X\\setminus\\{x_{k+1}\\})$ 共 $2^k$ 个，含 $x_{k+1}$ 的子集与之双射对应亦 $2^k$ 个，合计 $2^{k+1}$。\n逆向 $2^A \\subseteq 2^B \\implies A \\in 2^A \\subseteq 2^B \\implies A \\subseteq B$。",
          "search_kw": "幂集"
        },
        {
          "kind": "thm",
          "title": "集合交并差分配律",
          "core": "吸收等价：$A \\cup B = B \\iff A \\subseteq B \\iff A \\cap B = A$；\n差化补：$A \\setminus B = A \\cap B^c$。\n广义分配：$A \\cap \\bigcup_{\\xi\\in I} A_\\xi = \\bigcup_{\\xi\\in I}(A \\cap A_\\xi)$，$A \\cup \\bigcap_{\\xi\\in I} A_\\xi = \\bigcap_{\\xi\\in I}(A \\cup A_\\xi)$。\n差对交分配：$A \\cap (B \\setminus C) = (A \\cap B) \\setminus (A \\cap C)$。",
          "detail": "集合相等证明模板：用双向包含（左 $\\subseteq$ 右且右 $\\subseteq$ 左）或元素充要链（$x \\in \\text{左} \\iff \\cdots \\iff x \\in \\text{右}$）。",
          "search_kw": "分配律"
        },
        {
          "kind": "def",
          "title": "对称差与消去律",
          "core": "定义：$A \\triangle B = (A \\setminus B) \\cup (B \\setminus A) = (A \\cup B) \\setminus (A \\cap B)$。\n运算律：交换律、结合律、$A \\triangle \\varnothing = A$、$A \\triangle A = \\varnothing$（自逆元）、$A \\cap (B \\triangle C) = (A \\cap B) \\triangle (A \\cap C)$。",
          "detail": "消去律骨架：若 $A \\triangle B = A \\triangle C$，两边同时与 $A$ 作对称差，利用结合律与 $A \\triangle A = \\varnothing$ 即得 $B = C$。",
          "search_kw": "对称差"
        },
        {
          "kind": "def",
          "title": "笛卡尔积与闭包",
          "core": "笛卡尔积：$A \\times B = \\{(a,b) \\mid a \\in A, b \\in B\\}$，$|A \\times B| = |A| \\cdot |B|$。\n正闭包 $A^+ = \\bigcup_{n=1}^{\\infty} A^n$，克林闭包 $A^* = \\bigcup_{n=0}^{\\infty} A^n = A^0 \\cup A^+$。",
          "detail": "一般地 $A \\times B \\neq B \\times A$；\n只要 $A=\\varnothing$ 或 $B=\\varnothing$，就有 $A \\times B = \\varnothing$。",
          "search_kw": "笛卡尔积"
        },
        {
          "kind": "thm",
          "title": "容斥原理核心公式",
          "core": "全不具有性质 $p_i$：$\\left|\\bigcap_{i=1}^n A_i^c\\right| = |S| - \\sum_{i=1}^n |A_i| + \\sum_{1\\le i<j\\le n}|A_i \\cap A_j| - \\cdots + (-1)^n |A_1 \\cap \\cdots \\cap A_n|$。\n至少具有一种\n性质：$\\left|\\bigcup_{i=1}^n A_i\\right| = \\sum_{i=1}^n |A_i| - \\sum_{i<j}|A_i \\cap A_j| + \\cdots + (-1)^{n+1}|A_1 \\cap \\cdots \\cap A_n|$。",
          "detail": "",
          "search_kw": "容斥"
        },
        {
          "kind": "pattern",
          "title": "错排与欧拉函数",
          "core": "$n$ 元全错排数：$D_n = n!\\sum_{k=0}^n \\frac{(-1)^k}{k!} \\approx n!\\cdot e^{-1}$。\n欧拉函数（$n = \\prod_{i=1}^k p_i^{\\alpha_i}$）：$\\varphi(n) = n\\prod_{i=1}^k \\left(1 - \\frac{1}{p_i}\\right)$。",
          "detail": "错排证法：设 $A_k$ 为第 $k$ 位不动排列集，$|A_{i_1}\\cap\\cdots\\cap A_{i_r}|=(n-r)!$，代入容斥即得。\n欧拉函数证法：设 $A_i$ 为 $[1,n]$ 中 $p_i$ 的倍数集，$|A_{i_1}\\cap\\cdots\\cap A_{i_r}|=\\frac{n}{p_{i_1}\\cdots p_{i_r}}$，代入容斥并因式分解。",
          "search_kw": "欧拉"
        },
        {
          "kind": "trap",
          "title": "整除容斥与重集避坑",
          "core": "整除容斥同时被 $a,b$ 整除应除以 $\\operatorname{lcm}(a,b)$ 而非 $ab$（如同时被 $6,8$ 整除应除 $24$ 非 $48$）。\n受限重集 $r$-组合：用无限制组合数 $F(k,r)=\\binom{k+r-1}{r}$ 减去至少某类超限的容斥和。",
          "detail": "示例：求 $\\{4^*a, 3^*b, 4^*c, 5^*d\\}$ 的 $12$-组合，设 $A$ 为至少 $5$ 个 $a$（与余下取 $7$ 个双射，$|A|=F(4,7)$），同理算交集代入容斥得 $34$。",
          "search_kw": "容斥"
        }
      ],
      "cheatsheet": [
        {
          "label": "幂集基数与包含等价",
          "formula": "$|2^A| = 2^{|A|}, \\; A \\subseteq B \\iff 2^A \\subseteq 2^B$"
        },
        {
          "label": "并交包含等价律",
          "formula": "$A \\cup B = B \\iff A \\subseteq B \\iff A \\cap B = A$"
        },
        {
          "label": "差补转换与差交分配",
          "formula": "$A \\setminus B = A \\cap B^c$\n$A \\cap (B \\setminus C) = (A \\cap B) \\setminus (A \\cap C)$"
        },
        {
          "label": "广义并交分配律",
          "formula": "$A \\cap \\bigcup_{\\xi\\in I} A_\\xi = \\bigcup_{\\xi\\in I}(A \\cap A_\\xi)$\n$A \\cup \\bigcap_{\\xi\\in I} A_\\xi = \\bigcap_{\\xi\\in I}(A \\cup A_\\xi)$"
        },
        {
          "label": "对称差运算律",
          "formula": "$A \\triangle B = (A\\setminus B)\\cup(B\\setminus A)$\n$A\\triangle A = \\varnothing$\n$A\\cap(B\\triangle C)=(A\\cap B)\\triangle(A\\cap C)$"
        },
        {
          "label": "正闭包与克林闭包",
          "formula": "$A^+ = \\bigcup_{n=1}^{\\infty} A^n, \\; A^* = \\bigcup_{n=0}^{\\infty} A^n$"
        },
        {
          "label": "容斥原理（全不满足）",
          "formula": "$|\\bigcap_{i=1}^n A_i^c| = |S| + \\sum_{k=1}^n (-1)^k \\sum_{1\\le i_1<\\cdots<i_k\\le n} |A_{i_1}\\cap\\cdots\\cap A_{i_k}|$"
        },
        {
          "label": "全错排与欧拉函数",
          "formula": "$D_n = n!\\sum_{k=0}^n \\frac{(-1)^k}{k!}$\n$\\varphi(n) = n\\prod_{p \\mid n}\\left(1-\\frac{1}{p}\\right)$"
        }
      ]
    },
    {
      "chapter": 2,
      "title": "第2章 映射",
      "stage": 1,
      "exam_weight": "约 10%",
      "summary_line": "单满双射与计数、左右逆、抽屉Ramsey及置换群",
      "cards": [
        {
          "kind": "def",
          "title": "单射、满射与双射",
          "core": "映射 $f: X \\to Y$ 要求每元象存在且唯一。\n单射：$x_1 \\neq x_2 \\implies f(x_1) \\neq f(x_2)$；\n满射（$X$ 到 $Y$ 上）：$\\forall y \\in Y, \\exists x \\in X, f(x)=y$。\n双射：单射 $+$ 满射（一一对应，记 $X \\sim Y$）。",
          "detail": "空集 $\\varnothing$ 到任意集 $Y$ 有且仅有一个空映射。\n有穷集 $|X|=m, |Y|=n$：单射 $\\implies m \\le n$；\n满射 $\\implies m \\ge n$；\n双射 $\\implies m = n$。",
          "search_kw": "映射"
        },
        {
          "kind": "pattern",
          "title": "有穷集映射计数",
          "core": "设 $|X|=m, |Y|=n$：\n映射总数 $|Y^X| = n^m$；\n单射数 $A_n^m = \\frac{n!}{(n-m)!}$；\n双射数 $n!$（$m=n$）。\n满射数 $\\sum_{k=0}^{n-1} \\binom{n}{k}(-1)^k (n-k)^m$；\n$X \\to X$ 部分映射总数 $(1+n)^n$。",
          "detail": "满射计数骨架：设 $P_i$ 为 $y_i \\notin f(X)$ 的映射集，$|P_{i_1}\\cap\\cdots\\cap P_{i_k}|=(n-k)^m$，由容斥得 $|\\bigcap_{i=1}^n \\overline{P_i}|$。\n部分映射数 $\\sum_{k=0}^n \\binom{n}{k}n^k = (1+n)^n$。",
          "search_kw": "映射"
        },
        {
          "kind": "thm",
          "title": "象与原象运算性质",
          "core": "原象保持全部集合运算（$C,D \\subseteq Y$）：$f^{-1}(C \\star D) = f^{-1}(C) \\star f^{-1}(D)$（$\\star \\in \\{\\cup,\\cap,\\triangle,\\setminus\\}$），$f^{-1}(D^c)=(f^{-1}(D))^c$。\n象的包含关系（$A,B \\subseteq X$）：$f(A\\cup B)=f(A)\\cup f(B)$，$f(A\\cap B) \\subseteq f(A)\\cap f(B)$，$f(A\\setminus B) \\supseteq f(A)\\setminus f(B)$，$f(A\\triangle B) \\supseteq f(A)\\triangle f(B)$，$f(A^c) \\supseteq f(X)\\setminus f(A)$。",
          "detail": "常值映射\n反例：取 $f(x)\\equiv 0$，$A=\\{1\\}, B=\\{2\\}$，则 $f(A\\cap B)=\\varnothing \\subsetneq \\{0\\}=f(A)\\cap f(B)$ 且 $f(A\\setminus B)=\\{0\\} \\supsetneq \\varnothing = f(A)\\setminus f(B)$。$f$ 为单射时象对 $\\cap,\\setminus,\\triangle$ 亦取等。",
          "search_kw": "原象"
        },
        {
          "kind": "thm",
          "title": "映射合成与单满反推",
          "core": "合成 $(g\\circ f)(x) = g(f(x))$ 满足结合律；\n$f \\circ I_X = I_Y \\circ f = f$。\n正向：$f,g$ 均单/满/双射 $\\implies g\\circ f$ 单/满/双射。\n反推：$g\\circ f$ 单射 $\\implies f$ 单射；\n$g\\circ f$ 满射 $\\implies g$ 满射；\n$g\\circ f$ 满射且 $g$ 单射 $\\implies f$ 满射。",
          "detail": "反推骨架：\n(1) $f(x_1)=f(x_2) \\implies g(f(x_1))=g(f(x_2)) \\implies x_1=x_2$。\n(2) $\\forall z\\in Z, \\exists x, g(f(x))=z$，取 $y=f(x)$ 即得 $g$ 满射。\n(3) 反证：若 $\\exists y_0 \\notin f(X)$，则 $g(y_0)$ 必有某 $g(f(x_0))=g(y_0)$ 且 $f(x_0)\\neq y_0$，与 $g$ 单射矛盾。",
          "search_kw": "合成"
        },
        {
          "kind": "thm",
          "title": "可逆与左右逆条件",
          "core": "$f$ 可逆（$g\\circ f=I_X \\land f\\circ g=I_Y$）$\\iff f$ 是双射；\n逆映射唯一且 $(g\\circ f)^{-1}=f^{-1}\\circ g^{-1}$（穿脱原则）。\n$f$ 左可逆（$\\exists g, g\\circ f=I_X$）$\\iff f$ 是单射。\n$f$ 右可逆（$\\exists g, f\\circ g=I_Y$）$\\iff f$ 是满射。",
          "detail": "单射 $\\implies$ 左可逆：在 $f(X)$ 上令 $g(y)$ 取唯一原象 $x$，在 $Y\\setminus f(X)$ 上任取 $X$ 中元赋值即可。\n满射 $\\implies$ 右可逆：对每个 $y\\in Y$ 在非空原象集 $f^{-1}(y)$ 中任选一元素作 $g(y)$。",
          "search_kw": "可逆"
        },
        {
          "kind": "pattern",
          "title": "抽屉与序列单调定理",
          "core": "加强抽屉原理：$\\left(\\sum_{i=1}^n (q_i-1)\\right)+1$ 球入 $n$ 盒，必有第 $i$ 盒 $\\ge q_i$ 球。\n平均原理：$\\frac{1}{r}\\sum_{i=1}^r m_i > k-1 \\implies \\exists m_i \\ge k$。\nErdős-Szekeres：$mn+1$ 个数必含长 $m+1$ 递增或长 $n+1$ 递减子列。",
          "detail": "Erdős-Szekeres 构造单射骨架：记以 $a_i$ 开头的最长增、减子列长为 $(\\ell_i^+, \\ell_i^-)$。\n若均 $\\le m,n$，则映射 $a_i \\mapsto (\\ell_i^+, \\ell_i^-)$ 映入 $[1,m]\\times[1,n]$（$mn$ 个点），且因 $a_i\\neq a_j$ 必使至少一维严格增加而为单射，与 $mn+1 > mn$ 矛盾。",
          "search_kw": "抽屉"
        },
        {
          "kind": "pattern",
          "title": "Ramsey数基础",
          "core": "$R(p,q)$ 为使红蓝 $2$-着色 $K_n$ 必含红 $K_p$ 或蓝 $K_q$ 的最小 $n$。\n常用值：$R(3,3)=6$，$R(4,3)=9$，$R(a,2)=a$，$R(a,b)=R(b,a)$。\n上界：$R(a,b) \\le R(a-1,b) + R(a,b-1)$（两项皆偶则严格 $<$）。",
          "detail": "$R(3,3)=6$：任取点 $p$，其余 $5$ 点分入红邻域 $F$ 与蓝邻域 $S$，必有一侧 $\\ge 3$ 点；\n若 $|F|\\ge 3$，内部有红边成红 $K_3$，全蓝成蓝 $K_3$。$R(4,3)=9$：若 $K_9$ 每点红度皆 $5$，总红边 $9\\times 5/2$ 非整数矛盾，故存在点红度 $\\ge 6$（用 $R(3,3)=6$）或蓝度 $\\ge 4$。",
          "search_kw": "Ramsey"
        },
        {
          "kind": "thm",
          "title": "置换轮换与奇偶对半",
          "core": "任一 $\\sigma \\in S_n$ 唯一表为不相交轮换之积；\n$k$-轮换拆为对换：$(i_1\\;i_2\\;\\cdots\\;i_k) = (i_1\\;i_2)(i_1\\;i_3)\\cdots(i_1\\;i_k)$。\n对换个数奇偶性唯一；\n奇置换集 $A$ 与偶置换集 $B$ 等势，$|A| = |B| = \\frac{n!}{2}$。",
          "detail": "奇偶置换各占 $n!/2$ 证明骨架：1. 取奇置换 $\\sigma \\in A$，构造左陪集 $\\sigma A = \\{\\sigma\\tau \\mid \\tau \\in A\\}$；\n2. 单射性：$\\sigma\\tau = \\sigma\\tau' \\implies \\tau = \\tau'$（左乘 $\\sigma^{-1}$），故 $|\\sigma A| = |A|$；\n3. 奇置换乘奇置换为偶置换，故 $\\sigma A \\subseteq B$ 得 $|A| \\le |B|$；\n4. 同理 $\\sigma B \\subseteq A$ 得 $|B| \\le |A|$，从而 $|A|=|B|=n!/2$。",
          "search_kw": "置换"
        },
        {
          "kind": "def",
          "title": "特殊元与特征函数同构",
          "core": "$|X|=n$ 上二元运算共 $n^{n^2}$ 个；\n若同时有左、右单位元 $e_l, e_r$，则 $e_l = e_l\\circ e_r = e_r$。\n特征函数 $\\chi_A: X \\to \\{0,1\\}$ 建立同构 $(2^X,\\cup,\\cap,^c) \\cong (\\mathrm{Ch}(X),\\vee,\\wedge,^c)$，运算为 $(\\chi\\vee\\chi')(x)=\\chi+\\chi'-\\chi\\chi'$，$(\\chi\\wedge\\chi')(x)=\\chi\\chi'$，$\\chi^c(x)=1-\\chi(x)$。",
          "detail": "群定义：非空集配结合律二元运算、单位元、逆元（第一公理化只需结合律 + 左单位元 + 左逆元）。\n同态要求 $\\phi(x_1+x_2)=\\phi(x_1)\\circ\\phi(x_2)$，双射同态即同构。",
          "search_kw": "特征函数"
        },
        {
          "kind": "thm",
          "title": "轨道稳定子与Polya",
          "core": "循环格式 $(1)^{c_1}(2)^{c_2}\\cdots(n)^{c_n}$ 共轭类大小：$\\frac{n!}{\\prod_{k=1}^n c_k!\\cdot k^{c_k}}$。\n轨道-稳定子\n定理：$|G| = |Z_k|\\cdot |E_k|$（$Z_k=\\mathrm{stab}(k)$，$E_k=\\{g(k)\\mid g\\in G\\}$）。\nBurnside 引理：$l = \\frac{1}{|G|}\\sum_{g\\in G} c_1(g)$；\nPólya 定理（$m$ 色）：$l = \\frac{1}{|G|}\\sum_{g\\in G} m^{c(g)}$。",
          "detail": "轨道-稳定子证法：设 $E_k=\\{a_1,\\dots,a_t\\}$ 并取 $p_j(k)=a_j$，则右陪集 $G_j=Z_k p_j$ 两两不交、并集为 $G$ 且皆与 $Z_k$ 等势，故 $|G|=t|Z_k|$。$c_1(g)$ 为 $1$-循环数，$c(g)$ 为总循环数。",
          "search_kw": "Polya"
        },
        {
          "kind": "trap",
          "title": "双射迭代反证避坑",
          "core": "若仅知 $\\varphi: A \\to A$ 为双射且 $\\varphi(a_1) = a_j$，只能推出 $\\varphi^{-1}(a_j) = a_1$，切勿误写 $\\varphi(a_j) = a_1$（除非 $\\varphi^2 = I_A$）。\n有穷自动机五元组：$M = (Q, \\Sigma, \\delta, q_0, F)$，$\\delta: Q\\times\\Sigma \\to Q$，$\\delta^*: Q\\times\\Sigma^* \\to Q$。",
          "detail": "对应教材双射单调例题勘误：在 $a_1+\\varphi(a_1)<\\cdots<a_n+\\varphi(a_n)$ 证明中，由 $\\varphi(a_1)=a_j$ 直接令 $a_j+\\varphi(a_j)=a_1+a_j$ 缺乏依据；\n应区分 $\\varphi^{-1}$ 与 $\\varphi$。",
          "search_kw": "双射"
        }
      ],
      "cheatsheet": [
        {
          "label": "有穷集映射计数",
          "formula": "$|Y^X|=n^m$\n$\\text{单射 } A_n^m$\n$\\text{双射 } n!$\n$\\text{满射 } \\sum_{k=0}^{n-1}\\binom{n}{k}(-1)^k(n-k)^m$"
        },
        {
          "label": "原象保持一切运算",
          "formula": "$f^{-1}(C\\star D)=f^{-1}(C)\\star f^{-1}(D)\\;(\\star\\in\\{\\cup,\\cap,\\triangle,\\setminus\\})$\n$f^{-1}(D^c)=(f^{-1}(D))^c$"
        },
        {
          "label": "象的包含方向",
          "formula": "$f(A\\cup B)=f(A)\\cup f(B)$\n$f(A\\cap B)\\subseteq f(A)\\cap f(B)$\n$f(A\\setminus B)\\supseteq f(A)\\setminus f(B)$"
        },
        {
          "label": "合成单满反推",
          "formula": "$g\\circ f\\text{ 单}\\implies f\\text{ 单}$\n$g\\circ f\\text{ 满}\\implies g\\text{ 满}$\n$(g\\circ f\\text{ 满}\\land g\\text{ 单})\\implies f\\text{ 满}$"
        },
        {
          "label": "可逆与左右逆条件",
          "formula": "$\\text{可逆}\\iff\\text{双射}$\n$\\text{左可逆}\\iff\\text{单射}$\n$\\text{右可逆}\\iff\\text{满射}$\n$(g\\circ f)^{-1}=f^{-1}\\circ g^{-1}$"
        },
        {
          "label": "加强抽屉原理",
          "formula": "$\\sum_{i=1}^n(q_i-1)+1 \\text{ 球入 } n \\text{ 盒} \\implies \\exists i\\text{ 盒}\\ge q_i\\text{ 球}$"
        },
        {
          "label": "轮换拆对换与奇偶群",
          "formula": "$(i_1\\cdots i_k)=(i_1i_2)(i_1i_3)\\cdots(i_1i_k)$\n$|A_n|=|\\text{奇置换}|=\\frac{n!}{2}$"
        },
        {
          "label": "特征函数代数同构",
          "formula": "$(2^X,\\cup,\\cap,^c)\\cong(\\mathrm{Ch}(X),\\vee,\\wedge,^c)$\n$\\chi\\vee\\chi'=\\chi+\\chi'-\\chi\\chi'$"
        },
        {
          "label": "轨道稳定子与Polya",
          "formula": "$|G|=|Z_k|\\cdot|E_k|$\n$l=\\frac{1}{|G|}\\sum_{g\\in G}c_1(g)=\\frac{1}{|G|}\\sum_{g\\in G}m^{c(g)}$"
        }
      ]
    },
    {
      "chapter": 3,
      "title": "第3章 关系",
      "stage": 1,
      "exam_weight": "约 18%",
      "summary_line": "关系运算与闭包、等价划分商集分解及偏序结构",
      "cards": [
        {
          "kind": "def",
          "title": "二元关系的5种性质与代数刻画",
          "core": "设 $R\\subseteq X\\times X$：\n- 自反：$\\forall x\\in X, (x,x)\\in R \\iff I_X\\subseteq R$\n- 反自反：$\\forall x\\in X, (x,x)\\notin R \\iff R\\cap I_X=\\varnothing$\n- 对称：$\\forall x,y, xRy\\to yRx \\iff R=R^{-1}$\n- 反对称：$\\forall x,y, xRy\\land yRx\\to x=y \\iff R\\cap R^{-1}\\subseteq I_X$\n- 传递：$\\forall x,y,z, xRy\\land yRz\\to xRz \\iff R^2\\subseteq R$",
          "detail": "推论：$R$ 同时对称且反对称 $\\iff R\\subseteq I_X$。\n空关系 $\\varnothing$ 在非空集上满足反自反、对称、反对称、传递，但不自反；\n在空集上全满足。",
          "search_kw": "反对称"
        },
        {
          "kind": "pattern",
          "title": "有限集上特殊关系的计数公式",
          "core": "设 $|X|=n$，关系总数 $2^{n^2}$：\n- 自反 / 反自反：$2^{n^2-n}$\n- 对称：$2^{n(n+1)/2}$；\n反对称：$2^n \\cdot 3^{n(n-1)/2}$\n- 自反且对称：$2^{n(n-1)/2}$；\n对称且反对称：$2^n$\n- 等价关系个数：Bell 数 $B_n$（$B_0=B_1=1, B_2=2, B_3=5, B_4=15$）",
          "detail": "矩阵主对角线 $n$ 位，非对角线 $n(n-1)/2$ 对共轭位置 $(i,j),(j,i)$：对称时每对有 $(0,0),(1,1)$ 共 2 种选法；\n反对称时每对有 $(0,0),(1,0),(0,1)$ 共 3 种选法，对角线 $n$ 位任意取 2 种，故得 $2^n\\cdot 3^{n(n-1)/2}$。",
          "search_kw": "对称"
        },
        {
          "kind": "thm",
          "title": "关系合成、逆关系与布尔矩阵同构",
          "core": "- 逆与合成：$(R\\circ S)^{-1}=S^{-1}\\circ R^{-1}$，$(R\\circ S)\\circ T=R\\circ(S\\circ T)$\n- 分配律：$R\\circ(S\\cup T)=(R\\circ S)\\cup(R\\circ T)$；\n$R\\circ(S\\cap T)\\subseteq(R\\circ S)\\cap(R\\circ T)$（一般不等）\n- 代数同构：$(\\{\\text{关系}\\},\\cup,\\cap,\\circ)\\cong(\\mathcal{B}_{n\\times n},\\lor,\\land,\\circ)$，其中 $(A\\circ B)_{ij}=\\bigvee_{k=1}^n(a_{ik}\\land b_{kj})$",
          "detail": "关系幂满足 $R^0=I_X$，$R^{n+1}=R^n\\circ R$，$R^m\\circ R^n=R^{m+n}$，$(R^m)^n=R^{mn}$。",
          "search_kw": "关系合成"
        },
        {
          "kind": "trap",
          "title": "关系幂的重复上界勘误",
          "core": "设 $|X|=n$，$R\\subseteq X\\times X$，不存在普遍上界 $t\\le n^2$ 使 $R^s=R^t$。\n- 正确上界：存在 $0\\le s<t\\le 2^{n^2}$ 使得 $R^s=R^t$（因 $X$ 上共有 $2^{n^2}$ 个不同关系，由鸽巢原理即得）。",
          "detail": "反例：取 $n=19$ 上由长度 $3,4,5,7$ 的不相交循环构成的置换，$R^k=I_X$ 的最小正周期为 $\\mathrm{lcm}(3,4,5,7)=420 > 19^2=361$。",
          "search_kw": "关系幂"
        },
        {
          "kind": "thm",
          "title": "关系闭包与Warshall算法",
          "core": "- 基本闭包：$r(R)=R^0\\cup R$，$s(R)=R\\cup R^{-1}$，且 $r(s(R))=s(r(R))$\n- 传递闭包：$R^+=\\bigcap_{R\\subseteq R',R'\\text{传递}} R'=\\bigcup_{n=1}^{\\infty} R^n$；\n当 $|X|=n$ 时 $R^+=\\bigcup_{i=1}^n R^i$\n- 自反传递与等价闭包：$R^*=R^0\\cup R^+$，$e(R)=(R\\cup R^{-1})^*$\n- Warshall ($O(n^3)$)：$W^{(0)}=M_R$，对 $k=1\\to n$ 迭代 $W^{(k)}_{ij}=W^{(k-1)}_{ij}\\lor(W^{(k-1)}_{ik}\\land W^{(k-1)}_{kj})$，得 $W^{(n)}=M_{R^+}$",
          "detail": "有限集 $R^+=\\bigcup_{i=1}^n R^i$ 证明要点：若 $(x,y)\\in R^m$ ($m>n$)，路径共 $m+1>n+1$ 个点，由鸽巢原理必含环，删环后路径长度严格缩短至 $\\le n$。",
          "search_kw": "传递闭包"
        },
        {
          "kind": "thm",
          "title": "等价关系、商集与划分的一一对应",
          "core": "- 等价关系：自反、对称、传递；\n等价类 $[x]=\\{y\\in X\\mid x\\cong y\\}$\n- 等价类\n性质：任二等价类 $[x]=[y]$ 或 $[x]\\cap[y]=\\varnothing$\n- 一一对应：$X$ 上的等价关系集 $\\xi$ 与 $X$ 的划分集 $\\mathscr{D}$ 对等（$R\\mapsto X/\\!R$，逆映射 $\\mathscr{A}\\mapsto\\bigcup_{A\\in\\mathscr{A}}(A\\times A)$）",
          "detail": "验证划分构造的关系 $R_{\\mathscr{A}}=\\bigcup_{A\\in\\mathscr{A}}(A\\times A)$：由 $\\bigcup A=X$ 得自反；\n由 $A\\times A$ 对称得对称；\n若 $(x,y),(y,z)\\in R_{\\mathscr{A}}$，因块两两不交故 $x,y,z$ 必属同一块 $A$，从而传递。",
          "search_kw": "商集"
        },
        {
          "kind": "pattern",
          "title": "映射分解定理与相容关系判别",
          "core": "设 $f:X\\to Y$：\n- 核关系：$a\\ker f\\, b\\iff f(a)=f(b)$；\n自然映射 $\\gamma:X\\to X/\\!\\cong, x\\mapsto[x]$（必满射）\n- 分解\n定理：$f=\\bar{f}\\circ\\gamma$，其中 $\\bar{f}:X/\\!\\ker f\\to Y,\\ \\bar{f}([x])=f(x)$ 为单射\n- 相容条件：$\\cong$ 与 $f$ 相容（$a\\cong b\\implies f(a)=f(b)$）$\\iff\\ \\cong\\,\\subseteq\\ker f$；\n商映射 $\\bar{f}$ 为单射 $\\iff\\ \\cong\\,=\\ker f$",
          "detail": "相容性保证了 $\\bar{f}([x])=f(x)$ 良定义（不依赖代表元选取）。\n当 $f$ 为满射时，$\\bar{f}:X/\\!\\ker f\\to Y$ 为双射。",
          "search_kw": "自然映射"
        },
        {
          "kind": "def",
          "title": "偏序、覆盖与Hasse图画法",
          "core": "- 偏序 $\\langle A,\\preccurlyeq\\rangle$：自反、反对称、传递；\n全序：$\\forall x,y\\in A, x\\preccurlyeq y\\lor y\\preccurlyeq x$\n- 覆盖：$y$ 覆盖 $x\\iff x\\prec y$ 且 $\\nexists z\\in A$ 使 $x\\prec z\\prec y$\n- Hasse 图规则：下小上大、省去自环、省去传递边、仅在覆盖关系间连无向线段",
          "detail": "由 Hasse 图还原关系 $R$：必须补回全部自环 $I_A$ 以及所有沿线段严格向上可达的传递序偶。",
          "search_kw": "偏序"
        },
        {
          "kind": "trap",
          "title": "极值元、最值元与上下确界辨析",
          "core": "设 $B\\subseteq A$：\n- 最小/最大元 $y\\in B$：$\\forall x\\in B$ 均与 $y$ 可比且 $y\\preccurlyeq x$ / $x\\preccurlyeq y$（存在必唯一）\n- 极小/极大元 $y\\in B$：$B$ 中无严格更小/更大元（有限非空集必存在，孤立点兼为极小与极大）\n- 上/下确界：$\\sup B$ 为 $B$ 上界集的最小元，$\\inf B$ 为 $B$ 下界集的最大元（未必在 $B$ 中，未必存在）",
          "detail": "易错：$B$ 的最小元一定是 $\\inf B$，但 $\\inf B$ 未必是 $B$ 的最小元（可能不在 $B$ 内）；\n有限集中若只有唯一极小元，则它必是最小元，但在无限集中不一定成立！",
          "search_kw": "极大元"
        },
        {
          "kind": "pattern",
          "title": "自反传递关系构造商集偏序模板",
          "core": "设 $R\\subseteq X\\times X$ 自反且传递（拟序），构造偏序三步走：\n1. 定义 $x\\sim y\\iff xRy\\land yRx$，证 $\\sim$ 为 $X$ 上等价关系\n2. 在商集 $X/\\!\\sim$ 上定义 $[x]\\preccurlyeq[y]\\iff xRy$\n3. 先证良定义（代表元无关），再证 $\\preccurlyeq$ 满足自反、反对称、传递",
          "detail": "良定义骨架：若 $[x]=[x'], [y]=[y']$，则 $x'\\sim x\\implies x'Rx$ 且 $y\\sim y'\\implies yRy'$；\n由 $xRy$ 及 $R$ 传递得 $x'Ry'$（反向同理），故与代表元无关。\n反对称骨架：$[x]\\preccurlyeq[y]\\land[y]\\preccurlyeq[x]\\implies xRy\\land yRx\\implies x\\sim y\\implies [x]=[y]$。",
          "search_kw": "商集偏序"
        },
        {
          "kind": "thm",
          "title": "链、反链与Dilworth定理",
          "core": "- 链：全序子集；\n反链：任意两不同元均不可比的子集\n- Dilworth\n定理：有限偏序集最小链划分数 $=$ 最大反链长度\n- Mirsky\n定理：有限偏序集最小反链划分数 $=$ 最大链长度\n- Sperner\n定理：$\\langle P(X),\\subseteq\\rangle$（$|X|=n$）中最大反链长为 $\\binom{n}{\\lfloor n/2\\rfloor}$",
          "detail": "偏序集常用结论：若偏序集大小 $|A|>rs$，则必存在长度 $>r$ 的链或长度 $>s$ 的反链（Erdos-Szekeres 推论）。",
          "search_kw": "反链"
        }
      ],
      "cheatsheet": [
        {
          "label": "五性质等价式",
          "formula": "$I_X\\subseteq R\\;|\\;R\\cap I_X=\\varnothing\\;|\\;R=R^{-1}\\;|\\;R\\cap R^{-1}\\subseteq I_X\\;|\\;R^2\\subseteq R$"
        },
        {
          "label": "特殊关系计数",
          "formula": "自/反自反 $2^{n^2-n}$，对称 $2^{n(n+1)/2}$，反对称 $2^n 3^{n(n-1)/2}$"
        },
        {
          "label": "合成与逆",
          "formula": "$(R\\circ S)^{-1}=S^{-1}\\circ R^{-1}$\n$R\\circ(S\\cap T)\\subseteq(R\\circ S)\\cap(R\\circ T)$"
        },
        {
          "label": "幂重复上界",
          "formula": "$\\exists\\,0\\le s<t\\le 2^{n^2},\\;R^s=R^t$（$t\\le n^2$ 不成立）"
        },
        {
          "label": "闭包公式",
          "formula": "$r(s(R))=s(r(R))$\n$R^+=\\bigcup_{i=1}^n R^i\\ (|X|=n)$\n$e(R)=(R\\cup R^{-1})^*$"
        },
        {
          "label": "Warshall 递推",
          "formula": "$W^{(k)}_{ij}=W^{(k-1)}_{ij}\\lor(W^{(k-1)}_{ik}\\land W^{(k-1)}_{kj})$\n$W^{(n)}=M_{R^+}$"
        },
        {
          "label": "映射分解",
          "formula": "$f=\\bar{f}\\circ\\gamma,\\; \\bar{f}([x])=f(x)$ 良定义 $\\iff\\ \\cong\\,\\subseteq\\ker f$，单射 $\\iff\\ \\cong\\,=\\ker f$"
        },
        {
          "label": "商集偏序",
          "formula": "$R$ 自反传递，$x\\sim y\\iff xRy\\land yRx$，$[x]\\preccurlyeq[y]\\iff xRy$"
        },
        {
          "label": "链与反链",
          "formula": "$\\min\\text{链覆盖}=\\max\\text{反链}$ (Dilworth)，$\\min\\text{反链覆盖}=\\max\\text{链}$ (Mirsky)"
        }
      ]
    },
    {
      "chapter": 4,
      "title": "第4章 无穷集合及其基数",
      "stage": 1,
      "exam_weight": "约 8%",
      "summary_line": "可数集与连续统、对角线证法、基数运算及CB定理",
      "cards": [
        {
          "kind": "def",
          "title": "可数集的定义与核心性质",
          "core": "- 定义：$X$ 为可数集（可列集）$\\iff X\\sim\\mathbb{N}\\iff$ 元素可排成无重无限序列\n- 子集\n性质：任一无限集必含可数子集；\n可数集的任一无限子集仍可数\n- 并集\n性质：有限个可数集并可数；\n可数个有限集并至多可数；\n可数个两两不相交可数集并仍可数",
          "detail": "常用\n推论：若 $A$ 可数、$B$ 有限，则 $A\\setminus B$ 与 $A\\cup B$ 均可数；\n有理数集 $\\mathbb{Q}$ 可拆为可数个可数集之并，故 $\\mathbb{Q}$ 可数。",
          "search_kw": "可数集"
        },
        {
          "kind": "pattern",
          "title": "Cantor对角线法证不可数模板",
          "core": "证 $[0,1]$ 不可数四步：\n1. 约定小数不以全 $9$ 结尾（避免 $0.999\\dots=1.000\\dots$ 不唯一）\n2. 反设 $[0,1]$ 可数，枚举为 $a_i=0.a_{i1}a_{i2}\\dots\\ (i\\ge 1)$\n3. 构造 $b=0.b_1b_2\\dots$，其中 $b_i=1$（若 $a_{ii}\\ne 1$），$b_i=0$（若 $a_{ii}=1$）\n4. $b\\in[0,1]$ 且无全 $9$ 尾，但 $\\forall i, b\\ne a_i$（第 $i$ 位不同），矛盾",
          "detail": "注意：构造 $b_i$ 时避开取 $9$ 或 $0$（如取 $1$ 和 $2$ 更稳妥），可彻底规避末位全 $9$ 或全 $0$ 的合法性质疑。",
          "search_kw": "对角线"
        },
        {
          "kind": "thm",
          "title": "连续统c的常见等价集合",
          "core": "基数为 $c=|[0,1]|$ 的集合（连续统）：\n- 任意非退化区间 $[a,b], (a,b)$、实数集 $\\mathbb{R}$、无理数集 $\\mathbb{R}\\setminus\\mathbb{Q}$、超越数集\n- $0\\text{-}1$ 无限序列集 $\\{0,1\\}^{\\mathbb{N}}$、可数集幂集 $2^{\\mathbb{N}}$\n- 自然数无限序列集 $\\mathbb{N}^{\\mathbb{N}}$、平面 $\\mathbb{R}^2$ 及空间 $\\mathbb{R}^n$ 点集\n- 有限个或可数个两两不相交连续统的并仍为连续统",
          "detail": "并集证明骨架：取 $[0,1]$ 分点 $0=p_0<p_1<\\dots<1$（可数并要求 $\\lim p_n=1$），分段建立双射 $[p_{i-1},p_i)\\sim A_i$。",
          "search_kw": "连续统"
        },
        {
          "kind": "thm",
          "title": "Cantor定理与无穷基数序列",
          "core": "- Cantor\n定理：对任意集合 $M$，均有 $|M|<|2^M|$\n- 严格递增无穷基数链：令 $\\aleph_0=|\\mathbb{N}|$，$\\aleph_{n+1}=2^{\\aleph_n}$，则 $\\aleph_0<\\aleph_1<\\aleph_2<\\dots$\n- 连续统假设（CH）：不存在集合 $\\tilde{A}$ 满足 $\\aleph_0<|\\tilde{A}|<c$（即 $\\aleph_1=c$）",
          "detail": "Cantor 定理证明骨架：单射 $x\\mapsto\\{x\\}$ 得 $|M|\\le|2^M|$；\n反设存在双射 $\\varphi:M\\to 2^M$，令 $T=\\{x\\in M\\mid x\\notin\\varphi(x)\\}=\\varphi(m)$，则 $m\\in T\\iff m\\notin\\varphi(m)=T$，矛盾。",
          "search_kw": "Cantor"
        },
        {
          "kind": "thm",
          "title": "可数基数a与连续统c的算术律",
          "core": "设 $a=|\\mathbb{N}|=\\aleph_0$，$c=|[0,1]|=|\\mathbb{R}|$，$n\\in\\mathbb{N}^+$：\n- 加法：$n+a=a+a=a$；\n$n+c=a+c=c+c=c$\n- 乘法：$n\\cdot a=a\\cdot a=a$；\n$n\\cdot c=a\\cdot c=c\\cdot c=c$\n- 幂运算：$2^a=(2^a)^a=a^a=c$；\n$c^c=2^c$",
          "detail": "注意 $a^a=2^a=c$ 证明思路：先证严格递增自然数序列集 $T\\sim\\{0,1\\}^{\\mathbb{N}}\\sim[0,1]$，再由差分 $n_1=i_1, n_k=i_k-i_{k-1}$ 建 $T$ 到 $\\mathbb{N}^{\\mathbb{N}}$ 的双射。",
          "search_kw": "基数"
        },
        {
          "kind": "pattern",
          "title": "c^c = 2^c 的标准构造证明",
          "core": "记 $F=\\{f\\mid f:[0,1]\\to\\mathbb{R}\\}$，则 $|F|=c^c$，$|2^{[0,1]}|=2^c$：\n1. 单射 $\\psi:2^{[0,1]}\\to F$：令 $\\psi(E)=\\chi_E$（特征函数），得 $2^c\\le c^c$\n2. 单射 $\\varphi:F\\to 2^{[0,1]\\times\\mathbb{R}}$：令 $\\varphi(f)=\\{(x,f(x))\\mid x\\in[0,1]\\}$，得 $c^c\\le 2^{c\\cdot c}=2^c$\n3. 由 Cantor-Bernstein 定理得 $c^c=2^c$",
          "detail": "关键转化在于把函数 $f$ 视作 $[0,1]\\times\\mathbb{R}$ 的子集（即函数图像），不同函数必有不同图像，故 $\\varphi$ 为单射；\n再用 $c\\cdot c=c$ 收口。",
          "search_kw": "2^c"
        },
        {
          "kind": "pattern",
          "title": "C-B定理与双向单射证明模板",
          "core": "- Cantor-Bernstein\n定理：若存在单射 $f:A\\to B$ 与 $g:B\\to A$，则存在双射 $h:A\\to B$\n- 证明集合等势通法：不必硬凑双射，只需双向构造单射 $A\\hookrightarrow B$ 与 $B\\hookrightarrow A$ 即可直接收工",
          "detail": "C-B 构造骨架：定义单调算子 $\\varphi(E)=A\\setminus g(B\\setminus f(E))$，取不动点 $D=\\bigcup\\{E\\subseteq A\\mid E\\subseteq\\varphi(E)\\}$ 使 $A\\setminus D=g(B\\setminus f(D))$，分段取 $h(x)=f(x)$ ($x\\in D$) 或 $g^{-1}(x)$ ($x\\in A\\setminus D$)。",
          "search_kw": "Bernstein"
        },
        {
          "kind": "trap",
          "title": "无穷基数比较的常见误区",
          "core": "- 无限集可以与自己的真子集等势（如 $\\mathbb{N}\\sim 2\\mathbb{N}$，$[0,1]\\sim(0,1)$），$\\subsetneq$ 不代表基数严格更小\n- 严格小于 $\\alpha<\\beta$ 必须同时满足：存在单射 $A\\to B$ 且不存在双射 $A\\to B$（不能仅凭“$A$ 与 $B$ 的真子集等势”）\n- 连续统减去可数集仍为连续统（如 $\\mathbb{R}\\setminus\\mathbb{Q}\\sim\\mathbb{R}$），但 $a^a=c$ 而非 $a$",
          "detail": "判别集合等势优先利用 C-B 定理与已知等势链：$a=|\\mathbb{N}|=|\\mathbb{Z}|=|\\mathbb{Q}|$，$c=|[0,1]|=|\\mathbb{R}|=|\\mathbb{R}^n|=|2^{\\mathbb{N}}|=|\\mathbb{N}^{\\mathbb{N}}|$。",
          "search_kw": "对等"
        }
      ],
      "cheatsheet": [
        {
          "label": "可数集闭性",
          "formula": "$无限子集可数；有限并可数；可数个有限集并至多可数；可数个可数集并可数$"
        },
        {
          "label": "对角线构造",
          "formula": "$b=0.b_1b_2\\dots,\\; b_i=1\\;(a_{ii}\\ne 1)\\text{ 或 }2\\;(a_{ii}=1)$"
        },
        {
          "label": "连续统家族",
          "formula": "$|[a,b]|=|\\mathbb{R}|=|\\mathbb{R}\\setminus\\mathbb{Q}|=|\\{0,1\\}^{\\mathbb{N}}|=|2^{\\mathbb{N}}|=|\\mathbb{N}^{\\mathbb{N}}|=|\\mathbb{R}^n|=c$"
        },
        {
          "label": "Cantor 定理",
          "formula": "$\\forall M,\\;|M|<|2^M|,\\; T=\\{x\\in M\\mid x\\notin\\varphi(x)\\}$"
        },
        {
          "label": "基数加乘法",
          "formula": "$a+a=a,\\;a\\cdot a=a,\\;a+c=c,\\;a\\cdot c=c,\\;c+c=c,\\;c\\cdot c=c$"
        },
        {
          "label": "基数幂运算",
          "formula": "$2^a=c,\\;(2^a)^a=c,\\;a^a=2^a=c,\\;c^c=2^c$"
        },
        {
          "label": "C-B 定理",
          "formula": "$\\exists$ 单射 $f:A\\to B,g:B\\to A \\implies \\exists$ 双射 $h:A\\to B$"
        },
        {
          "label": "无穷基数链",
          "formula": "$\\aleph_0<\\aleph_1=2^{\\aleph_0}<\\aleph_2=2^{\\aleph_1}<\\dots$（CH：$c=\\aleph_1$）"
        }
      ]
    },
    {
      "chapter": 5,
      "title": "第5章 逻辑演算",
      "stage": 3,
      "exam_weight": "约 20%",
      "summary_line": "语义等值与主范式打底，PC与FC形式推演破题。",
      "cards": [
        {
          "kind": "def",
          "title": "指派、解释与逻辑推演",
          "core": "命题公式指派 $\\alpha: P_A\\to\\{0,1\\}$（共 $2^n$ 个）；\n语义递归 $\\alpha(\\neg B)=1-\\alpha(B)$，$\\alpha(B\\to C)=1-\\alpha(B)+\\alpha(B)\\alpha(C)$。\n谓词解释 $I=(D,C,\\alpha,\\mathcal{F},\\delta_f,\\mathcal{P},\\delta_p,V,\\sigma)$（$D\\neq\\varnothing$）。\n逻辑蕴涵 $A\\Rightarrow B \\iff A\\to B$ 永真；\n逻辑等价 $A\\Leftrightarrow B \\iff A\\Rightarrow B\\land B\\Rightarrow A$。",
          "detail": "区分语义与语法：$\\Rightarrow,\\Leftrightarrow$ 是语义真值关系（对一切指派/解释验证）；\n$\\vdash$ 是语法推演（系统内从公理与前提按规则推出）。\n代入防捕获：仅当项 $t$ 不含 $A$ 中约束变元时，$t$ 对自由变元 $v$ 可代入（记为 $A_t^v$）。",
          "search_kw": "指派"
        },
        {
          "kind": "thm",
          "title": "核心等值式与量词辖域律",
          "core": "命题等值：$A\\to B\\Leftrightarrow\\neg A\\lor B\\Leftrightarrow\\neg B\\to\\neg A$；\n$\\neg(A\\to B)\\Leftrightarrow A\\land\\neg B$；\n输出律 $A\\to(B\\to C)\\Leftrightarrow(A\\land B)\\to C$；\n吸收律 $A\\lor(A\\land B)\\Leftrightarrow A$。\n量词辖域（$B$ 不含 $x$）：$\\forall x(P\\to B)\\Leftrightarrow\\exists x P\\to B$，$\\exists x(P\\to B)\\Leftrightarrow\\forall x P\\to B$，$\\forall/\\exists x(B\\to P)\\Leftrightarrow B\\to\\forall/\\exists x P$。",
          "detail": "量词分配律：$\\forall x(P\\land Q)\\Leftrightarrow\\forall x P\\land\\forall x Q$，$\\exists x(P\\lor Q)\\Leftrightarrow\\exists x P\\lor\\exists x Q$（$\\forall$ 对 $\\lor$、$\\exists$ 对 $\\land$ 不可分配）；\n$\\exists x(P\\to Q)\\Leftrightarrow\\forall x P\\to\\exists x Q$。\n利用替换原理可将任意子公式替换为逻辑等价公式。",
          "search_kw": "等值演算"
        },
        {
          "kind": "def",
          "title": "对偶式、内否式与联结词完备集",
          "core": "限制性公式（仅含常量、变元与 $\\land,\\lor,\\neg$）：对偶式 $A^*$（$\\land\\leftrightarrow\\lor, 0\\leftrightarrow 1$）；\n内否式 $A^\\neg$（所有命题变元 $x\\mapsto\\neg x$）。\n性质：$(A^*)^\\neg\\Leftrightarrow\\neg A$；\n若 $A\\Leftrightarrow B$ 则 $(A^*)^\\neg\\Leftrightarrow(B^*)^\\neg$。\n最小联结词完备集：$\\{\\uparrow\\},\\{\\downarrow\\},\\{\\neg,\\land\\},\\{\\neg,\\lor\\},\\{\\neg,\\to\\}$。",
          "detail": "与非 $A\\uparrow B\\equiv\\neg(A\\land B)$，或非 $A\\downarrow B\\equiv\\neg(A\\lor B)$。\n验证单联结词完备：$\\neg A\\Leftrightarrow A\\uparrow A$，$A\\land B\\Leftrightarrow(A\\uparrow B)\\uparrow(A\\uparrow B)$。$n$ 元真值函数共有 $2^{2^n}$ 个。",
          "search_kw": "完备集"
        },
        {
          "kind": "pattern",
          "title": "主析取/主合取范式与前束范式",
          "core": "极小项 $m_i$（$n$ 文字合取，指派 $1$ 取 $p$、$0$ 取 $\\neg p$，仅在对应指派为 $1$）；\n极大项 $M_i$（$n$ 文字析取，指派 $0$ 取 $p$、$1$ 取 $\\neg p$，仅在对应指派为 $0$）。\n主析取取真行 $m_i$ 析取，主合取取假行 $M_i$ 合取（下标互补）。\n前束范式 $Q_1x_1\\cdots Q_nx_n B$：先换名防捕获，再提量词，母式化范式。",
          "detail": "全体极小/极大项各 $2^n$ 个，且 $\\bigvee_{i=0}^{2^n-1} m_i\\Leftrightarrow 1$，$\\bigwedge_{i=0}^{2^n-1} M_i\\Leftrightarrow 0$。\n互补公式：若主合取含极大项集 $A_{\\max}$，则等价主析取为 $\\neg\\bigl(\\bigwedge_{B\\in A_{\\max}^c} B\\bigr)$ 展开（即取补集极大项对应极小项之析取）。",
          "search_kw": "主析取范式"
        },
        {
          "kind": "trap",
          "title": "主范式存在性及补项易错点",
          "core": "永真式（重言式）无主合取范式；\n永假式（矛盾式）无主析取范式（因主范式要求至少含 $1$ 个极小/极大项）。\n极大项编码与极小项相反：赋值 $0$ 取原变元 $p$、赋值 $1$ 取 $\\neg p$（如 $(0,1)$ 对应极大项 $P\\lor\\neg Q$）。",
          "detail": "缺项补齐口诀：合取范式缺变元 $p$ 用 $p\\land\\neg p=0$ 拆成 $(C\\lor p)\\land(C\\lor\\neg p)$；\n析取范式缺变元 $p$ 用 $p\\lor\\neg p=1$ 拆成 $(D\\land p)\\lor(D\\land\\neg p)$，切勿混用。",
          "search_kw": "主合取范式"
        },
        {
          "kind": "def",
          "title": "PC公理系统与基础定理(T1~T8)",
          "core": "语言仅含 $\\{\\neg,\\to\\}$；\n唯一规则 $\\mathrm{rmp}$：$A, A\\to B\\vdash B$。\n公理：$A_1: A\\to(B\\to A)$（肯定后件）；\n$A_2: (A\\to(B\\to C))\\to((A\\to B)\\to(A\\to C))$（下沉）；\n$A_3: (\\neg A\\to\\neg B)\\to(B\\to A)$（反转）。\n定理：$T_1:\\vdash A\\to A$；\n$T_2:\\vdash A\\Rightarrow\\vdash B\\to A$；\n$T_3:\\vdash\\neg A\\to(A\\to B)$（$T_{3'}: A\\to(\\neg A\\to B)$）；\n$T_4:\\neg\\neg A\\vdash A$；\n$T_5:\\vdash(B\\to C)\\to((A\\to B)\\to(A\\to C))$；\n$T_6:\\vdash(A\\to(B\\to C))\\to(B\\to(A\\to C))$；\n$T_7:\\vdash(A\\to B)\\to((B\\to C)\\to(A\\to C))$；\n$T_8:\\vdash(\\neg A\\to A)\\to A$（$T_{8'}: (A\\to\\neg A)\\to\\neg A$）。",
          "detail": "依赖链：$A_1,A_2\\Rightarrow T_1$；\n$A_1\\Rightarrow T_2$；\n$A_3+T_2+A_2+A_1\\Rightarrow T_3$；\n$A_2+T_2+A_1\\Rightarrow T_5$；\n$A_1+A_2+T_2\\Rightarrow T_6$；\n$T_5+T_6\\Rightarrow T_7$；\n$T_3+A_2+A_3+T_7+T_1\\Rightarrow T_8$（核心构造：在 $T_3$ 中令占位符 $B=\\neg(\\neg A\\to A)$）。",
          "search_kw": "PC公理系统"
        },
        {
          "kind": "thm",
          "title": "PC反转、合并与导出定理(T9~T15)",
          "core": "双否：$T_9:\\vdash\\neg\\neg A\\to A$，$T_{10}:\\vdash A\\to\\neg\\neg A$。\n反转：$T_{11}:(A\\to\\neg B)\\to(B\\to\\neg A)$，$T_{12}:(A\\to B)\\to(\\neg B\\to\\neg A)$，$T_{13}:(\\neg A\\to B)\\to(\\neg B\\to A)$。\n前件合并：$T_{14}:(A\\to C)\\to((B\\to C)\\to((\\neg A\\to B)\\to C))$（变体 $T_{14'}:(\\neg A\\to C)\\to((B\\to C)\\to((A\\to B)\\to C))$）。\n中间定两边：$T_{15}$：若 $\\vdash A\\to B,\\vdash C\\to D$，则 $\\vdash(B\\to C)\\to(A\\to D)$。",
          "detail": "高频补充导出\n定理：$T_{7'}:(\\neg C\\to(A\\to B))\\to((B\\to C)\\to(A\\to C))$；\n反证律 $T_g:(\\neg A\\to B)\\to((\\neg A\\to\\neg B)\\to A)$；\n归谬律 $T_{g'}:(A\\to B)\\to((A\\to\\neg B)\\to\\neg A)$。",
          "search_kw": "T14"
        },
        {
          "kind": "pattern",
          "title": "PC禁用演绎定理的破题三招",
          "core": "1. 去同前/后件：$T_5$ 消同前件（欲证 $(A\\to B)\\to(A\\to C)$ 只须证 $B\\to C$）；\n$T_7$ 消同后件（欲证 $(B\\to C)\\to(A\\to C)$ 只须证 $A\\to B$）；\n$T_6$ 交换前件位置。\n2. 合并拆分支：$T_{14}/T_{14'}$ 将 $(\\neg A\\to B)\\to C$ 拆成 $A\\to C$ 与 $B\\to C$。\n3. 以 $T_8$ 作媒介：构造 $\\neg A\\to A$ 接 $(\\neg A\\to A)\\to A$。",
          "detail": "扩展缩减模式：欲证 $(A\\to B)\\to((B\\to C)\\to\\Delta)$ 只须证 $(A\\to C)\\to\\Delta$（用 $T_7+T_5$）；\n欲证 $(A\\to C)\\to((B\\to C)\\to\\Delta)$ 只须证 $((\\neg A\\to B)\\to C)\\to\\Delta$（用 $T_{14}+T_5$）。\n仅准用 $A_1,A_2,A_3$ 时，可先用演绎定理写草稿，再逐层套 $A_1$（引入）与 $A_2$（下沉）消除前提。",
          "search_kw": "T7"
        },
        {
          "kind": "thm",
          "title": "PC演绎定理与系统元性质",
          "core": "演绎定理（定理5.30）：$\\Gamma\\cup\\{A\\}\\vdash B\\iff\\Gamma\\vdash A\\to B$。\n合理性：$\\Gamma\\vdash_{\\mathrm{PC}} A\\implies\\Gamma\\Rightarrow A$（PC 定理必永真）。\n一致性：不存在 $A$ 使 $\\vdash A$ 且 $\\vdash\\neg A$。\n完备性：$\\models A\\implies\\vdash_{\\mathrm{PC}} A$。\n不完全性：存在 $A=P\\to Q$ 使 $\\nvdash A$ 且 $\\nvdash\\neg A$。",
          "detail": "勿混“完备性（completeness：所有永真式皆可证）”与“完全性（syntactic completeness：任一公式或其否定必可证其一）”。\nPC 满足合理性、一致性与完备性，但不完全。",
          "search_kw": "演绎定理"
        },
        {
          "kind": "def",
          "title": "FC公理系统与量词基本定理",
          "core": "在 PC 公理 $A_1\\sim A_3$ 上增三条量词\n公理：$A_4:\\forall v A\\to A_t^v$（项 $t$ 对 $v$ 可代入）；\n$A_5:\\forall v(A\\to B)\\to(\\forall v A\\to\\forall v B)$（全称下沉）；\n$A_6: A\\to\\forall v A$（$v$ 在 $A$ 中无自由出现）。\n定义 $\\exists v A\\equiv\\neg\\forall v\\neg A$。\n基本\n定理：$\\vdash\\forall v A\\to A$，$\\vdash A\\to\\exists v A$，$\\vdash\\forall v A\\to\\exists v A$。",
          "detail": "注：部分课堂讲义将 $A_4\\sim A_6$ 记作 $Ax_2\\sim Ax_4$，解题建议按教材记 $A_4,A_5,A_6$ 并写出限制条件。\n使用 $A_4$ 必须确保 $t$ 对 $v$ 可代入（避免变量捕获），使用 $A_6$ 必须确保 $v$ 在 $A$ 中无自由出现。",
          "search_kw": "FC公理系统"
        },
        {
          "kind": "pattern",
          "title": "FC四大推演规则与使用约束",
          "core": "1. 一般全称推广（UG）：$\\Gamma\\vdash A\\implies\\Gamma\\vdash\\forall v A$（$v$ 不在 $\\Gamma$ 任一公式中自由出现）。\n2. FC 演绎\n定理：$\\Gamma;A\\vdash B\\iff\\Gamma\\vdash A\\to B$。\n3. 归谬/反证法：若 $\\Gamma\\cup\\{A\\}$ 不一致则 $\\Gamma\\vdash\\neg A$。\n4. 存在消除（ES）：由 $\\Gamma\\vdash\\exists v A$ 与 $\\Gamma;A\\vdash B$ 得 $\\Gamma\\vdash B$（$v$ 不在 $\\Gamma$ 与 $B$ 中自由出现）。",
          "detail": "常用推演套路：遇 $\\vdash\\exists v A\\to B$（$v$ 不在 $B$ 中自由出现）先用 $T_{12}/T_{13}$ 转为 $\\neg B\\to\\forall v\\neg A$；\n遇 $\\forall x\\neg A\\to\\exists x B\\vdash\\exists x(\\neg A\\to B)$ 用反证法加入 $\\forall x\\neg(\\neg A\\to B)$，消去量词拆得 $\\neg A$ 与 $\\neg B$，再由 UG 导出 $\\exists x B$ 与 $\\forall x\\neg B$ 矛盾。\nFC 同样合理、一致、完备。",
          "search_kw": "存在消除"
        }
      ],
      "cheatsheet": [
        {
          "label": "PC 公理 A1~A3",
          "formula": "$A_1: A\\to(B\\to A)$\n$A_2: (A\\to(B\\to C))\\to((A\\to B)\\to(A\\to C))$\n$A_3: (\\neg A\\to\\neg B)\\to(B\\to A)$"
        },
        {
          "label": "PC 基础定理 T1~T4",
          "formula": "$T_1: \\vdash A\\to A$\n$T_2: \\vdash A\\Rightarrow\\vdash B\\to A$\n$T_3: \\vdash\\neg A\\to(A\\to B)\\ (T_{3'}: A\\to(\\neg A\\to B))$\n$T_4: \\neg\\neg A\\vdash A$"
        },
        {
          "label": "PC 传递定理 T5~T7",
          "formula": "$T_5: (B\\to C)\\to((A\\to B)\\to(A\\to C))$\n$T_6: (A\\to(B\\to C))\\to(B\\to(A\\to C))$\n$T_7: (A\\to B)\\to((B\\to C)\\to(A\\to C))$"
        },
        {
          "label": "PC 矛盾与双否 T8~T10",
          "formula": "$T_8: (\\neg A\\to A)\\to A$\n$T_{8'}: (A\\to\\neg A)\\to\\neg A$\n$T_9: \\neg\\neg A\\to A$\n$T_{10}: A\\to\\neg\\neg A$"
        },
        {
          "label": "PC 反转定理 T11~T13",
          "formula": "$T_{11}: (A\\to\\neg B)\\to(B\\to\\neg A)$\n$T_{12}: (A\\to B)\\to(\\neg B\\to\\neg A)$\n$T_{13}: (\\neg A\\to B)\\to(\\neg B\\to A)$"
        },
        {
          "label": "PC 合并与中间 T14~T15",
          "formula": "$T_{14}: (A\\to C)\\to((B\\to C)\\to((\\neg A\\to B)\\to C))$\n$T_{15}: \\vdash A\\to B,\\vdash C\\to D\\Rightarrow\\vdash(B\\to C)\\to(A\\to D)$"
        },
        {
          "label": "PC 导出常用变体",
          "formula": "$T_{7'}: (\\neg C\\to(A\\to B))\\to((B\\to C)\\to(A\\to C))$\n$T_{14'}: (\\neg A\\to C)\\to((B\\to C)\\to((A\\to B)\\to C))$\n$T_g: (\\neg A\\to B)\\to((\\neg A\\to\\neg B)\\to A)$"
        },
        {
          "label": "FC 公理 A4~A6",
          "formula": "$A_4: \\forall v A\\to A_t^v\\ (t\\text{可代入})$\n$A_5: \\forall v(A\\to B)\\to(\\forall v A\\to\\forall v B)$\n$A_6: A\\to\\forall v A\\ (v\\text{非自由})$"
        },
        {
          "label": "FC 规则 UG 与 ES",
          "formula": "$\\Gamma\\vdash A\\Rightarrow\\Gamma\\vdash\\forall v A\\ (v\\notin FV(\\Gamma))$\n$\\Gamma\\vdash\\exists v A,\\,\\Gamma;A\\vdash B\\Rightarrow\\Gamma\\vdash B\\ (v\\notin FV(\\Gamma\\cup\\{B\\}))$"
        },
        {
          "label": "范式与联结词完备",
          "formula": "$\\text{最小完备集}: \\{\\uparrow\\},\\{\\downarrow\\},\\{\\neg,\\land\\},\\{\\neg,\\lor\\},\\{\\neg,\\to\\}$\n$(A^*)^\\neg\\Leftrightarrow\\neg A$"
        }
      ]
    },
    {
      "chapter": 6,
      "title": "第6章 图",
      "stage": 2,
      "exam_weight": "约 18%",
      "summary_line": "以度、路、圈为骨，贯穿连通、偶图与遍历判定。",
      "cards": [
        {
          "kind": "thm",
          "title": "握手定理与度数约束",
          "core": "无向图 $\\sum_{v\\in V} \\deg(v)=2|E|$，奇度顶点数必为偶数；\n$\\delta \\le \\frac{2q}{p} \\le \\Delta$。\n有向图 $\\sum_{v\\in V} od(v)=\\sum_{v\\in V} id(v)=|A|$。",
          "detail": "经典\n推论：$n$ 人群体必有两人朋友数相等。\n反证：若度数互异则取遍 $0,1,\\dots,p-1$，但孤立点($0$)与全连点($p-1$)不能共存（非鸽巢原理）。$k$-正则图存在必要条件：$kp$ 为偶数且 $p \\ge k+1$。",
          "search_kw": "握手定理"
        },
        {
          "kind": "def",
          "title": "图同构、补图与自补图",
          "core": "$G \\cong H$：存在双射 $\\varphi:V\\to U$ 使 $uv\\in E \\iff \\varphi(u)\\varphi(v)\\in F$，且 $G^c \\cong H^c$。\n自补图($G\\cong G^c$)满足 $q=\\frac{p(p-1)}{4}$，故 $p \\equiv 0,1 \\pmod 4$。",
          "detail": "同构判定先查不变量：阶 $p$、边数 $q$、度序列、圈长分布、连通分支数及补图结构；\n$6$ 阶图 Ramsey 结论：$G$ 或 $G^c$ 必含 $K_3$。",
          "search_kw": "同构"
        },
        {
          "kind": "thm",
          "title": "图连通性的三大充分条件",
          "core": "1. 边数下界：$q > \\binom{p-1}{2} \\implies G$ 连通。\n2. 度和条件：$\\forall uv\\notin E,\\ \\deg u+\\deg v \\ge p-1 \\implies G$ 连通且 $\\text{diam}(G)\\le 2$。\n3. 补图\n性质：$G$ 不连通 $\\implies G^c$ 必连通（逆不真）。",
          "detail": "证(2)：若不连通，取分属两分支的 $u,v$（阶 $n$ 与 $p-n$），则 $\\deg u+\\deg v \\le (n-1)+(p-n-1)=p-2$，矛盾。\n证(1)同理：不连通图最多有 $\\binom{n}{2}+\\binom{p-n}{2}\\le \\binom{p-1}{2}$ 条边。",
          "search_kw": "连通"
        },
        {
          "kind": "def",
          "title": "有向连通分类与 DAG",
          "core": "强连通（互达）$\\iff$ 有生成闭通道；\n单向连通（任两点至少单向可达）；\n弱连通（去向后连通）。\nDAG（无有向圈）必有入度为 $0$ 且出度为 $0$ 的顶点。",
          "detail": "$D$ 含圈 $\\iff$ 存在子图 $D_1$ 使 $\\forall v\\in V_1,\\ id(v)>0$ 且 $od(v)>0$。\n若 $D$ 连通且 $\\forall v,\\ od(v)=1$，则 $D$ 恰含一个有向圈。",
          "search_kw": "强连通"
        },
        {
          "kind": "pattern",
          "title": "最长路法证明存在长圈",
          "core": "模板：设最长路 $P=v_1v_2\\cdots v_m$，则端点 $v_1$ 的所有邻点必在 $P$ 中；\n取最大下标邻点 $v_k$，得圈 $v_1v_2\\cdots v_kv_1$（圈长 $k \\ge \\deg(v_1)+1 \\ge \\delta+1$）。",
          "detail": "高频应用：1. 非零图且全偶度 $\\implies$ 必有圈；\n2. $\\delta \\ge k \\ge 2 \\implies$ 必含长 $\\ge k+1$ 的圈；\n3. 比赛图必有有向哈密顿路：若 $k<p$ 取路外点 $v$，按最后一个指向 $v$ 的点 $v_i$ 插入得更长路，矛盾。",
          "search_kw": "最长路"
        },
        {
          "kind": "thm",
          "title": "偶图判定与无三角形极图",
          "core": "$G$ 是偶图 $\\iff G$ 中所有圈长均为偶数（无奇圈）。\n完全偶图 $K_{m,n}$ 边数 $mn$。\n无 $K_3$ 图边数上界（Turán）：$q \\le \\lfloor p^2/4 \\rfloor$；\n无 $K_3$ 的 $k$-正则图至少 $2k$ 个点。",
          "detail": "偶图充分性构造：任取基点 $u$，令 $V_1=\\{v\\mid d(u,v)\\text{为偶}\\}$，$V_2=V\\setminus V_1$；\n若同侧有边则必构成奇圈，矛盾。",
          "search_kw": "偶图"
        },
        {
          "kind": "thm",
          "title": "欧拉图与欧拉开迹充要条件",
          "core": "欧拉图（含闭迹）$\\iff$ 连通且全偶度；\n存在欧拉开迹 $\\iff$ 连通且恰有 $2$ 个奇度点。\n连通图含 $2n$ ($n\\ge 1$) 个奇度点时，至少需 $n$ 条开迹覆盖全部边。",
          "detail": "上述结论对伪图（允许重边与自环）均成立；\n求欧拉闭迹常用 Fleury 算法（非桥优先）或连圈成迹法。",
          "search_kw": "欧拉"
        },
        {
          "kind": "trap",
          "title": "非哈密顿图判别与必要条件",
          "core": "$G$ 为 H 图必要条件：$\\forall \\emptyset\\neq S\\subseteq V,\\ \\omega(G-S)\\le |S|$；\n无割点或桥；\n$\\deg v=2$ 两边必取，$\\deg v=3$ 三边取二；\n真子集不构成圈。",
          "detail": "偶图黑白染色法：H 圈黑白点交替，故偶图若 $|V_1|\\neq |V_2|$ 则非 H 图；\n若 $||V_1|-|V_2||>1$ 则无 H 路。\n注意 $\\omega(G-S)\\le |S|$ 仅为必要条件，不可逆推。",
          "search_kw": "哈密顿"
        },
        {
          "kind": "thm",
          "title": "哈密顿图充分条件与闭合定理",
          "core": "$p\\ge 3$ 简单图：1. Dirac：$\\delta \\ge p/2 \\implies$ H 图。\n2. Ore：不相邻点 $\\deg u+\\deg v \\ge p \\implies$ H 图（$\\ge p-1 \\implies$ 有 H 路）。\n3. 闭合\n定理：$G$ 是 H 图 $\\iff$ 闭合图 $c(G)$ 是 H 图。",
          "detail": "闭合图 $c(G)$ 构造：反复连接不相邻且 $\\deg u+\\deg v \\ge p$ 的点对直至无法再连；\n若 $c(G)=K_p$ 则 $G$ 为 H 图。\nDirac/Ore 证法：反设极大非 H 图 $G^*$，取 H 路 $v_1\\cdots v_p$，得 $\\deg v_1+\\deg v_p \\le p-1$ 矛盾。",
          "search_kw": "闭合"
        },
        {
          "kind": "pattern",
          "title": "最短路算法与中国邮路问题",
          "core": "单源非负权最短路：Dijkstra $O(p^2)$；\n全源最短路：Floyd $O(p^3)$。\n中国邮路(CPP)：全偶度直接取欧拉闭迹；\n否则对所有奇度点求最小权完备匹配，将对应最短路加倍后再求欧拉闭迹。",
          "detail": "中国邮路简化：恰有 $2$ 个奇度点时，只需把此两点间最短路的所有边重复一遍；\n$4$ 个奇度点时比较 $3$ 种两两配对方案的最短路权和取最小。",
          "search_kw": "最短路"
        }
      ],
      "cheatsheet": [
        {
          "label": "握手定理",
          "formula": "$\\sum_{v\\in V} \\deg(v) = 2|E| = 2q$"
        },
        {
          "label": "连通边数阈值",
          "formula": "$q > \\binom{p-1}{2} \\implies G\\text{ 连通}$"
        },
        {
          "label": "Ore 连通条件",
          "formula": "$\\forall uv\\notin E,\\ \\deg u+\\deg v \\ge p-1 \\implies G\\text{ 连通},\\ d\\le 2$"
        },
        {
          "label": "自补图阶与边",
          "formula": "$q = \\frac{p(p-1)}{4},\\ p \\equiv 0,1 \\pmod 4$"
        },
        {
          "label": "偶图判别",
          "formula": "$G\\text{ 为偶图} \\iff \\text{所有圈长均为偶数}$"
        },
        {
          "label": "Turán 无K3上界",
          "formula": "$q \\le \\lfloor p^2/4 \\rfloor$"
        },
        {
          "label": "欧拉开迹覆盖数",
          "formula": "$2n\\text{ 个奇度点} \\implies \\text{需 } n \\text{ 条开迹}$"
        },
        {
          "label": "H图必要条件",
          "formula": "$\\forall \\emptyset\\neq S\\subseteq V,\\ \\omega(G-S) \\le |S|$"
        },
        {
          "label": "Dirac / Ore",
          "formula": "$\\delta \\ge p/2 \\ \\text{或}\\ \\deg u+\\deg v \\ge p\\ (uv\\notin E)$"
        }
      ]
    },
    {
      "chapter": 7,
      "title": "第7章 树和割集",
      "stage": 2,
      "exam_weight": "约 12%",
      "summary_line": "围绕树等价刻画、生成树算法与割点桥割集性质。",
      "cards": [
        {
          "kind": "thm",
          "title": "树的六条等价刻画与森林边数",
          "core": "无向简单图 $G$ 为树 $\\iff$ (1)连通无圈；\n(2)任两点间路径唯一；\n(3)连通且 $p=q+1$；\n(4)无圈且 $p=q+1$；\n(5)无圈且任添一不相邻边得唯一圈；\n(6)极小连通图。$k$ 支森林满足 $q=p-k$。",
          "detail": "非平凡树（$p\\ge 2$）至少有 $2$ 个叶子（最长路两端点度必为 $1$）；\n树无圈故必为偶图。\n证明要点：\n(2)$\\implies$(3) 删边分两子树归纳；\n(4)$\\implies$(3) 对 $k$ 支求和 $p=q+k$ 得 $k=1$。",
          "search_kw": "树"
        },
        {
          "kind": "thm",
          "title": "树的度数分布与叶子数公式",
          "core": "设树中度为 $i$ 的顶点数为 $n_i$，则 $\\sum_{i=1}^k n_i = p$ 且叶子数 $n_1 = 2 + n_3 + 2n_4 + \\cdots + (k-2)n_k = 2 + \\sum_{i\\ge 3}(i-2)n_i$。",
          "detail": "推导：由 $\\sum_{i=1}^k i\\cdot n_i = 2q = 2(p-1) = 2\\sum_{i=1}^k n_i - 2$，移项消去 $n_2$ 即得。\n常用于已知非叶顶点度数求叶子数。",
          "search_kw": "叶子"
        },
        {
          "kind": "def",
          "title": "偏心率、直径与树的中心",
          "core": "偏心率 $e(v)=\\max_{u\\in V}d(u,v)$，半径 $r(G)=\\min_v e(v)$，直径 $d(G)=\\max_v e(v)$，中心点即 $e(v)=r(G)$ 的顶点。\n任一树的中心恰为 $1$ 个顶点或 $2$ 个相邻顶点。",
          "detail": "剥叶法证明：删去树 $T$ 的全部叶子得 $T'$，其余各点偏心率均减 $1$，且 $p\\ge 3$ 时叶子非中心点，故 $T$ 与 $T'$ 中心相同，归纳至 $p=1,2$ 得证。",
          "search_kw": "中心"
        },
        {
          "kind": "thm",
          "title": "生成树充要条件与计数公式",
          "core": "图 $G$ 存在生成树 $\\iff G$ 连通。\n生成树计数：1. Cayley 公式：$K_p$ 有 $p^{p-2}$ 棵标号生成树；\n2. 关联矩阵法：取定向关联矩阵 $A$，令 $C=AA^T$，$C$ 的任一 $p-1$ 阶主子式即生成树数。",
          "detail": "生成树含 $p-1$ 条树枝与 $q-p+1$ 条余树边（弦）。\n其他计数法：Prüfer 序列双射及递推删缩公式 $t(G)=t(G-e)+t(G\\cdot e)$。",
          "search_kw": "生成树"
        },
        {
          "kind": "pattern",
          "title": "Kruskal、Prim 与破圈法步骤",
          "core": "1. Kruskal $O(q\\log q)$：边权升序，依次选不与已选边成圈的边至 $p-1$ 条。\n2. Prim $O(p^2)$：从单点起，每步选连接已选点集与未选点集的最小权边并入。\n3. 管梅谷破圈法 $O(p^3)$：任找一圈删去权最大边，重复至无圈。",
          "detail": "最小生成树总权唯一，若存在同权边则树形可能不唯一。\n稀疏图宜用 Kruskal，稠密图宜用 Prim，手算小图破圈法最快捷。",
          "search_kw": "Kruskal"
        },
        {
          "kind": "thm",
          "title": "m-正则树与正则二叉树路径公式",
          "core": "$m$-正则树（内点出度均 $m$）：$n=mi+1$，$l=(m-1)i+1$（$n,l,i$ 知二推一）；\n高 $h$ 至多 $m^h$ 叶。\n正则二叉树：$E = I + 2i$（外路径长 $=$ 内路径长 $+ 2i$）。\n高 $h$ 二叉树顶点数 $n \\in [h+1,\\ 2^{h+1}-1]$。",
          "detail": "$E=I+2i$ 归纳：单根树 $I=E=i=0$ 成立；\n每将深度 $d$ 的叶扩为内点并挂两子叶，$I$ 增 $d$，$E$ 增 $2(d+1)-d=d+2$，$i$ 增 $1$，等式保持。\n高 $h$ 的 $m$-正则树顶点数范围：$[mh+1,\\ \\frac{m^{h+1}-1}{m-1}]$。",
          "search_kw": "二叉树"
        },
        {
          "kind": "def",
          "title": "满二叉树、完全二叉树与堆",
          "core": "高 $h$ 满二叉树恰有 $2^{h+1}-1$ 个顶点；\n完全二叉树除末层外满层且末层顶点左对齐；\n最小堆要求父结点值不大于子结点值。\nHuffman 树即带权外路径和 $\\sum w_k l_k$ 最小的正则二叉树。",
          "detail": "表达式语法树为有序树（子树区分左右顺序），前中后缀遍历分别对应波兰式、中缀式与逆波兰式。",
          "search_kw": "完全二叉树"
        },
        {
          "kind": "thm",
          "title": "割点与桥的等价刻画",
          "core": "割点 $v$：$\\omega(G-v)>\\omega(G) \\iff \\exists u,w$ 使 $v$ 在 $u$-$w$ 每条路上。\n非平凡连通图至少 $2$ 点非割点。\n桥 $e$：$\\omega(G-e)>\\omega(G) \\iff e$ 不在任何圈上 $\\iff \\exists u,w$ 使 $e$ 在每条路上。",
          "detail": "桥的端点不一定是割点（\n反例：$K_2$）；\n若桥的某端点度数 $>1$，则该端点必为割点。\n含割点或桥的图必非哈密顿图。",
          "search_kw": "割点"
        },
        {
          "kind": "thm",
          "title": "割集极小性与树/圈关系",
          "core": "割集 $S\\subseteq E$：极小断连边集（$\\omega(G-S)>\\omega(G)$ 且真子集不增分支）；\n连通图割集满足 $\\omega(G-S)=2$；\n$|S|\\ge 2$ 时 $S$ 不含桥。\n性质：任一圈与任一割集有偶数条公共边；\n生成树 $T$ 与任一割集 $S$ 至少有 $1$ 条公共边。",
          "detail": "连通图割集 $S$ 唯一对应顶点集 $2$-划分 $\\{U,W\\}$ 使 $S$ 为跨组全部边集且导出子图均连通。\n删去生成树 $T$ 的一条树枝得唯一基本割集，其与 $T$ 恰有 $1$ 条公共边。",
          "search_kw": "割集"
        }
      ],
      "cheatsheet": [
        {
          "label": "树与森林边数",
          "formula": "$p = q + 1\\ (\\text{树}),\\ q = p - k\\ (k\\text{支森林})$"
        },
        {
          "label": "叶子数公式",
          "formula": "$n_1 = 2 + \\sum_{i\\ge 3}(i-2)n_i$"
        },
        {
          "label": "偏心率与中心",
          "formula": "$e(v)=\\max_u d(u,v),\\ \\text{树中心}=1\\text{点或}2\\text{相邻点}$"
        },
        {
          "label": "Cayley 树计数",
          "formula": "$t(K_p) = p^{p-2}$"
        },
        {
          "label": "m-正则树计数",
          "formula": "$n = mi + 1,\\ l = (m-1)i + 1$"
        },
        {
          "label": "正则二叉树路径",
          "formula": "$E = I + 2i,\\ n \\in [h+1,\\ 2^{h+1}-1]$"
        },
        {
          "label": "桥的圈判别",
          "formula": "$e\\text{ 是桥} \\iff e\\text{ 不在任何圈上}$"
        },
        {
          "label": "圈与割集偶交",
          "formula": "$|C \\cap S| \\equiv 0 \\pmod 2\\ (C\\text{为圈},\\ S\\text{为割集})$"
        }
      ]
    },
    {
      "chapter": 8,
      "title": "第8章 连通度、匹配和覆盖",
      "stage": 2,
      "exam_weight": "约 14%",
      "summary_line": "以割与连通度为基，串联网络流、匹配及覆盖参数",
      "cards": [
        {
          "kind": "def",
          "title": "点连通度与边连通度",
          "core": "点连通度 $\\kappa(G)$：使 $G$ 变为不连通图或平凡图需删去的最少顶点数；\n边连通度 $\\lambda(G)$：使 $G$ 变为不连通图或平凡图需删去的最少边数。\n若 $G$ 本身不连通或平凡，则 $\\kappa(G)=\\lambda(G)=0$；\n完全图 $\\kappa(K_p)=\\lambda(K_p)=p-1$。",
          "detail": "易漏：对 $K_2$ 删去任意 1 个顶点后即得平凡图 $K_1$，故 $\\kappa(K_2)=1$；\n树满足 $\\kappa(T)=\\lambda(T)=1$（$p\\ge 2$）。",
          "search_kw": "连通度"
        },
        {
          "kind": "thm",
          "title": "Whitney不等式与三次图",
          "core": "对任意图 $G$，有 $\\kappa(G) \\le \\lambda(G) \\le \\delta(G)$。\n对任意整数 $0 \\le a \\le b \\le c$，均存在图 $G$ 使 $\\kappa=a,\\lambda=b,\\delta=c$。\n特例：\n① 三次图（3-正则图）恒有 $\\kappa(G)=\\lambda(G)$；\n② 若 $\\delta(G) \\ge \\lfloor p/2 \\rfloor$，则 $\\lambda(G)=\\delta(G)$。",
          "detail": "1. $\\lambda \\le \\delta$：删去最小度顶点的所有关联边即可断开；\n$\\kappa \\le \\lambda$：取最小边割集 $F$（$|F|=\\lambda$），将 $G$ 分为 $G_1,G_2$，从每条跨割边恰取 1 个端点删去（若侧内仅剩孤点则选另一侧，若某侧单点且邻接所有另一侧点即 $K_p$ 情形，直接验证 $\\kappa=\\lambda=p-1$），即至多删 $\\lambda$ 个点使图断开。\n2. 三次图证 $\\kappa=\\lambda$：只需看 $\\kappa=1,2$（$\\kappa=0,3$ 显然）。\n若 $\\kappa=1$，割点 $v$ 度为 3，必向某支仅连 1 边，故 $\\lambda=1$；\n若 $\\kappa=2$，最小点割集 $\\{u,v\\}$ 的 6 个半边中必有某支至多占 2 条跨割边，删之即断开，故 $\\lambda=2$。\n3. $\\delta \\ge \\lfloor p/2 \\rfloor$ 证 $\\lambda=\\delta$：删 $\\lambda$ 条边得 $G_1,G_2$，由抽屉原理不妨 $|V_1| \\le \\lfloor p/2 \\rfloor \\le \\delta$。\n对 $u\\in V_1$ 求和得 $|V_1|\\delta \\le |V_1|(|V_1|-1)+\\lambda \\implies \\lambda \\ge |V_1|(\\delta-|V_1|+1) \\ge \\delta$。",
          "search_kw": "Whitney"
        },
        {
          "kind": "thm",
          "title": "Menger定理",
          "core": "- **局部点形式**：不相邻两点 $u,v$ 间内部不相交路的最大条数 $=$ 分离 $u,v$ 的最小点割集大小。\n- **局部边形式**：任意两点 $u,v$ 间边不相交路的最大条数 $=$ 分离 $u,v$ 的最小边割集大小。\n- **整体形式**：$G$ 为 $k$-连通图 $\\iff p\\ge k+1$ 且 $\\forall u\\neq v$ 间至少有 $k$ 条内部不相交路；\n$k$-边连通 $\\iff$ 至少有 $k$ 条边不相交路。",
          "detail": "内部不相交路要求除起点 $u$ 与终点 $v$ 外无公共顶点，因此局部点形式要求 $u,v$ 不相邻；\n边形式无此限制。",
          "search_kw": "Menger"
        },
        {
          "kind": "def",
          "title": "网络流与增广路条件",
          "core": "容量网络 $D=(V,A,w)$，可行流 $f:A\\to \\mathbb{R}^+$ 满足：\n1. 容量限制：$0 \\le f(a) \\le w(a)$；\n2. 平衡条件：$\\forall v\\in V\\setminus\\{s,t\\},\\ \\sum_{uv\\in A}f(uv) = \\sum_{vw\\in A}f(vw)$。\n**增广路**：从 $s$ 到 $t$ 的基础路，前向弧非饱和（$f(a)<w(a)$），后向弧非零流（$f(a)>0$）。",
          "detail": "饱和弧指 $f(a)=w(a)$ 的弧；\n可行流流量 $v(f)$ 等于源点 $s$ 的净流出量（或汇点 $t$ 的净流入量）。",
          "search_kw": "增广路"
        },
        {
          "kind": "pattern",
          "title": "最大流最小割与FF算法",
          "core": "**最大流最小割定理**：$v(f_{\\max}) = C_{\\min}(S,T) = \\min\\sum_{u\\in S,v\\in T,uv\\in A} w(uv)$；\n可行流为最大流 $\\iff$ 不存在 $s$-$t$ 增广路。\n**Ford-Fulkerson 步骤**：\n① 置初流 $f=0$；\n② 从 $s$ 标号找增广路（前向 $f<w$，后向 $f>0$）；\n③ 取 $\\delta=\\min\\{\\min_{\\text{前}}(w-f),\\min_{\\text{后}}f\\}$，前向 $+\\delta$、后向 $-\\delta$；\n④ 重复至无法标号到 $t$，已标号点集 $S$ 给出最小割 $(S, V\\setminus S)$。",
          "detail": "易错：计算割集容量 $C(S,T)$ 时仅累加从 $S$ 指向 $T$ 的前向弧容量，反向（$T\\to S$）弧的容量绝不计入。",
          "search_kw": "最大流"
        },
        {
          "kind": "def",
          "title": "六大独立/覆盖/支配参数",
          "core": "- 点覆盖数 $\\alpha_0(G)$：覆盖所有边的最少顶点数；\n- 点独立数 $\\beta_0(G)$：两两不相邻的最多顶点数；\n- 边覆盖数 $\\alpha_1(G)$：覆盖所有顶点的最少边数（无孤立点）；\n- 匹配数 $\\beta_1(G)$：两两无公共端点的最多边数（边独立数）；\n- 点支配数 $\\gamma(G)$：使 $V\\setminus D$ 每点均邻接 $D$ 中某点的最少顶点数；\n- 边支配数 $\\gamma_1(G)$：使每条边均与集合中某边共端点的最少边数。",
          "detail": "区分口诀：覆盖是“点管边 / 边管点”，独立是“互不相邻”，支配是“点管点 / 边管边”。\n此外团数 $\\omega(G)=\\beta_0(\\overline{G})$。",
          "search_kw": "覆盖"
        },
        {
          "kind": "thm",
          "title": "Gallai恒等式与König定理",
          "core": "对任意 $p$ 阶图 $G$：\n- **Gallai 第一恒等式**：$\\alpha_0(G) + \\beta_0(G) = p$\n- **Gallai 第二恒等式**（无孤立点）：$\\alpha_1(G) + \\beta_1(G) = p$\n- **König 定理**（$G$ 为偶图）：$\\alpha_0(G) = \\beta_1(G)$；\n无孤立点偶图亦有 $\\beta_0(G) = \\alpha_1(G)$。",
          "detail": "证明骨架：\n1. $I$ 为独立集 $\\iff V\\setminus I$ 为点覆盖，取最大独立集即对应最小点覆盖，故 $\\alpha_0+\\beta_0=p$。\n2. 取最大匹配 $M$（$|M|=\\beta_1$），已覆盖 $2\\beta_1$ 个点；\n对其余 $p-2\\beta_1$ 个未匹配点各任取 1 条关联边加入即得最小边覆盖，故 $\\alpha_1 = \\beta_1 + (p-2\\beta_1) = p-\\beta_1$。",
          "search_kw": "Gallai"
        },
        {
          "kind": "thm",
          "title": "Hall定理与相异代表系",
          "core": "**Hall 婚姻定理**：偶图 $G=(X,Y,E)$ 存在饱和 $X$ 的匹配 $\\iff \\forall A\\subseteq X,\\ |\\Gamma(A)| \\ge |A|$（$|X|=|Y|$ 时即为完美匹配）。\n**相异代表系（SDR）**：子集族 $\\mathcal{A}=(A_1,\\dots,A_n)$ 存在两两不同代表 $e_i\\in A_i \\iff \\forall I\\subseteq\\{1,\\dots,n\\},\\ |\\bigcup_{i\\in I}A_i| \\ge |I|$。",
          "detail": "充分性证明骨架（交替路径 + 颜色翻转）：匹配边涂红，非匹配边涂蓝。\n若存在未匹配点 $x_0\\in X$，从 $x_0$ 走“蓝-红-蓝-……”交替路径。\n由 $|\\Gamma(A)|\\ge |A|$，路中访问到的 $X$ 子集邻域数严格大于已走过的 $Y$ 中匹配点数，故交替路不会在 $Y$ 中卡死，必终止于某个仅连蓝边的 $y_k\\in Y$。\n将路径红蓝互换，匹配规模 $+1$，重复至全部 $x\\in X$ 匹配。",
          "search_kw": "Hall"
        },
        {
          "kind": "pattern",
          "title": "Gale-Shapley稳定匹配",
          "core": "男女各 $n$ 人各持严格偏好列表，算法\n步骤：\n1. 每位单身男性向尚未拒绝过自己的最高偏好女性表白；\n2. 每位女性在所有表白者（含当前临时匹配）中留偏好最高者，拒其余；\n3. 重复至无人单身，必在有限步内终止并得稳定匹配。",
          "detail": "终止与稳定性骨架：若最终存在未匹配男性，因男女人数相等必有未匹配女性；\n该男必曾向所有女性表白，而女性一旦被表白便永不单身，矛盾。\n结果对男性最优、对女性最劣。",
          "search_kw": "稳定匹配"
        },
        {
          "kind": "trap",
          "title": "极小支配集与连通度易错",
          "core": "1. 最小支配集必是极小支配集，反之不然；\n极小与最小支配集一般均不唯一（如 $K_5$ 任一单点皆为最小支配集）。\n2. 偶图 $G=((V_1,V_2),E)$ 若无孤立点，则 $V_1,V_2$ 均为支配集。\n3. 求 $\\kappa(G)$ 时勿忘“删成平凡图 $K_1$”的判定条件。",
          "detail": "",
          "search_kw": "支配集"
        }
      ],
      "cheatsheet": [
        {
          "label": "Whitney不等式",
          "formula": "$\\kappa(G) \\le \\lambda(G) \\le \\delta(G)$（三次图 $\\kappa = \\lambda$）"
        },
        {
          "label": "边连通度相等条件",
          "formula": "$\\delta(G) \\ge \\lfloor p/2 \\rfloor \\implies \\lambda(G) = \\delta(G)$"
        },
        {
          "label": "最大流最小割",
          "formula": "$v(f_{\\max}) = C_{\\min}(S,T) = \\min \\sum_{u\\in S,v\\in T} w(uv)$"
        },
        {
          "label": "增广路条件",
          "formula": "前向弧 $f(a) < w(a)$，后向弧 $f(a) > 0$；无增广路 $\\iff$ 最大流"
        },
        {
          "label": "Gallai第一恒等式",
          "formula": "$\\alpha_0(G) + \\beta_0(G) = p$（点覆盖 $+$ 点独立 $= p$）"
        },
        {
          "label": "Gallai第二恒等式",
          "formula": "$\\alpha_1(G) + \\beta_1(G) = p$（无孤立点：边覆盖 $+$ 匹配 $= p$）"
        },
        {
          "label": "König偶图定理",
          "formula": "偶图 $G$：$\\alpha_0(G) = \\beta_1(G)$；无孤立点时 $\\beta_0(G) = \\alpha_1(G)$"
        },
        {
          "label": "Hall与SDR条件",
          "formula": "$\\forall A \\subseteq X,\\ |\\Gamma(A)| \\ge |A|$（$|\\bigcup_{i\\in I}A_i| \\ge |I|$）"
        }
      ]
    },
    {
      "chapter": 9,
      "title": "第9章 平面图与图的着色",
      "stage": 2,
      "exam_weight": "约 12%",
      "summary_line": "欧拉公式定平面边界，库氏判平面与着色归纳",
      "cards": [
        {
          "kind": "thm",
          "title": "欧拉公式及其分支推广",
          "core": "设平面图 $G$ 有顶点数 $p$、边数 $q$、面数 $f$：\n- **连通平面图**：$p - q + f = 2$\n- **$k$ 个连通分支平面图**：$p - q + f = k + 1$\n- **面的次数和定理**：$\\sum_{i=1}^f \\deg(R_i) = 2q$（桥算两次）。",
          "detail": "对面数 $f$ 归纳骨架：$f=1$ 时 $G$ 无圈为树，$q=p-1$，得 $p-q+1=2$；\n设 $f-1$ 时成立，当 $f\\ge 2$ 时删去圈上一条边合并两面得 $(p,q-1,f-1)$，代入即证 $p-q+f=2$。\n分支推广：对 $k$ 个分支分别应用欧拉公式再相加，扣除共享的 $k-1$ 个外部面即得 $p-q+f=k+1$。",
          "search_kw": "欧拉公式"
        },
        {
          "kind": "thm",
          "title": "平面图边数与最小度界",
          "core": "若连通平面图每个面均为 $n$ 次面（$n\\ge 3$），则 $q = \\frac{n(p-2)}{n-2}$。\n对简单平面图（**必须满足 $p\\ge 3$**）：\n- 一般情况：$q \\le 3p - 6$（等号 $\\iff$ 极大平面图，面全为三角形）；\n- 无三角形图：$q \\le 2p - 4$（所有面为 4 次时取等）；\n- 最小度界：$\\delta(G) \\le 5$；\n若 $q < 30$，则 $\\delta(G) \\le 4$。",
          "detail": "证明骨架：各面次数 $\\ge 3 \\implies 2q \\ge 3f$，代入 $f=2-p+q$ 得 $q \\le 3p-6$；\n无三角形时各面次数 $\\ge 4 \\implies 2q \\ge 4f \\implies q \\le 2p-4$。\n若 $\\delta \\ge 6$ 则 $2q \\ge 6p \\implies q \\ge 3p$ 矛盾，故 $\\delta \\le 5$。\n若 $\\delta \\ge 5$，由 $5p \\le 2q \\le 6p-12 \\implies p \\ge 12 \\implies q \\ge \\frac{5}{2}p \\ge 30$，逆否命题即 $q < 30 \\implies \\delta \\le 4$。",
          "search_kw": "平面图"
        },
        {
          "kind": "thm",
          "title": "凸正多面体只有5种",
          "core": "凸正多面体对应的平面图每点度同为 $d\\ge 3$、每面次数同为 $n\\ge 3$，有 $dp = 2q = nf$。\n代入欧拉公式得 $\\frac{1}{d}+\\frac{1}{n} = \\frac{1}{2}+\\frac{1}{q} > \\frac{1}{2} \\iff (d-2)(n-2) < 4$。\n正整数解仅有 5 组 $(n,d)$：$(3,3)$ 正四面体、$(3,4)$ 正八面体、$(4,3)$ 正六面体、$(3,5)$ 正二十面体、$(5,3)$ 正十二面体。",
          "detail": "五种凸正多面体的 $(p,q,f)$ 依次为：$(4,6,4)$、$(6,12,8)$、$(8,12,6)$、$(12,30,20)$、$(20,30,12)$。",
          "search_kw": "正多面体"
        },
        {
          "kind": "thm",
          "title": "Kuratowski非平面图判定",
          "core": "- **基础非平面图**：$K_5$（$p=5,q=10>3p-6=9$）与 $K_{3,3}$（无三角形，$p=6,q=9>2p-4=8$）。\n- **同胚**（$G\\sim H$）：两图可从同一图经边加细或二度点缩并得到。\n- **Kuratowski 定理**：$G$ 是可平面图 $\\iff G$ 不含与 $K_5$ 或 $K_{3,3}$ 同胚的子图。",
          "detail": "考场常用：欲证某图不可平面，直接在图中找出与 $K_5$ 或 $K_{3,3}$ 同胚的子图（允许边上串联若干 2 度顶点）。",
          "search_kw": "Kuratowski"
        },
        {
          "kind": "thm",
          "title": "Grinberg定理与H圈判别",
          "core": "设 $G$ 为 $p$ 阶平面哈密顿图，$C$ 为其 H-圈，$f_i, g_i$ 分别为 $C$ 内、外部由 $i$ 条边围成的面数（$i\\ge 3$），则：\n$$\\sum_{i\\ge 3}(i-2)f_i = p-2,\\; \\sum_{i\\ge 3}(i-2)g_i = p-2$$\n从而得必要判别式：$$\\sum_{i\\ge 3}(i-2)(f_i - g_i) = 0$$",
          "detail": "证明骨架：$C$ 内 $q'$ 条弦将内部分为 $f'=q'+1$ 个面，即 $\\sum f_i=q'+1$；\n而各面次数和 $\\sum i f_i = 2q'+p$，两式作 $(2)-2\\times(1)$ 得证。\n解题关键：若某边 $e$ 在 H-圈 $C$ 上，则共享 $e$ 的两个面必**一在 $C$ 内、一在 $C$ 外**，结合模同余即得矛盾。",
          "search_kw": "Grinberg"
        },
        {
          "kind": "def",
          "title": "顶点色数与Brooks定理",
          "core": "色数 $\\chi(G)$：使相邻顶点不同色的最少颜色数。\n- 常用值：$\\chi(K_p)=p$，$\\chi(T)=2$，$\\chi(C_{2n})=2$，$\\chi(C_{2n+1})=3$，$\\chi(G)=2 \\iff G$ 为非空偶图。\n- 贪心界：$\\chi(G) \\le \\Delta(G)+1$。\n- **Brooks 定理**：若连通图 $G$ 既非完全图也非奇圈，则 $\\chi(G) \\le \\Delta(G)$。",
          "detail": "$\\chi \\le \\Delta+1$ 归纳骨架：取顶点 $v$，对 $G-v$ 归纳着色，因 $\\deg(v) \\le \\Delta(G)$，邻点至多消耗 $\\Delta$ 种颜色，必剩至少 1 种颜色给 $v$。",
          "search_kw": "Brooks"
        },
        {
          "kind": "pattern",
          "title": "无三角形平面图4-着色模板",
          "core": "**结论**：任何无三角形简单平面图均为 **4-可着色的**（$\\chi(G)\\le 4$）。\n**归纳模板**：对顶点数 $p$ 归纳，$p\\le 4$ 显然；\n设 $p-1$ 阶成立。\n对 $p$ 阶无三角形平面图 $G$，由 $q\\le 2p-4$ 得 $2q \\le 4p-8 < 4p$，故必存在 $\\deg(v)\\le 3$ 的顶点 $v$。\n删 $v$ 对 $G-v$ 4-着色，$v$ 至多 3 个邻点只占 $\\le 3$ 色，取余下颜色染 $v$ 即毕。",
          "detail": "六色定理（一般平面图 $\\chi \\le 6$）采用完全相同的归纳模板，仅将边数界替换为 $q\\le 3p-6 \\implies \\delta(G)\\le 5$。",
          "search_kw": "着色"
        },
        {
          "kind": "pattern",
          "title": "五色定理(Heawood归纳)",
          "core": "**五色定理**：任意平面图均为 5-可着色的（$\\chi(G)\\le 5$）。\n对 $p$ 归纳，$p\\le 5$ 显然；\n设 $p+1$ 阶图取 $\\deg(v)\\le 5$，对 $G-v$ 5-着色：\n1. 若 $\\deg(v)\\le 4$ 或邻点未用满 5 色，直接取余色；\n2. 若 $\\deg(v)=5$ 且顺时针邻点 $v_1,\\dots,v_5$ 染 $c_1,\\dots,c_5$：考察 $G-v$ 中 $c_1,c_3$ 导出子图 $G_{13}$。\n若 $v_1,v_3$ 不同支，翻转 $v_1$ 支颜色 $c_1\\leftrightarrow c_3$ 后给 $v$ 染 $c_1$；\n若同支，由平面性 $v_2,v_4$ 必在 $G_{24}$ 不同支，翻转 $v_2$ 支颜色 $c_2\\leftrightarrow c_4$ 后给 $v$ 染 $c_2$。",
          "detail": "Kempe 链机理：若 $v_1,v_3$ 在 $G_{13}$ 连通，则该 $c_1$-$c_3$ 路与 $v$ 构成闭圈将 $v_2,v_4$ 隔在两侧；\n若 $v_2,v_4$ 亦在 $G_{24}$ 连通，两路必交叉，违背平面性。",
          "search_kw": "五色定理"
        },
        {
          "kind": "thm",
          "title": "Vizing边着色定理",
          "core": "边色数 $\\chi'(G)$：使相邻边不同色的最少颜色数。\n- **Vizing 定理**：对任意简单图 $G$，有\n$$\\Delta(G) \\le \\chi'(G) \\le \\Delta(G) + 1$$\n- **偶图特例（König）**：若 $G$ 为偶图，则 $\\chi'(G) = \\Delta(G)$。\n- 第一类图（$\\chi'=\\Delta$）：偶图、偶圈 $C_{2n}$、$K_{2n}$；\n第二类图（$\\chi'=\\Delta+1$）：奇圈 $C_{2n+1}$、$K_{2n+1}$。",
          "detail": "判别技巧：非平凡的奇阶正则图（$p=2k+1, \\Delta\\ge 1$）每色至多染 $k$ 条边，而总边数 $q=(2k+1)\\Delta/2 > k\\Delta$，故必属于第二类图（$\\chi'=\\Delta+1$）。",
          "search_kw": "Vizing"
        },
        {
          "kind": "trap",
          "title": "平面图与着色常见陷阱",
          "core": "1. $q\\le 3p-6$ 与 $q\\le 2p-4$ 均要求**简单图且 $p\\ge 3$**（$K_2$ 满足 $p=2$，不适用）。\n2. Grinberg 定理仅是平面图含 H-圈的**必要条件**，不能用于正面证明存在 H-圈。\n3. 平面图只保证 $\\delta(G)\\le 5$（存在至少一点度数 $\\le 5$），并非所有点度均 $\\le 5$。",
          "detail": "",
          "search_kw": "平面图"
        }
      ],
      "cheatsheet": [
        {
          "label": "欧拉公式",
          "formula": "连通：$p - q + f = 2$；$k$ 个分支：$p - q + f = k + 1$"
        },
        {
          "label": "平面边数界(p≥3)",
          "formula": "简单图：$q \\le 3p - 6$；无三角形简单图：$q \\le 2p - 4$"
        },
        {
          "label": "全n次面平面图",
          "formula": "$q = \\frac{n(p-2)}{n-2}$（极大平面图 $n=3 \\implies q=3p-6$）"
        },
        {
          "label": "平面图最小度界",
          "formula": "$\\delta(G) \\le 5$；无三角形 $\\delta(G) \\le 3$；$q < 30 \\implies \\delta(G) \\le 4$"
        },
        {
          "label": "凸正多面体条件",
          "formula": "$(d-2)(n-2) < 4 \\implies (n,d)\\in\\{(3,3),(3,4),(4,3),(3,5),(5,3)\\}$"
        },
        {
          "label": "Grinberg方程",
          "formula": "$\\sum_{i\\ge 3}(i-2)(f_i - g_i) = 0$（$f_i$ 圈内面，$g_i$ 圈外面）"
        },
        {
          "label": "Brooks定理",
          "formula": "$\\chi(G) \\le \\Delta(G)$（连通图且非 $K_p$、非奇圈 $C_{2n+1}$）"
        },
        {
          "label": "平面图色数界",
          "formula": "一般平面图 $\\chi(G) \\le 5$（四色定理 $\\le 4$）；无三角形 $\\chi(G) \\le 4$"
        },
        {
          "label": "Vizing边着色",
          "formula": "$\\Delta(G) \\le \\chi'(G) \\le \\Delta(G) + 1$（偶图 $\\chi'(G) = \\Delta(G)$）"
        }
      ]
    },
    {
      "chapter": 10,
      "title": "第10章 代数系统",
      "stage": 3,
      "exam_weight": "约 15%",
      "summary_line": "半群与理想结构，群公理、子群陪集与同态同构",
      "cards": [
        {
          "kind": "def",
          "title": "半群、幺半群与左右单位元",
          "core": "半群 $(S,\\circ)$ 仅需满足结合律；\n含单位元 $e$（$\\forall a\\in S,\\; e\\circ a=a\\circ e=a$）称幺半群 $(M,\\circ,e)$。\n若半群同时存在左单位元 $e_l$ 与右单位元 $e_r$，则 $e_l=e_r=e$ 且单位元唯一。\n有限半群是群 $\\iff \\forall s\\in S,\\; sS=S$ 且 $\\exists t\\in S,\\; St=S$。",
          "detail": "经典\n反例：$S=\\{\\begin{pmatrix}a & b\\\\ 0 & 0\\end{pmatrix}\\mid a,b\\in\\mathbf{N}\\}$ 对矩阵乘法构成不可换半群，有无穷多左单位元 $\\begin{pmatrix}1 & d\\\\ 0 & 0\\end{pmatrix}$，无右单位元。\n有限幺半群\n充要条件：$\\exists s,t\\in S$ 使 $sS=S$ 且 $St=S$（证明要点：左乘映射 $\\varphi(x)=sx$ 为有限集上满射故为双射，存在 $m\\ge 1$ 使 $\\varphi^m=I_S$，从而 $s^m$ 为左单位元）。",
          "search_kw": "半群"
        },
        {
          "kind": "thm",
          "title": "可逆元、幂等元与子结构",
          "core": "幂等元：$a\\circ a=a$；\n可逆元：既有左逆元 $a_l$ 又有右逆元 $a_r$，此时 $a_l=a_r=a^{-1}$ 唯一。\n幺半群中全体可逆元构成子幺半群（且构成群）；\n可换幺半群中全体幂等元构成子幺半群。",
          "detail": "封闭性骨架：可逆元由 $(ab)(b^{-1}a^{-1})=e$ 与 $(b^{-1}a^{-1})(ab)=e$ 封闭；\n幂等元由可换性 $(ab)^2=a^2b^2=ab$ 封闭（不可换时幂等元之积未必幂等）。\n子结构判定：非空子集 $B\\subseteq S$ 为子半群 $\\iff B\\circ B\\subseteq B$；\n$P\\subseteq M$ 为子幺半群 $\\iff e\\in P$ 且 $P\\circ P\\subseteq P$。\n任意多个子半群（或子幺半群）的非空交仍为子半群（或子幺半群）。",
          "search_kw": "可逆元"
        },
        {
          "kind": "def",
          "title": "左/右/双边理想与生成理想",
          "core": "设 $(S,\\circ)$ 为半群，$A\\subseteq S$ 非空：若 $S\\circ A\\subseteq A$ 称左理想；\n若 $A\\circ S\\subseteq A$ 称右理想；\n二者兼满足称（双边）理想。\n由 $A$ 生成的左理想为 $A\\cup SA$，生成右理想为 $A\\cup AS$，生成理想为 $A\\cup SA\\cup AS\\cup SAS$。",
          "detail": "左理想公式记忆：$S$ 在左乘 $A$ 仍落回 $A$。\n若 $(S,\\circ,e)$ 为幺半群，因 $e\\in S$ 有 $A\\subseteq SA$，生成左/右/双边理想分别简化为 $SA$、$AS$、$SAS$。\nRees 商半群：理想 $I$ 诱导等价关系 $aRb\\iff a=b$ 或 $a,b\\in I$，商集 $S/I$ 对运算 $[a]\\cdot[b]=[a\\circ b]$ 构成半群。",
          "search_kw": "理想"
        },
        {
          "kind": "thm",
          "title": "半群同态与 Cayley 定理",
          "core": "半群同态 $\\varphi:S\\to T$ 满足 $\\varphi(a\\circ b)=\\varphi(a)*\\varphi(b)$（幺半群另需 $\\varphi(e_1)=e_2$）。\n导出\n定理：半群满同态象仍为半群。\n由同态诱导的 $xE_\\varphi y\\iff \\varphi(x)=\\varphi(y)$ 是同余关系，且满射时 $M_1/E_\\varphi\\cong M_2$。\nCayley\n定理：任意幺半群 $(M,*,e)\\cong (L(M),\\circ,I_M)$。",
          "detail": "左变换半群 $L(S)=\\{\\rho_a\\mid a\\in S\\}$ 中 $\\rho_a(x)=a*x$；\n半群 $(S,*)$ 若满足右消去律则 $(S,*)\\cong(L(S),\\circ)$。\n同态基本\n性质：像 $\\varphi(M_1)$ 是 $M_2$ 的子幺半群，若 $a\\in M_1$ 可逆则 $\\varphi(a)$ 可逆且 $(\\varphi(a))^{-1}=\\varphi(a^{-1})$。",
          "search_kw": "同态"
        },
        {
          "kind": "def",
          "title": "群公理与元素的阶",
          "core": "群 $(G,\\circ)$ 等价\n公理：结合律 + 左单位元 + 左逆元（亦等价于半群满足左右消去律且方程 $ax=b,\\; ya=b$ 有解）。\n元素阶 $|a|=\\min\\{k\\in\\mathbf{Z}^+\\mid a^k=e\\}$；\n有限群中 $|a|\\mid |G|$，素数阶群必为循环群，$\\le 5$ 阶群必为交换群（最小非交换群为 $6$ 阶 $S_3$）。",
          "detail": "高频证明骨架：\n（1）$4$ 阶群可换：若有 $4$ 阶元则为循环群；\n否则非单位元阶均为 $2$，故 $x=x^{-1}$，从而 $xy=(xy)^{-1}=y^{-1}x^{-1}=yx$。\n（2）$6$ 阶群必含 $3$ 阶子群：若非单位元阶全为 $2$ 则群可换，任取 $a\\neq b$ 得 $4$ 阶子群 $\\{e,a,b,ab\\}$，与 $4\\nmid 6$ 矛盾，故必有 $3$ 阶或 $6$ 阶元。",
          "search_kw": "元素的阶"
        },
        {
          "kind": "pattern",
          "title": "子群判定与真子群之并",
          "core": "非空子集 $H\\subseteq G$ 为子群（$H\\le G$）的\n充要条件：$\\forall a,b\\in H,\\; ab^{-1}\\in H$；\n若 $H$ 有限，只需 $H\\neq\\varnothing$ 且 $HH\\subseteq H$。\n并集\n判别：$H_1\\cup H_2\\le G \\iff H_1\\subseteq H_2$ 或 $H_2\\subseteq H_1$。",
          "detail": "并集定理反证骨架：假设 $a\\in H_1\\setminus H_2$ 且 $b\\in H_2\\setminus H_1$，则 $ab\\in H_1\\cup H_2$；\n若 $ab\\in H_1$ 则 $b=a^{-1}(ab)\\in H_1$ 矛盾，若 $ab\\in H_2$ 则 $a=(ab)b^{-1}\\in H_2$ 矛盾。\n任意多个子群的交仍是子群。",
          "search_kw": "子群"
        },
        {
          "kind": "def",
          "title": "循环群与置换群",
          "core": "循环群 $G=(a)=\\{a^k\\mid k\\in\\mathbf{Z}\\}$ 必为交换群。\n无限循环群 $\\cong(\\mathbf{Z},+)$（生成元 $a^{\\pm 1}$）；\n$n$ 阶循环群 $\\cong(\\mathbf{Z}_n,\\oplus)$（生成元 $a^k$ 满足 $\\gcd(k,n)=1$，共 $\\varphi(n)$ 个），且对每个因子 $d\\mid n$ 有唯一 $d$ 阶子群。$n$ 次对称群 $S_n$ 阶为 $n!$，交错群 $A_n$（偶置换）阶为 $n!/2$。",
          "detail": "置换计算要点：任意置换可唯一分解为不相交轮换之积（不计次序），其阶等于各轮换长度的最小公倍数；\n$k$-轮换可写为 $k-1$ 个对换之积，故偶轮换为奇置换、奇轮换为偶置换。\n循环群的任意子群仍是循环群。",
          "search_kw": "置换"
        },
        {
          "kind": "thm",
          "title": "陪集与 Lagrange 定理",
          "core": "设 $H\\le G$，左陪集 $aH=\\{ah\\mid h\\in H\\}$ 满足 $aH=bH\\iff a^{-1}b\\in H$；\n全体左陪集构成 $G$ 的划分，且 $|aH|=|H|$。\nLagrange 定理（有限群）：$|G|=[G:H]\\cdot |H|$，故 $|H|\\mid |G|$ 且 $|a|\\mid |G|$。\n子群乘积计数公式：$|HK|=\\frac{|H||K|}{|H\\cap K|}$。",
          "detail": "高频应用（例：$|G|=n^2$，$n$ 阶子群 $H$ 满足 $\\forall x\\in G,\\; x^{-1}Hx\\cap H\\neq\\{e\\}$）：令 $N=x^{-1}Hx$，则 $|N|=n$；\n若 $x\\notin H$ 且 $H\\cap N=\\{e\\}$，由 $|HN|=|H||N|/|H\\cap N|=n^2=|G|$ 得 $G=HN$，进而 $x=h_1(x^{-1}h_2x)\\implies x=h_2h_1\\in H$ 矛盾。",
          "search_kw": "陪集"
        },
        {
          "kind": "thm",
          "title": "正规子群与商群",
          "core": "$N\\trianglelefteq G$（正规子群）等价条件：$\\forall g\\in G$\n$gN=Ng \\iff \\forall g\\in G$\n$gNg^{-1}\\subseteq N \\iff (aN)(bN)=(ab)N$。\n商群 $G/N=\\{aN\\mid a\\in G\\}$，阶为 $[G:N]=|G|/|N|$。\n指标 $[G:N]=2$ 的子群必为正规子群。",
          "detail": "典型正规子群：\n（1）交换群的任意子群；\n（2）群 $G$ 的中心 $Z(G)$；\n（3）换位子群 $G'$（由所有 $aba^{-1}b^{-1}$ 生成，因 $ghg^{-1}=(ghg^{-1}h^{-1})h\\in G'$，且 $G/G'$ 为交换群）；\n（4）任意群同态的核 $\\ker\\varphi$。",
          "search_kw": "正规子群"
        },
        {
          "kind": "thm",
          "title": "群同态基本定理与直积",
          "core": "群同态 $\\varphi:G_1\\to G_2$ 自动保单位元与逆元；\n核 $\\ker\\varphi=\\{x\\in G_1\\mid \\varphi(x)=e_2\\}\\trianglelefteq G_1$，象 $\\operatorname{Im}\\varphi\\le G_2$；\n$\\varphi$ 为单同态 $\\iff \\ker\\varphi=\\{e_1\\}$。\n同态基本\n定理：$G_1/\\ker\\varphi\\cong\\operatorname{Im}\\varphi$。\n直积 $G_1\\times G_2$ 中 $|(a,b)|=\\operatorname{lcm}(|a|,|b|)$，且 $\\mathbf{Z}_m\\times\\mathbf{Z}_n\\cong\\mathbf{Z}_{mn}\\iff\\gcd(m,n)=1$。",
          "detail": "经典同构：$\\varphi(x)=\\log_p x$（$p>0,p\\neq 1$）给出 $(\\mathbf{R}_+,\\times)\\cong(\\mathbf{R},+)$；\n$\\varphi(a)=a^{-1}$ 是 $G$ 的自同构 $\\iff G$ 为交换群；\n平面向量加法群同构于直积 $(\\mathbf{R}\\times\\mathbf{R},+)$。",
          "search_kw": "群同构"
        },
        {
          "kind": "trap",
          "title": "高频辨析与反例陷阱",
          "core": "1. 左单位元配右逆元（异边）不能保证成群，须同边（左+左或右+右）。\n2. Lagrange 定理逆命题不成立：$|G|$ 的因子 $d$ 未必对应 $d$ 阶子群（如 $A_4$ 阶 $12$，无 $6$ 阶子群）。\n3. 正规性不传递：$H\\trianglelefteq K$ 且 $K\\trianglelefteq G$ 不一定有 $H\\trianglelefteq G$。\n4. 一般半群生成理想是 $A\\cup SA\\cup AS\\cup SAS$，不可漏掉 $A$ 本身。",
          "detail": "有限群消去律必成群，但无限半群满足双边消去律未必成群（\n反例：$(\\mathbf{N}^+,+)$ 满足消去律却无单位元与逆元）。",
          "search_kw": "4阶群"
        }
      ],
      "cheatsheet": [
        {
          "label": "左右单位元唯一性",
          "formula": "$\\exists e_l,e_r\\in S \\implies e_l=e_r=e\\text{（唯一）}$"
        },
        {
          "label": "生成左/右/双边理想",
          "formula": "$A\\cup SA,\\; A\\cup AS,\\; A\\cup SA\\cup AS\\cup SAS\\text{（幺半群简为 }SA,AS,SAS\\text{）}$"
        },
        {
          "label": "子群判定",
          "formula": "$H\\neq\\varnothing\\text{ 且 }\\forall a,b\\in H,\\; ab^{-1}\\in H\\text{（有限时只需 }HH\\subseteq H\\text{）}$"
        },
        {
          "label": "子群之并充要条件",
          "formula": "$H_1\\cup H_2\\le G \\iff H_1\\subseteq H_2\\text{ 或 }H_2\\subseteq H_1$"
        },
        {
          "label": "Lagrange 定理",
          "formula": "$|G|=[G:H]\\cdot |H|,\\; |a|\\mid |G|\\text{（有限群）}$"
        },
        {
          "label": "子群乘积计数",
          "formula": "$|HK|=\\dfrac{|H|\\cdot |K|}{|H\\cap K|}$"
        },
        {
          "label": "正规子群等价刻画",
          "formula": "$gN=Ng \\iff gNg^{-1}\\subseteq N \\iff (aN)(bN)=(ab)N$"
        },
        {
          "label": "群同态基本定理",
          "formula": "$\\ker\\varphi\\trianglelefteq G_1,\\; G_1/\\ker\\varphi\\cong\\operatorname{Im}\\varphi$\n$\\varphi\\text{ 单}\\iff \\ker\\varphi=\\{e_1\\}$"
        },
        {
          "label": "直积阶与循环判定",
          "formula": "$|(a,b)|=\\operatorname{lcm}(|a|,|b|)$\n$\\mathbf{Z}_m\\times\\mathbf{Z}_n\\cong\\mathbf{Z}_{mn}\\iff \\gcd(m,n)=1$"
        }
      ]
    }
  ],
  "flashcards": [
    {
      "chapter": 1,
      "front": "$\\varnothing \\in \\varnothing$ 与 $\\varnothing \\subseteq \\varnothing$ 哪个成立？$2^\\varnothing$ 与 $2^{2^\\varnothing}$ 分别是什么？",
      "back": "$\\varnothing \\notin \\varnothing$（空集无元素），$\\varnothing \\subseteq \\varnothing$ 成立。$2^\\varnothing = \\{\\varnothing\\}$，$2^{2^\\varnothing} = \\{\\varnothing, \\{\\varnothing\\}\\}$，注意 $\\varnothing \\neq \\{\\varnothing\\}$。"
    },
    {
      "chapter": 1,
      "front": "集合包含关系 $A \\subseteq B$ 与幂集包含关系 $2^A \\subseteq 2^B$ 是否等价？如何简要互推？",
      "back": "等价（$A \\subseteq B \\iff 2^A \\subseteq 2^B$）。\n正向由 $E \\subseteq A \\subseteq B$ 得 $E \\in 2^B$；\n反向由 $A \\in 2^A \\subseteq 2^B$ 直接得 $A \\subseteq B$。"
    },
    {
      "chapter": 1,
      "front": "写出差对交的分配律，以及对称差 $\\triangle$ 中任意集合 $A$ 的逆元与消去律。",
      "back": "$A \\cap (B \\setminus C) = (A \\cap B) \\setminus (A \\cap C)$。\n在 $\\triangle$ 下 $A \\triangle A = \\varnothing$，故 $A$ 是自身逆元；\n由 $A \\triangle B = A \\triangle C$ 两边左作 $\\triangle A$ 即消去得 $B = C$。"
    },
    {
      "chapter": 1,
      "front": "正闭包 $A^+$ 与克林闭包 $A^*$ 的定义差别是什么？",
      "back": "$A^+ = \\bigcup_{n=1}^{\\infty} A^n$，$A^* = \\bigcup_{n=0}^{\\infty} A^n$；\n克林闭包比正闭包多出 $A^0 = \\{\\varepsilon\\}$（空串/零次幂）。"
    },
    {
      "chapter": 1,
      "front": "写出 $n$ 元全错排数 $D_n$ 的精确容斥公式及 $n$ 较大时的近似值。",
      "back": "$D_n = n!\\sum_{k=0}^n \\frac{(-1)^k}{k!} = n!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\cdots + \\frac{(-1)^n}{n!}\\right) \\approx \\frac{n!}{e}$。"
    },
    {
      "chapter": 1,
      "front": "写出欧拉函数 $\\varphi(n)$ 的乘积公式；计算 $[1,1000]$ 中不能被 $5,6,8$ 整除的整数个数时，同时被 $6,8$ 整除项应除以多少？",
      "back": "若 $n = \\prod_{i=1}^k p_i^{\\alpha_i}$，则 $\\varphi(n) = n\\prod_{i=1}^k \\left(1 - \\frac{1}{p_i}\\right)$。\n同时被 $6,8$ 整除等价于被 $\\operatorname{lcm}(6,8)=24$ 整除，应除以 $24$ 而非 $48$。"
    },
    {
      "chapter": 2,
      "front": "设 $|X|=m, |Y|=n$，从 $X$ 到 $Y$ 的映射、单射、满射与双射个数各为多少？",
      "back": "映射总数 $n^m$；\n单射数 $A_n^m = \\frac{n!}{(n-m)!}$（$m\\le n$）；\n满射数 $\\sum_{k=0}^{n-1}\\binom{n}{k}(-1)^k(n-k)^m$（$m\\ge n$）；\n双射数 $n!$（$m=n$）。"
    },
    {
      "chapter": 2,
      "front": "象 $f(\\cdot)$ 与原象 $f^{-1}(\\cdot)$ 对交集、差集、补集的作用有何本质区别？",
      "back": "原象 $f^{-1}$ 严格保持 $\\cup,\\cap,\\triangle,\\setminus,(\\cdot)^c$ 全部取等；\n象 $f$ 仅对并取等，而 $f(A\\cap B)\\subseteq f(A)\\cap f(B)$，$f(A\\setminus B)\\supseteq f(A)\\setminus f(B)$，$f(A^c)\\supseteq f(X)\\setminus f(A)$。"
    },
    {
      "chapter": 2,
      "front": "已知 $g \\circ f$ 为单射（或满射），能推出 $f, g$ 的什么性质？何时可由 $g \\circ f$ 满射推出 $f$ 满射？",
      "back": "$g \\circ f$ 单射 $\\implies f$ 单射；\n$g \\circ f$ 满射 $\\implies g$ 满射。\n当且仅当再附加条件“$g$ 为单射”时，可由 $g \\circ f$ 满射反证推出 $f$ 也满射。"
    },
    {
      "chapter": 2,
      "front": "映射 $f: X \\to Y$ 左可逆、右可逆、可逆的充要条件分别是什么？",
      "back": "左可逆 $\\iff f$ 为单射；\n右可逆 $\\iff f$ 为满射；\n可逆 $\\iff f$ 为双射。"
    },
    {
      "chapter": 2,
      "front": "如何将 $k$-轮换 $(i_1\\;i_2\\;\\cdots\\;i_k)$ 拆成对换乘积？如何证明 $S_n$ 中奇置换与偶置换各占 $n!/2$？",
      "back": "$(i_1\\;i_2\\;\\cdots\\;i_k) = (i_1\\;i_2)(i_1\\;i_3)\\cdots(i_1\\;i_k)$。\n取奇置换 $\\sigma$ 左乘奇置换集 $A$ 得 $\\sigma A$，由左消去律知 $|\\sigma A|=|A|$ 且 $\\sigma A \\subseteq B$（偶置换集），故 $|A|\\le|B|$；\n同理 $|B|\\le|A|$，得 $|A|=|B|=n!/2$。"
    },
    {
      "chapter": 2,
      "front": "写出 Erdős-Szekeres 定理结论，并说明其基于映射单射的抽屉原理证明构造。",
      "back": "$mn+1$ 个实数的序列必有长 $m+1$ 的递增子列或长 $n+1$ 的递减子列。\n反设最长分别 $\\le m,n$，将每项映到以它为首的最长增/减子列长度对 $(\\ell_i^+,\\ell_i^-) \\in [1,m]\\times[1,n]$，可证该映射为单射，导出 $mn+1 \\le mn$ 矛盾。"
    },
    {
      "chapter": 2,
      "front": "写出 $R(3,3)$、$R(4,3)$ 的值以及轨道-稳定子定理、Burnside 引理与 Pólya 定理公式。",
      "back": "$R(3,3)=6$，$R(4,3)=9$。\n轨道-稳定子：$|G|=|Z_k|\\cdot|E_k|$；\nBurnside：$l=\\frac{1}{|G|}\\sum_{g\\in G}c_1(g)$；\nPólya（$m$ 色）：$l=\\frac{1}{|G|}\\sum_{g\\in G}m^{c(g)}$。"
    },
    {
      "chapter": 3,
      "front": "在 $n$ 元集上，反对称关系的个数是多少？对称且反对称的关系有多少个？",
      "back": "反对称关系有 $2^n \\cdot 3^{n(n-1)/2}$ 个（对角线 $n$ 位任意取，每对共轭非对角位有 3 种合法取值）；\n同时对称且反对称等价于 $R\\subseteq I_X$，共有 $2^n$ 个。"
    },
    {
      "chapter": 3,
      "front": "判断正误：若 $|X|=n$ 且 $R\\subseteq X\\times X$，则必存在 $0\\le s<t\\le n^2$ 使得 $R^s=R^t$。",
      "back": "错误！反例为 $n=19$ 上由长度 $3,4,5,7$ 的循环构成的置换，最小正周期为 $420 > 19^2$。\n正确上界应由关系总数得 $0\\le s<t\\le 2^{n^2}$。"
    },
    {
      "chapter": 3,
      "front": "关系运算 $R\\circ(S\\cap T)$ 与 $(R\\circ S)\\cap(R\\circ T)$ 是否总相等？对称闭包与自反闭包可交换吗？",
      "back": "复合对交仅满足单向包含 $R\\circ(S\\cap T)\\subseteq(R\\circ S)\\cap(R\\circ T)$，一般不相等；\n自反闭包与对称闭包可交换，即 $r(s(R))=s(r(R))$。"
    },
    {
      "chapter": 3,
      "front": "如何将一般关系 $R$ 扩充为包含 $R$ 的最小等价关系 $e(R)$？$|X|=n$ 时传递闭包 $R^+$ 需复合到几次幂？",
      "back": "$e(R)=(R\\cup R^{-1})^*=I_X\\cup(R\\cup R^{-1})^+$（注意必须先做对称闭包再做传递闭包，不可颠倒）。$|X|=n$ 时 $R^+=\\bigcup_{i=1}^n R^i$。"
    },
    {
      "chapter": 3,
      "front": "给定映射 $f:X\\to Y$ 与等价关系 $\\cong$，诱导映射 $\\bar{f}:X/\\!\\cong\\to Y$ 良定义的条件是什么？它何时是单射？",
      "back": "$\\bar{f}([x])=f(x)$ 良定义（与代表元无关）$\\iff\\ \\cong$ 与 $f$ 相容（$\\cong\\,\\subseteq\\ker f$）；\n$\\bar{f}$ 为单射 $\\iff\\ \\cong\\,=\\ker f$。"
    },
    {
      "chapter": 3,
      "front": "有限偏序集和无限偏序集中，若子集 $B$ 只有唯一一个极小元，它一定是 $B$ 的最小元吗？",
      "back": "有限偏序集中一定成立；\n但无限偏序集中不一定成立。\n反例：在 $(\\mathbb{Z}\\cup\\{*\\},\\preccurlyeq)$ 中令 $\\mathbb{Z}$ 保持通常序且 $*$ 与所有整数不可比，则 $*$ 是唯一极小元，但不是最小元。"
    },
    {
      "chapter": 3,
      "front": "如何由自反且传递的关系 $R$（拟序）在商集上构造偏序？证明时最关键的一步是什么？",
      "back": "令 $x\\sim y\\iff xRy\\land yRx$，在 $X/\\!\\sim$ 上定义 $[x]\\preccurlyeq[y]\\iff xRy$。\n最关键是先证良定义（代表元替换不改变 $xRy$ 真值），再依次验证自反、反对称、传递。"
    },
    {
      "chapter": 4,
      "front": "用 Cantor 对角线法证明 $[0,1]$ 不可数时，为什么必须先约定“小数不以全 $9$ 结尾”？",
      "back": "因为 $0.999\\dots=1.000\\dots$ 等会导致同一实数有两种小数表示；\n如果不做约定，构造出的 $b$ 可能仅在数码形式上与某 $a_i$ 不同而数值相等，导致矛盾不成立。"
    },
    {
      "chapter": 4,
      "front": "可数个可数集的并集一定可数吗？可数个有限集的并集一定可数吗？",
      "back": "可数个可数集的并集一定可数（至少包含一个可数集且被可数无交并控制）；\n可数个有限集的并集是“至多可数”（可能为有限集，如全为空集或相同有限集）。"
    },
    {
      "chapter": 4,
      "front": "常见无穷基数运算 $a+c$、$a\\cdot c$、$a^a$、$c^c$ 的结果分别是什么（$a=\\aleph_0, c=|\\mathbb{R}|$）？",
      "back": "$a+c=c$，$a\\cdot c=c$，$a^a=2^a=c$，$c^c=2^c$。"
    },
    {
      "chapter": 4,
      "front": "证明 $c^c=2^c$ 时，构造的两个单射分别是什么？",
      "back": "设 $F=\\{f:[0,1]\\to\\mathbb{R}\\}$。\n单射 $\\psi:2^{[0,1]}\\to F$ 取特征函数 $\\chi_E$；\n单射 $\\varphi:F\\to 2^{[0,1]\\times\\mathbb{R}}$ 取函数图像 $\\{(x,f(x))\\mid x\\in[0,1]\\}$，再用 $|[0,1]\\times\\mathbb{R}|=c$ 与 C-B 定理。"
    },
    {
      "chapter": 4,
      "front": "要证明 $A$ 的基数严格小于 $B$（$|A|<|B|$），只需找到 $B$ 的一个真子集 $X\\subsetneq B$ 使得 $A\\sim X$ 吗？",
      "back": "不够！无限集可与自身真子集等势（如 $\\mathbb{N}\\sim 2\\mathbb{N}$）。\n必须同时证明 $A\\sim X\\subseteq B$（存在单射 $A\\to B$）且 $A\\not\\sim B$（不存在双射）。"
    },
    {
      "chapter": 4,
      "front": "Cantor-Bernstein 定理在解题中的核心作用是什么？",
      "back": "将“构造两无限集间的双射”转化为“分别构造 $A\\hookrightarrow B$ 和 $B\\hookrightarrow A$ 两个单射”，避开分段端点（如开闭区间 $[0,1]$ 与 $(0,1)$）的繁琐匹配。"
    },
    {
      "chapter": 5,
      "front": "永真式是否有主合取范式？永假式是否有主析取范式？极小项 $m_i$ 与极大项 $M_i$ 对真值 $0/1$ 的取否规则有何区别？",
      "back": "永真式**无**主合取范式，永假式**无**主析取范式（因要求至少含 $1$ 个项）。\n极小项 $m_i$ 中指派 $1$ 取原变元、$0$ 取否定；\n极大项 $M_i$ 中指派 $0$ 取原变元、$1$ 取否定。"
    },
    {
      "chapter": 5,
      "front": "如何区分形式系统的“完备性”与“完全性”？PC 系统满足哪一个？",
      "back": "**完备性**：所有语义永真式皆可证（$\\models A\\implies\\vdash A$）；\n**完全性**：对任意公式 $A$，$\\vdash A$ 或 $\\vdash\\neg A$ 必居其一。\nPC 是**完备的**，但**不完全**（反例 $A=P\\to Q$ 满足 $\\nvdash A$ 且 $\\nvdash\\neg A$）。"
    },
    {
      "chapter": 5,
      "front": "请默写 PC 中 $T_5, T_6, T_7, T_8$ 的公式及名称。",
      "back": "$T_5$（前件）：$(B\\to C)\\to((A\\to B)\\to(A\\to C))$；\n$T_6$（置换）：$(A\\to(B\\to C))\\to(B\\to(A\\to C))$；\n$T_7$（后件/传递）：$(A\\to B)\\to((B\\to C)\\to(A\\to C))$；\n$T_8$（矛盾式肯定后件）：$(\\neg A\\to A)\\to A$。"
    },
    {
      "chapter": 5,
      "front": "禁用演绎定理时，遇到目标 $\\vdash(\\neg A\\to B)\\to C$ 或 $\\vdash(A\\to B)\\to C$ 应优先选用哪条 PC 定理拆解？",
      "back": "优先选用前件合并定理 $T_{14}: (A\\to C)\\to((B\\to C)\\to((\\neg A\\to B)\\to C))$ 或其变体 $T_{14'}: (\\neg A\\to C)\\to((B\\to C)\\to((A\\to B)\\to C))$，将目标归约为 $A\\to C$（或 $\\neg A\\to C$）与 $B\\to C$。"
    },
    {
      "chapter": 5,
      "front": "FC 公理 $A_4: \\forall v A\\to A_t^v$ 与 $A_6: A\\to\\forall v A$ 各自的合法前提是什么？",
      "back": "$A_4$ 要求项 $t$ 对 $v$ **可代入**（$t$ 中不含 $A$ 中的约束变元，防止变量捕获）；\n$A_6$ 要求变元 $v$ 在公式 $A$ 中**无自由出现**。"
    },
    {
      "chapter": 5,
      "front": "FC 中一般全称推广（UG）与存在消除（ES）对自由变元的限制分别是什么？",
      "back": "**UG**（$\\Gamma\\vdash A\\Rightarrow\\Gamma\\vdash\\forall v A$）要求 $v$ 不在 $\\Gamma$ 任一公式中自由出现；\n**ES**（$\\Gamma\\vdash\\exists v A,\\,\\Gamma;A\\vdash B\\Rightarrow\\Gamma\\vdash B$）要求 $v$ 不在 $\\Gamma$ 及 $B$ 中自由出现。"
    },
    {
      "chapter": 5,
      "front": "在等值演算中，将量词从蕴涵前件移到整个公式最前端时，$\\forall x(P(x)\\to B)$ 与 $\\exists x(P(x)\\to B)$（$B$ 不含 $x$）分别等价于什么？",
      "back": "$\\forall x(P(x)\\to B)\\Leftrightarrow\\exists x P(x)\\to B$；\n$\\exists x(P(x)\\to B)\\Leftrightarrow\\forall x P(x)\\to B$（前件中的量词移至蕴涵外时，全称与存在互换）。"
    },
    {
      "chapter": 6,
      "front": "若 $p$ 阶简单图 $G$ 满足 $\\forall uv\\notin E,\\ \\deg u+\\deg v \\ge p-1$，能推出什么连通与距离性质？",
      "back": "$G$ 必连通，且任意两顶点距离 $d(u,v)\\le 2$（即图直径至多为 $2$）。"
    },
    {
      "chapter": 6,
      "front": "如何判定图 $G$ 是否为偶图（二分图）？请给出充要条件与划分类构造法。",
      "back": "充要条件：$G$ 中所有圈长均为偶数（不含奇圈）。\n构造法：任取基点 $u$，按距 $u$ 最短路长度的奇偶性划分为 $V_1,V_2$。"
    },
    {
      "chapter": 6,
      "front": "连通图 $G$ 恰有 $2n$ ($n\\ge 1$) 个奇度顶点，至少需要多少条欧拉开迹覆盖全部边？",
      "back": "恰好需要 $n$ 条欧拉开迹；\n$n=1$（$2$ 个奇度点）时存在单条欧拉开迹，$n=0$ 时为欧拉图。"
    },
    {
      "chapter": 6,
      "front": "哈密顿图必须满足 $\\forall \\emptyset\\neq S\\subseteq V,\\ \\omega(G-S)\\le |S|$，它能作为哈密顿图的充分条件吗？",
      "back": "不能，仅为必要条件！不满足必非 H 图，但满足条件的图（如 Petersen 图）仍可能不是 H 图。"
    },
    {
      "chapter": 6,
      "front": "写出 Ore 定理关于 $p\\ge 3$ 阶简单图存在哈密顿圈和哈密顿路的度数和条件。",
      "back": "任意不相邻顶点满足 $\\deg u+\\deg v \\ge p$ 则有哈密顿圈；\n满足 $\\ge p-1$ 则有哈密顿路。"
    },
    {
      "chapter": 6,
      "front": "自补图 $G \\cong G^c$ 的阶数 $p$ 与边数 $q$ 必须满足什么条件？",
      "back": "边数 $q = \\frac{p(p-1)}{4}$，故顶点数必须满足 $p \\equiv 0$ 或 $1 \\pmod 4$。"
    },
    {
      "chapter": 7,
      "front": "非平凡树（$p\\ge 2$）至少有几个叶子？含 $k$ 个分支的 $p$ 阶森林有多少条边？",
      "back": "非平凡树至少有 $2$ 个叶子（由最长路两端点度为 $1$ 证得）；\n$k$ 支森林边数为 $q = p - k$。"
    },
    {
      "chapter": 7,
      "front": "树中度为 $i$ 的顶点数为 $n_i$，请写出叶子数 $n_1$ 关于 $n_3, n_4, \\dots$ 的公式。",
      "back": "$n_1 = 2 + n_3 + 2n_4 + \\cdots + (k-2)n_k = 2 + \\sum_{i\\ge 3}(i-2)n_i$。"
    },
    {
      "chapter": 7,
      "front": "一棵树的中心可能包含几个顶点？剥叶归纳证明的关键性质是什么？",
      "back": "恰有 $1$ 个顶点或 $2$ 个相邻顶点。\n关键\n性质：同时删去所有叶子后，余下各点偏心率均减 $1$，中心点集合保持不变。"
    },
    {
      "chapter": 7,
      "front": "在正则二叉树中，外路径总长 $E$、内路径总长 $I$ 与内点数 $i$ 满足什么等式？高 $h$ 二叉树最多多少顶点？",
      "back": "满足 $E = I + 2i$；\n高度为 $h$（根深度为 $0$）的二叉树最多有 $2^{h+1}-1$ 个顶点，最少 $h+1$ 个。"
    },
    {
      "chapter": 7,
      "front": "桥的端点一定是割点吗？何时桥的端点必为割点？",
      "back": "不一定（\n反例：$K_2$ 的端点非割点）。\n当桥的端点度数大于 $1$ 时，该端点必为割点。"
    },
    {
      "chapter": 7,
      "front": "连通图中任意圈 $C$ 与任意割集 $S$、以及生成树 $T$ 与割集 $S$ 的公共边数分别有何性质？",
      "back": "$|C\\cap S|$ 必为偶数；\n生成树 $T$ 与割集 $S$ 至少有 $1$ 条公共边（$|E(T)\\cap S|\\ge 1$）。"
    },
    {
      "chapter": 8,
      "front": "某图最小度 $\\delta(G)=3$，能否断定 $\\kappa(G)=\\lambda(G)$？若改为 3-正则图（三次图）呢？",
      "back": "一般图不能，任意 $0 \\le a \\le b \\le 3$ 皆可构造出 $\\kappa=a,\\lambda=b,\\delta=3$ 的图；\n但若是**三次图**，则恒有 $\\kappa(G)=\\lambda(G)$。"
    },
    {
      "chapter": 8,
      "front": "对无孤立点的 $p$ 阶偶图 $G$，其参数 $\\alpha_0,\\beta_0,\\alpha_1,\\beta_1$ 满足哪三个核心等式？",
      "back": "Gallai 恒等式：$\\alpha_0 + \\beta_0 = p$，$\\alpha_1 + \\beta_1 = p$；\n偶图 König\n定理：$\\alpha_0 = \\beta_1$（进而 $\\beta_0 = \\alpha_1$）。"
    },
    {
      "chapter": 8,
      "front": "判断正误：最小点覆盖一定是极小点覆盖；极小支配集一定是最小支配集。",
      "back": "前半句**正确**；\n后半句**错误**（极小支配集仅满足不能删点缩小，但基数未必最小）。"
    },
    {
      "chapter": 8,
      "front": "网络达到最大流时，对应 $s$-$t$ 最小割 $(S,T)$ 上的前向弧与反向弧处于什么流量状态？",
      "back": "所有前向弧（$S\\to T$）均饱和（$f(a)=w(a)$），所有反向弧（$T\\to S$）均零流（$f(a)=0$）。"
    },
    {
      "chapter": 8,
      "front": "写出二分图 $G=(X,Y,E)$ 存在饱和 $X$ 的匹配的 Hall 充要条件及其 SDR 对应形式。",
      "back": "Hall 条件：$\\forall A\\subseteq X,\\ |\\Gamma(A)| \\ge |A|$；\nSDR 条件：$\\forall I\\subseteq\\{1,\\dots,n\\},\\ |\\bigcup_{i\\in I}A_i| \\ge |I|$。"
    },
    {
      "chapter": 8,
      "front": "简单图满足 $\\delta(G) \\ge \\lfloor p/2 \\rfloor$ 时，其边连通度 $\\lambda(G)$ 等于什么？",
      "back": "$\\lambda(G) = \\delta(G)$（由抽屉原理较小支阶数 $\\le \\lfloor p/2 \\rfloor \\le \\delta$，结合度求和即得 $\\lambda \\ge \\delta$）。"
    },
    {
      "chapter": 8,
      "front": "图 $K_2$（两点一边）的点连通度 $\\kappa(K_2)$ 是多少？依据是什么？",
      "back": "$\\kappa(K_2)=1$。\n因为点连通度定义为使图成为不连通图**或平凡图**所需删去的最少顶点数，删去 1 点即得平凡图 $K_1$。"
    },
    {
      "chapter": 8,
      "front": "Gale-Shapley 男性求婚算法中，为什么不会有男性被所有女性拒绝而单身？",
      "back": "因为女性一旦收到表白便永不单身；\n若某男被全部 $n$ 位女性拒绝，说明 $n$ 位女性均非单身，与男女各 $n$ 人且有一男单身矛盾。"
    },
    {
      "chapter": 9,
      "front": "套用平面图边数界 $q\\le 3p-6$ 与 $q\\le 2p-4$ 时，必须检查哪两个前提？",
      "back": "① 必须是**简单图**（无重边自环）；\n② 顶点数 **$p \\ge 3$**（如 $K_2$ 有 $p=2,q=1$ 不满足 $3p-6$）。"
    },
    {
      "chapter": 9,
      "front": "为什么边数 $q < 30$ 的简单平面图必满足最小度 $\\delta(G) \\le 4$？",
      "back": "反证：若 $\\delta \\ge 5$，则 $5p \\le 2q \\le 6p-12 \\implies p \\ge 12$，于是 $q \\ge 5p/2 \\ge 30$，矛盾。"
    },
    {
      "chapter": 9,
      "front": "欧拉公式如何推出凸正多面体只有 5 种？给出核心整数不等式。",
      "back": "由 $dp=2q=nf$ 代入 $p-q+f=2$ 得 $\\frac{1}{d}+\\frac{1}{n} = \\frac{1}{2}+\\frac{1}{q} > \\frac{1}{2} \\iff (d-2)(n-2)<4$，仅得 $(3,3),(3,4),(4,3),(3,5),(5,3)$ 五组正整数解。"
    },
    {
      "chapter": 9,
      "front": "写出 Kuratowski 定理内容，并指出 $K_5$ 与 $K_{3,3}$ 分别违背了哪条边数界。",
      "back": "$G$ 可平面 $\\iff G$ 不含与 $K_5$ 或 $K_{3,3}$ 同胚的子图。$K_5$ 违背 $q\\le 3p-6$（$10>9$）；\n$K_{3,3}$ 无三角形，违背 $q\\le 2p-4$（$9>8$）。"
    },
    {
      "chapter": 9,
      "front": "在 Grinberg 定理判别中，若边 $e$ 位于 Hamilton 圈 $C$ 上，则以 $e$ 为公共边界的两个面在 $C$ 中位置如何？",
      "back": "这两个面必**一个在 $C$ 内部（计入 $f$），一个在 $C$ 外部（计入 $g$）**。"
    },
    {
      "chapter": 9,
      "front": "无三角形简单平面图为什么一定是 4-可着色的？归纳证明的关键依据是什么？",
      "back": "由无三角形平面图界 $q \\le 2p-4$ 得 $2q \\le 4p-8 < 4p$，故必有顶点度数 $\\le 3$；\n删去该点对 $G-v$ 归纳 4-着色后，其邻点至多占 3 色，必余至少 1 色。"
    },
    {
      "chapter": 9,
      "front": "简述 Brooks 定理与 Vizing 定理各自给出的上界及特例。",
      "back": "Brooks（点着色）：连通且非 $K_p$、非奇圈时 $\\chi(G) \\le \\Delta(G)$；\nVizing（边着色）：简单图恒有 $\\Delta(G) \\le \\chi'(G) \\le \\Delta(G)+1$（偶图恒取 $\\Delta(G)$）。"
    },
    {
      "chapter": 10,
      "front": "半群中存在多个左单位元时，是否可能同时存在右单位元？",
      "back": "不可能。\n若半群同时存在左单位元 $e_l$ 和右单位元 $e_r$，则必有 $e_l=e_l\\circ e_r=e_r$，单位元唯一。"
    },
    {
      "chapter": 10,
      "front": "一般半群 $(S,\\circ)$ 中非空子集 $A$ 生成的左理想与双边理想分别是什么？若 $S$ 是幺半群呢？",
      "back": "半群中分别为 $A\\cup SA$ 与 $A\\cup SA\\cup AS\\cup SAS$；\n幺半群中因 $e\\in S$ 使 $A\\subseteq SA$，分别化简为 $SA$ 与 $SAS$。"
    },
    {
      "chapter": 10,
      "front": "幺半群 $(M,\\circ,e)$ 中“全体可逆元”和“全体幂等元”分别在什么条件下构成子幺半群？",
      "back": "全体可逆元恒构成子幺半群（且构成群）；\n全体幂等元需在可换幺半群中才必构成子幺半群。"
    },
    {
      "chapter": 10,
      "front": "设 $H_1,H_2\\le G$，何时 $H_1\\cup H_2$ 仍是 $G$ 的子群？$H_1\\cap H_2$ 呢？",
      "back": "$H_1\\cup H_2\\le G \\iff H_1\\subseteq H_2$ 或 $H_2\\subseteq H_1$；\n而任意子群的交 $H_1\\cap H_2$ 恒为 $G$ 的子群。"
    },
    {
      "chapter": 10,
      "front": "最小非交换群的阶是多少？如何证明 $4$ 阶群必为交换群？",
      "back": "最小非交换群是 $6$ 阶对称群 $S_3$。$4$ 阶群若有 $4$ 阶元则为循环群（可换）；\n否则非单位元阶全为 $2$，由 $x=x^{-1}$ 得 $xy=(xy)^{-1}=y^{-1}x^{-1}=yx$。"
    },
    {
      "chapter": 10,
      "front": "有限群 $G$ 的阶为 $n$ 且 $d\\mid n$，是否必有 $d$ 阶子群？若是 $n$ 阶循环群呢？",
      "back": "一般有限群未必（Lagrange 定理逆命题不成立，如 $12$ 阶群 $A_4$ 无 $6$ 阶子群）；\n但 $n$ 阶循环群对每个 $d\\mid n$ 都有唯一一个 $d$ 阶子群。"
    },
    {
      "chapter": 10,
      "front": "如何通过 $\\ker\\varphi$ 判定群同态 $\\varphi:G_1\\to G_2$ 为单同态？商群 $G_1/\\ker\\varphi$ 同构于什么？",
      "back": "$\\varphi$ 为单同态 $\\iff \\ker\\varphi=\\{e_1\\}$。\n由群同态基本定理，$\\ker\\varphi\\trianglelefteq G_1$ 且 $G_1/\\ker\\varphi\\cong\\operatorname{Im}\\varphi$。"
    },
    {
      "chapter": 10,
      "front": "群 $G$ 中指标 $[G:N]=2$ 的子群 $N$ 是否必为正规子群？换位子群呢？",
      "back": "二者均必为正规子群：指标为 $2$ 时除 $N$ 外仅余一个陪集 $G\\setminus N$，左右陪集必重合；\n换位子群满足 $ghg^{-1}=(ghg^{-1}h^{-1})h\\in G'$，且 $G/G'$ 为交换群。"
    }
  ],
  "pc_drills": [
    {
      "id": "pc_01",
      "title": "2025秋A卷第5题：蕴涵传递性（仅用 A1, A2, rmp）",
      "goal": "\\vdash (A \\to B) \\to ((B \\to C) \\to (A \\to C))",
      "constraint": "仅用 A1, A2 与 rmp（禁用演绎定理及导出定理）",
      "idea": "先用 A1 与 A2 推出 T5 形式的 (B->C)->((A->B)->(A->C))（第1~7步），再用 A2 下沉并用 A1 引入 (A->B)（第8~15步）",
      "steps": [
        {
          "no": 1,
          "formula": "(B \\to C) \\to (A \\to (B \\to C))",
          "reason": "A1"
        },
        {
          "no": 2,
          "formula": "(A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))",
          "reason": "A2"
        },
        {
          "no": 3,
          "formula": "((A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))) \\to ((B \\to C) \\to ((A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))))",
          "reason": "A1"
        },
        {
          "no": 4,
          "formula": "(B \\to C) \\to ((A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C)))",
          "reason": "2, 3, rmp"
        },
        {
          "no": 5,
          "formula": "((B \\to C) \\to ((A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C)))) \\to (((B \\to C) \\to (A \\to (B \\to C))) \\to ((B \\to C) \\to ((A \\to B) \\to (A \\to C))))",
          "reason": "A2"
        },
        {
          "no": 6,
          "formula": "((B \\to C) \\to (A \\to (B \\to C))) \\to ((B \\to C) \\to ((A \\to B) \\to (A \\to C)))",
          "reason": "4, 5, rmp"
        },
        {
          "no": 7,
          "formula": "(B \\to C) \\to ((A \\to B) \\to (A \\to C))",
          "reason": "1, 6, rmp"
        },
        {
          "no": 8,
          "formula": "((B \\to C) \\to ((A \\to B) \\to (A \\to C))) \\to (((B \\to C) \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C)))",
          "reason": "A2"
        },
        {
          "no": 9,
          "formula": "((B \\to C) \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C))",
          "reason": "7, 8, rmp"
        },
        {
          "no": 10,
          "formula": "(A \\to B) \\to ((B \\to C) \\to (A \\to B))",
          "reason": "A1"
        },
        {
          "no": 11,
          "formula": "(((B \\to C) \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C))) \\to ((A \\to B) \\to (((B \\to C) \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C))))",
          "reason": "A1"
        },
        {
          "no": 12,
          "formula": "(A \\to B) \\to (((B \\to C) \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C)))",
          "reason": "9, 11, rmp"
        },
        {
          "no": 13,
          "formula": "((A \\to B) \\to (((B \\to C) \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C)))) \\to (((A \\to B) \\to ((B \\to C) \\to (A \\to B))) \\to ((A \\to B) \\to ((B \\to C) \\to (A \\to C))))",
          "reason": "A2"
        },
        {
          "no": 14,
          "formula": "((A \\to B) \\to ((B \\to C) \\to (A \\to B))) \\to ((A \\to B) \\to ((B \\to C) \\to (A \\to C)))",
          "reason": "12, 13, rmp"
        },
        {
          "no": 15,
          "formula": "(A \\to B) \\to ((B \\to C) \\to (A \\to C))",
          "reason": "10, 14, rmp"
        }
      ]
    },
    {
      "id": "pc_02",
      "title": "2024秋模拟第4(2)题（例5.39）：前件合并变体",
      "goal": "\\vdash ((A \\to B) \\to C) \\to ((A \\to C) \\to C)",
      "constraint": "禁用演绎定理（可用 A1~A3、T1~T15 与 rmp）",
      "idea": "直接套用 T14 得到 ((A->B)->C)->((A->C)->((¬(A->B)->A)->C))，再用 T6 置换并由 T3+T13 消去前提 ¬(A->B)->A",
      "steps": [
        {
          "no": 1,
          "formula": "\\neg A \\to (A \\to B)",
          "reason": "T3"
        },
        {
          "no": 2,
          "formula": "(\\neg A \\to (A \\to B)) \\to (\\neg(A \\to B) \\to A)",
          "reason": "T13"
        },
        {
          "no": 3,
          "formula": "\\neg(A \\to B) \\to A",
          "reason": "1, 2, rmp"
        },
        {
          "no": 4,
          "formula": "((A \\to B) \\to C) \\to ((A \\to C) \\to ((\\neg(A \\to B) \\to A) \\to C))",
          "reason": "T14"
        },
        {
          "no": 5,
          "formula": "((A \\to C) \\to ((\\neg(A \\to B) \\to A) \\to C)) \\to ((\\neg(A \\to B) \\to A) \\to ((A \\to C) \\to C))",
          "reason": "T6"
        },
        {
          "no": 6,
          "formula": "(((A \\to B) \\to C) \\to ((A \\to C) \\to ((\\neg(A \\to B) \\to A) \\to C))) \\to ((((A \\to C) \\to ((\\neg(A \\to B) \\to A) \\to C)) \\to ((\\neg(A \\to B) \\to A) \\to ((A \\to C) \\to C))) \\to (((A \\to B) \\to C) \\to ((\\neg(A \\to B) \\to A) \\to ((A \\to C) \\to C))))",
          "reason": "T7"
        },
        {
          "no": 7,
          "formula": "(((A \\to C) \\to ((\\neg(A \\to B) \\to A) \\to C)) \\to ((\\neg(A \\to B) \\to A) \\to ((A \\to C) \\to C))) \\to (((A \\to B) \\to C) \\to ((\\neg(A \\to B) \\to A) \\to ((A \\to C) \\to C)))",
          "reason": "4, 6, rmp"
        },
        {
          "no": 8,
          "formula": "((A \\to B) \\to C) \\to ((\\neg(A \\to B) \\to A) \\to ((A \\to C) \\to C))",
          "reason": "5, 7, rmp"
        },
        {
          "no": 9,
          "formula": "(((A \\to B) \\to C) \\to ((\\neg(A \\to B) \\to A) \\to ((A \\to C) \\to C))) \\to ((\\neg(A \\to B) \\to A) \\to (((A \\to B) \\to C) \\to ((A \\to C) \\to C)))",
          "reason": "T6"
        },
        {
          "no": 10,
          "formula": "(\\neg(A \\to B) \\to A) \\to (((A \\to B) \\to C) \\to ((A \\to C) \\to C))",
          "reason": "8, 9, rmp"
        },
        {
          "no": 11,
          "formula": "((A \\to B) \\to C) \\to ((A \\to C) \\to C)",
          "reason": "3, 10, rmp"
        }
      ]
    },
    {
      "id": "pc_03",
      "title": "2023秋A卷第4(2)题（例5.18）：下沉逆向律",
      "goal": "\\vdash ((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))",
      "constraint": "禁用三段论简写与演绎定理（可用 A1, T5, T6, T7 与 rmp）",
      "idea": "用 A1 与 T7 得到 ((A->B)->C)->(B->C)，再用 T5 引入前件 A，最后借助 T6 置换与 T7 传递收尾",
      "steps": [
        {
          "no": 1,
          "formula": "B \\to (A \\to B)",
          "reason": "A1"
        },
        {
          "no": 2,
          "formula": "(B \\to (A \\to B)) \\to (((A \\to B) \\to C) \\to (B \\to C))",
          "reason": "T7"
        },
        {
          "no": 3,
          "formula": "((A \\to B) \\to C) \\to (B \\to C)",
          "reason": "1, 2, rmp"
        },
        {
          "no": 4,
          "formula": "(((A \\to B) \\to C) \\to (B \\to C)) \\to ((A \\to ((A \\to B) \\to C)) \\to (A \\to (B \\to C)))",
          "reason": "T5"
        },
        {
          "no": 5,
          "formula": "(A \\to ((A \\to B) \\to C)) \\to (A \\to (B \\to C))",
          "reason": "3, 4, rmp"
        },
        {
          "no": 6,
          "formula": "((A \\to B) \\to (A \\to C)) \\to (A \\to ((A \\to B) \\to C))",
          "reason": "T6"
        },
        {
          "no": 7,
          "formula": "(((A \\to B) \\to (A \\to C)) \\to (A \\to ((A \\to B) \\to C))) \\to (((A \\to ((A \\to B) \\to C)) \\to (A \\to (B \\to C))) \\to (((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))))",
          "reason": "T7"
        },
        {
          "no": 8,
          "formula": "((A \\to ((A \\to B) \\to C)) \\to (A \\to (B \\to C))) \\to (((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C)))",
          "reason": "6, 7, rmp"
        },
        {
          "no": 9,
          "formula": "((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))",
          "reason": "5, 8, rmp"
        }
      ]
    },
    {
      "id": "pc_04",
      "title": "定理 T1：自含定理",
      "goal": "\\vdash A \\to A",
      "constraint": "仅用 A1, A2 与 rmp（禁用演绎定理）",
      "idea": "在公理 A2 中令 C=A 并令 B 替换为 (B->A)，将两段 A1 经由 rmp 消去中间项",
      "steps": [
        {
          "no": 1,
          "formula": "(A \\to ((B \\to A) \\to A)) \\to ((A \\to (B \\to A)) \\to (A \\to A))",
          "reason": "A2"
        },
        {
          "no": 2,
          "formula": "A \\to ((B \\to A) \\to A)",
          "reason": "A1"
        },
        {
          "no": 3,
          "formula": "(A \\to (B \\to A)) \\to (A \\to A)",
          "reason": "1, 2, rmp"
        },
        {
          "no": 4,
          "formula": "A \\to (B \\to A)",
          "reason": "A1"
        },
        {
          "no": 5,
          "formula": "A \\to A",
          "reason": "3, 4, rmp"
        }
      ]
    },
    {
      "id": "pc_05",
      "title": "定理 T2：前件引入定理",
      "goal": "A \\vdash B \\to A",
      "constraint": "仅用 A1 与 rmp（禁用演绎定理）",
      "idea": "直接对已知定理 A 套用肯定后件公理 A1 即得 B->A",
      "steps": [
        {
          "no": 1,
          "formula": "A \\to (B \\to A)",
          "reason": "A1"
        },
        {
          "no": 2,
          "formula": "A",
          "reason": "已知前提"
        },
        {
          "no": 3,
          "formula": "B \\to A",
          "reason": "1, 2, rmp"
        }
      ]
    },
    {
      "id": "pc_06",
      "title": "定理 T3：否定前件（爆炸律）",
      "goal": "\\vdash \\neg A \\to (A \\to B)",
      "constraint": "禁用演绎定理（用 A1, A2, A3, T2 与 rmp）",
      "idea": "由公理 A3: (¬B->¬A)->(A->B) 用 T2 引入前件 ¬A，再由 A2 下沉后结合 A1 消去 ¬A->(¬B->¬A)",
      "steps": [
        {
          "no": 1,
          "formula": "(\\neg B \\to \\neg A) \\to (A \\to B)",
          "reason": "A3"
        },
        {
          "no": 2,
          "formula": "\\neg A \\to ((\\neg B \\to \\neg A) \\to (A \\to B))",
          "reason": "1, T2"
        },
        {
          "no": 3,
          "formula": "(\\neg A \\to ((\\neg B \\to \\neg A) \\to (A \\to B))) \\to ((\\neg A \\to (\\neg B \\to \\neg A)) \\to (\\neg A \\to (A \\to B)))",
          "reason": "A2"
        },
        {
          "no": 4,
          "formula": "(\\neg A \\to (\\neg B \\to \\neg A)) \\to (\\neg A \\to (A \\to B))",
          "reason": "2, 3, rmp"
        },
        {
          "no": 5,
          "formula": "\\neg A \\to (\\neg B \\to \\neg A)",
          "reason": "A1"
        },
        {
          "no": 6,
          "formula": "\\neg A \\to (A \\to B)",
          "reason": "4, 5, rmp"
        }
      ]
    },
    {
      "id": "pc_07",
      "title": "定理 T5：前件定理",
      "goal": "\\vdash (B \\to C) \\to ((A \\to B) \\to (A \\to C))",
      "constraint": "禁用演绎定理（用 A1, A2, T2 与 rmp）",
      "idea": "对公理 A2 用 T2 引入前件 B->C，再用 A2 下沉并结合 A1 消去 (B->C)->(A->(B->C))",
      "steps": [
        {
          "no": 1,
          "formula": "(A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))",
          "reason": "A2"
        },
        {
          "no": 2,
          "formula": "(B \\to C) \\to ((A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C)))",
          "reason": "1, T2"
        },
        {
          "no": 3,
          "formula": "((B \\to C) \\to ((A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C)))) \\to (((B \\to C) \\to (A \\to (B \\to C))) \\to ((B \\to C) \\to ((A \\to B) \\to (A \\to C))))",
          "reason": "A2"
        },
        {
          "no": 4,
          "formula": "((B \\to C) \\to (A \\to (B \\to C))) \\to ((B \\to C) \\to ((A \\to B) \\to (A \\to C)))",
          "reason": "2, 3, rmp"
        },
        {
          "no": 5,
          "formula": "(B \\to C) \\to (A \\to (B \\to C))",
          "reason": "A1"
        },
        {
          "no": 6,
          "formula": "(B \\to C) \\to ((A \\to B) \\to (A \\to C))",
          "reason": "4, 5, rmp"
        }
      ]
    },
    {
      "id": "pc_08",
      "title": "定理 T6：前件置换定理（仅用 A1, A2, rmp）",
      "goal": "\\vdash (A \\to (B \\to C)) \\to (B \\to (A \\to C))",
      "constraint": "仅用 A1, A2 与 rmp（禁用演绎定理与 T2）",
      "idea": "先导出 ((A->B)->(A->C))->(B->(A->C))（第1~14步），再左端用 A1 引入 X=A->(B->C) 后由 A2 下沉（第15~19步）",
      "steps": [
        {
          "no": 1,
          "formula": "(A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))",
          "reason": "A2"
        },
        {
          "no": 2,
          "formula": "((A \\to B) \\to (A \\to C)) \\to (B \\to ((A \\to B) \\to (A \\to C)))",
          "reason": "A1"
        },
        {
          "no": 3,
          "formula": "(B \\to ((A \\to B) \\to (A \\to C))) \\to ((B \\to (A \\to B)) \\to (B \\to (A \\to C)))",
          "reason": "A2"
        },
        {
          "no": 4,
          "formula": "((B \\to ((A \\to B) \\to (A \\to C))) \\to ((B \\to (A \\to B)) \\to (B \\to (A \\to C)))) \\to (((A \\to B) \\to (A \\to C)) \\to ((B \\to ((A \\to B) \\to (A \\to C))) \\to ((B \\to (A \\to B)) \\to (B \\to (A \\to C)))))",
          "reason": "A1"
        },
        {
          "no": 5,
          "formula": "((A \\to B) \\to (A \\to C)) \\to ((B \\to ((A \\to B) \\to (A \\to C))) \\to ((B \\to (A \\to B)) \\to (B \\to (A \\to C))))",
          "reason": "3, 4, rmp"
        },
        {
          "no": 6,
          "formula": "(((A \\to B) \\to (A \\to C)) \\to ((B \\to ((A \\to B) \\to (A \\to C))) \\to ((B \\to (A \\to B)) \\to (B \\to (A \\to C))))) \\to ((((A \\to B) \\to (A \\to C)) \\to (B \\to ((A \\to B) \\to (A \\to C)))) \\to (((A \\to B) \\to (A \\to C)) \\to ((B \\to (A \\to B)) \\to (B \\to (A \\to C)))))",
          "reason": "A2"
        },
        {
          "no": 7,
          "formula": "(((A \\to B) \\to (A \\to C)) \\to (B \\to ((A \\to B) \\to (A \\to C)))) \\to (((A \\to B) \\to (A \\to C)) \\to ((B \\to (A \\to B)) \\to (B \\to (A \\to C))))",
          "reason": "5, 6, rmp"
        },
        {
          "no": 8,
          "formula": "((A \\to B) \\to (A \\to C)) \\to ((B \\to (A \\to B)) \\to (B \\to (A \\to C)))",
          "reason": "2, 7, rmp"
        },
        {
          "no": 9,
          "formula": "B \\to (A \\to B)",
          "reason": "A1"
        },
        {
          "no": 10,
          "formula": "(B \\to (A \\to B)) \\to (((A \\to B) \\to (A \\to C)) \\to (B \\to (A \\to B)))",
          "reason": "A1"
        },
        {
          "no": 11,
          "formula": "((A \\to B) \\to (A \\to C)) \\to (B \\to (A \\to B))",
          "reason": "9, 10, rmp"
        },
        {
          "no": 12,
          "formula": "(((A \\to B) \\to (A \\to C)) \\to ((B \\to (A \\to B)) \\to (B \\to (A \\to C)))) \\to ((((A \\to B) \\to (A \\to C)) \\to (B \\to (A \\to B))) \\to (((A \\to B) \\to (A \\to C)) \\to (B \\to (A \\to C))))",
          "reason": "A2"
        },
        {
          "no": 13,
          "formula": "(((A \\to B) \\to (A \\to C)) \\to (B \\to (A \\to B))) \\to (((A \\to B) \\to (A \\to C)) \\to (B \\to (A \\to C)))",
          "reason": "8, 12, rmp"
        },
        {
          "no": 14,
          "formula": "((A \\to B) \\to (A \\to C)) \\to (B \\to (A \\to C))",
          "reason": "11, 13, rmp"
        },
        {
          "no": 15,
          "formula": "(((A \\to B) \\to (A \\to C)) \\to (B \\to (A \\to C))) \\to ((A \\to (B \\to C)) \\to (((A \\to B) \\to (A \\to C)) \\to (B \\to (A \\to C))))",
          "reason": "A1"
        },
        {
          "no": 16,
          "formula": "(A \\to (B \\to C)) \\to (((A \\to B) \\to (A \\to C)) \\to (B \\to (A \\to C)))",
          "reason": "14, 15, rmp"
        },
        {
          "no": 17,
          "formula": "((A \\to (B \\to C)) \\to (((A \\to B) \\to (A \\to C)) \\to (B \\to (A \\to C)))) \\to (((A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))) \\to ((A \\to (B \\to C)) \\to (B \\to (A \\to C))))",
          "reason": "A2"
        },
        {
          "no": 18,
          "formula": "((A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))) \\to ((A \\to (B \\to C)) \\to (B \\to (A \\to C)))",
          "reason": "16, 17, rmp"
        },
        {
          "no": 19,
          "formula": "(A \\to (B \\to C)) \\to (B \\to (A \\to C))",
          "reason": "1, 18, rmp"
        }
      ]
    },
    {
      "id": "pc_09",
      "title": "定理 T7：后件定理（三段论传递）",
      "goal": "\\vdash (A \\to B) \\to ((B \\to C) \\to (A \\to C))",
      "constraint": "禁用演绎定理（用 T5, T6 与 rmp）",
      "idea": "直接对前件定理 T5 使用前件置换定理 T6 交换两个外层前件",
      "steps": [
        {
          "no": 1,
          "formula": "((B \\to C) \\to ((A \\to B) \\to (A \\to C))) \\to ((A \\to B) \\to ((B \\to C) \\to (A \\to C)))",
          "reason": "T6"
        },
        {
          "no": 2,
          "formula": "(B \\to C) \\to ((A \\to B) \\to (A \\to C))",
          "reason": "T5"
        },
        {
          "no": 3,
          "formula": "(A \\to B) \\to ((B \\to C) \\to (A \\to C))",
          "reason": "1, 2, rmp"
        }
      ]
    },
    {
      "id": "pc_10",
      "title": "定理 T9：双重否定消去",
      "goal": "\\vdash \\neg\\neg A \\to A",
      "constraint": "禁用演绎定理（用 A2, T2, T3, T8 与 rmp）",
      "idea": "由 T8: (¬A->A)->A 用 T2 引入前件 ¬¬A，再由 A2 下沉后与 T3: ¬¬A->(¬A->A) 分离",
      "steps": [
        {
          "no": 1,
          "formula": "(\\neg A \\to A) \\to A",
          "reason": "T8"
        },
        {
          "no": 2,
          "formula": "\\neg\\neg A \\to ((\\neg A \\to A) \\to A)",
          "reason": "1, T2"
        },
        {
          "no": 3,
          "formula": "(\\neg\\neg A \\to ((\\neg A \\to A) \\to A)) \\to ((\\neg\\neg A \\to (\\neg A \\to A)) \\to (\\neg\\neg A \\to A))",
          "reason": "A2"
        },
        {
          "no": 4,
          "formula": "(\\neg\\neg A \\to (\\neg A \\to A)) \\to (\\neg\\neg A \\to A)",
          "reason": "2, 3, rmp"
        },
        {
          "no": 5,
          "formula": "\\neg\\neg A \\to (\\neg A \\to A)",
          "reason": "T3"
        },
        {
          "no": 6,
          "formula": "\\neg\\neg A \\to A",
          "reason": "4, 5, rmp"
        }
      ]
    },
    {
      "id": "pc_11",
      "title": "作业高频题（例5.36）：皮尔士律（Peirce 公式）",
      "goal": "\\vdash ((A \\to B) \\to A) \\to A",
      "constraint": "禁用演绎定理（用 T3, T7, T8 与 rmp）",
      "idea": "以 T8: (¬A->A)->A 为桥梁，由 T3: ¬A->(A->B) 经 T7 导出 ((A->B)->A)->(¬A->A)，再经 T7 串接收尾",
      "steps": [
        {
          "no": 1,
          "formula": "(\\neg A \\to (A \\to B)) \\to (((A \\to B) \\to A) \\to (\\neg A \\to A))",
          "reason": "T7"
        },
        {
          "no": 2,
          "formula": "\\neg A \\to (A \\to B)",
          "reason": "T3"
        },
        {
          "no": 3,
          "formula": "((A \\to B) \\to A) \\to (\\neg A \\to A)",
          "reason": "1, 2, rmp"
        },
        {
          "no": 4,
          "formula": "(\\neg A \\to A) \\to A",
          "reason": "T8"
        },
        {
          "no": 5,
          "formula": "(((A \\to B) \\to A) \\to (\\neg A \\to A)) \\to (((\\neg A \\to A) \\to A) \\to (((A \\to B) \\to A) \\to A))",
          "reason": "T7"
        },
        {
          "no": 6,
          "formula": "((\\neg A \\to A) \\to A) \\to (((A \\to B) \\to A) \\to A)",
          "reason": "3, 5, rmp"
        },
        {
          "no": 7,
          "formula": "((A \\to B) \\to A) \\to A",
          "reason": "4, 6, rmp"
        }
      ]
    },
    {
      "id": "pc_12",
      "title": "作业高频题（例5.38 / 问天模拟II）：换元传递律",
      "goal": "\\vdash ((A \\to B) \\to C) \\to ((C \\to A) \\to A)",
      "constraint": "禁用演绎定理与三段论简写（用 T3, T5, T6, T7, T8 与 rmp）",
      "idea": "由 T3 与 T7 得 ((A->B)->C)->(¬A->C)；再对 T8 用 T5 接入 C->A，最后通过 T6 与两次 T7 展开 rmp 合并",
      "steps": [
        {
          "no": 1,
          "formula": "\\neg A \\to (A \\to B)",
          "reason": "T3"
        },
        {
          "no": 2,
          "formula": "(\\neg A \\to (A \\to B)) \\to (((A \\to B) \\to C) \\to (\\neg A \\to C))",
          "reason": "T7"
        },
        {
          "no": 3,
          "formula": "((A \\to B) \\to C) \\to (\\neg A \\to C)",
          "reason": "1, 2, rmp"
        },
        {
          "no": 4,
          "formula": "(C \\to A) \\to ((\\neg A \\to C) \\to (\\neg A \\to A))",
          "reason": "T5"
        },
        {
          "no": 5,
          "formula": "((C \\to A) \\to ((\\neg A \\to C) \\to (\\neg A \\to A))) \\to ((\\neg A \\to C) \\to ((C \\to A) \\to (\\neg A \\to A)))",
          "reason": "T6"
        },
        {
          "no": 6,
          "formula": "(\\neg A \\to C) \\to ((C \\to A) \\to (\\neg A \\to A))",
          "reason": "4, 5, rmp"
        },
        {
          "no": 7,
          "formula": "(\\neg A \\to A) \\to A",
          "reason": "T8"
        },
        {
          "no": 8,
          "formula": "((\\neg A \\to A) \\to A) \\to (((C \\to A) \\to (\\neg A \\to A)) \\to ((C \\to A) \\to A))",
          "reason": "T5"
        },
        {
          "no": 9,
          "formula": "((C \\to A) \\to (\\neg A \\to A)) \\to ((C \\to A) \\to A)",
          "reason": "7, 8, rmp"
        },
        {
          "no": 10,
          "formula": "(((A \\to B) \\to C) \\to (\\neg A \\to C)) \\to (((\\neg A \\to C) \\to ((C \\to A) \\to (\\neg A \\to A))) \\to (((A \\to B) \\to C) \\to ((C \\to A) \\to (\\neg A \\to A))))",
          "reason": "T7"
        },
        {
          "no": 11,
          "formula": "((\\neg A \\to C) \\to ((C \\to A) \\to (\\neg A \\to A))) \\to (((A \\to B) \\to C) \\to ((C \\to A) \\to (\\neg A \\to A)))",
          "reason": "3, 10, rmp"
        },
        {
          "no": 12,
          "formula": "((A \\to B) \\to C) \\to ((C \\to A) \\to (\\neg A \\to A))",
          "reason": "6, 11, rmp"
        },
        {
          "no": 13,
          "formula": "(((A \\to B) \\to C) \\to ((C \\to A) \\to (\\neg A \\to A))) \\to ((((C \\to A) \\to (\\neg A \\to A)) \\to ((C \\to A) \\to A)) \\to (((A \\to B) \\to C) \\to ((C \\to A) \\to A)))",
          "reason": "T7"
        },
        {
          "no": 14,
          "formula": "(((C \\to A) \\to (\\neg A \\to A)) \\to ((C \\to A) \\to A)) \\to (((A \\to B) \\to C) \\to ((C \\to A) \\to A))",
          "reason": "12, 13, rmp"
        },
        {
          "no": 15,
          "formula": "((A \\to B) \\to C) \\to ((C \\to A) \\to A)",
          "reason": "9, 14, rmp"
        }
      ]
    }
  ],
  "hints": {
    "exam_2023a_c01": {
      "h1": "利用集合元素的无序性、互异性以及元素的嵌套层级逐项判定。",
      "h2": "重复元素只计一次；注意区分空元素 $\\varepsilon$ 与单元素集 $\\{\\varepsilon\\}$ 的层级差异。"
    },
    "exam_2023a_c03": {
      "h1": "利用罗素悖论排查合法集合的构造限制，再核对基本包含关系。",
      "h2": "若存在集合 $Z = \\{Y \\mid Y \\notin Y\\}$，令 $Y=Z$ 必导致悖论 $Z \\in Z \\iff Z \\notin Z$。"
    },
    "exam_2023a_c07": {
      "h1": "严格区分元素“属于（$\\in$）”与子集“包含（$\\subseteq$）”两类关系。",
      "h2": "先列出 $X$ 的全部元素 $a,3,4,2$，再检查 $\\{a\\}$ 是子集而非元素。"
    },
    "exam_2023a_s04": {
      "h1": "第(1)问用序对互含法，第(2)问结合对称差定义与容斥原理推导。",
      "h2": "1. 取 $(x,y)$ 验证 $(x \\in A \\land y \\in B \\land y \\in C)$ 的双向等价关系；\n2. 展开 $|A \\triangle B| = |(A \\cup B) \\setminus (A \\cap B)| = |A \\cup B| - |A \\cap B|$ 后代入容斥公式。"
    },
    "exam_2024sim_c01": {
      "h1": "依据空集与幂集定义逐条判别，对可疑命题取 $A=\\varnothing$ 等反例。",
      "h2": "$\\varnothing \\subseteq A$ 与 $A \\in 2^A$ 恒真；取 $A=\\varnothing$ 或非集合元素集即可否定其余两项。"
    },
    "exam_2024sim_c04": {
      "h1": "直接套用有限集幂集的基数公式 $|2^S| = 2^{|S|}$。",
      "h2": "数出集合基数 $|S| = 3$，代入 $2^{|S|}$ 计算。"
    },
    "exam_2024sim_s04": {
      "h1": "第(1)问必要性用反证法，第(2)问将对称差化为交并补形式展开。",
      "h2": "1. 必要性反设 $A,B \\ne \\varnothing$ 且 $A \\ne B$，取 $(x,y) \\in A \\times B = B \\times A$ 导出 $A=B$ 矛盾；\n2. 将 $A \\triangle B$ 写成 $(A \\cap B^c) \\cup (B \\cap A^c)$，利用分配律展开为对称的四项互不相交并。"
    },
    "exam_2025a_01": {
      "h1": "用逻辑等价链证幂集相等，再举极小不交集合否定并集等式。",
      "h2": "1. 任取集合 $X$，利用 $X \\in \\mathcal{P}(A \\cap B) \\iff X \\subseteq A \\cap B \\iff X \\subseteq A \\land X \\subseteq B$ 推演；\n2. 并集反例取 $A=\\{1\\}, B=\\{2\\}$，考察子集 $\\{1,2\\}$ 在等式两端的归属。"
    },
    "hw_ch01_01": {
      "h1": "将 $B$ 化为 $\\bigcup_{E \\in A} 2^{2^E}$，分层枚举并去重。",
      "h2": "1. 先分别求出 $A$ 中 $4$ 个元素 $E$ 各自的幂集 $2^E$；\n2. 按 $0,1,2,3,4$ 元子集顺序枚举每个 $2^E$ 的全部子集 $F$，合并后去掉重复元素。"
    },
    "hw_ch01_02": {
      "h1": "紧扣上下极限的文字定义，用元素互含法双向证明集合相等。",
      "h2": "1. 上极限：“属于无穷多项”等价于“对任意 $n$ 存在 $k \\ge n$ 使 $x \\in A_k$”，逐项选取递增下标列证反向；\n2. 下极限：“仅有限项不含 $x$”等价于“存在阈值 $i$ 使对一切 $k \\ge i$ 均有 $x \\in A_k$”。"
    },
    "hw_ch01_03": {
      "h1": "对集合个数 $n$ 施数学归纳法，结合对称差结合律按奇偶分类。",
      "h2": "1. 归纳基础 $n=1$ 显然；设 $n=k$ 成立，令 $B = A_1 \\triangle \\cdots \\triangle A_k$；\n2. 考察 $B \\triangle A_{k+1}$，按 $x \\notin A_{k+1}$ 与 $x \\in A_{k+1}$ 两种情形检验所属集合个数的奇偶性。"
    },
    "hw_ch01_04": {
      "h1": "可用序对互含法分三种互斥归属讨论，或将全集 $X \\times Y$ 分块运算。",
      "h2": "1. 取 $(x,y) \\in (A \\times B)^c$，由 $(x \\notin A) \\lor (y \\notin B)$ 细分三种不交情形，反向亦然；\n2. 亦可直接把 $(X \\times Y) \\setminus (A \\times B)$ 写为 $((A \\cup A^c) \\times (B \\cup B^c)) \\setminus (A \\times B)$ 展开。"
    },
    "hw_ch01_05": {
      "h1": "用四元容斥公式求可被 $2,3,5,7$ 至少之一整除的个数，再取补集。",
      "h2": "1. 设 $A_1,A_2,A_3,A_4$ 为对应整除集合，用 $\\lfloor 250/d \\rfloor$ 算出各阶交集基数（含 $1,2,3,4$ 元交）；\n2. 代入交错求和 $|A_1 \\cup A_2 \\cup A_3 \\cup A_4| = \\sum|A_i| - \\sum|A_i \\cap A_j| + \\sum|A_i \\cap A_j \\cap A_k| - |A_1 \\cap A_2 \\cap A_3 \\cap A_4|$ 后用 $250$ 相减。"
    },
    "exam_2023a_c06": {
      "h1": "先检验定义域是否覆盖整个 $X$（全域性），再讨论单射与满射。",
      "h2": "检查 $\\mathrm{dom}(f)$ 是否等于 $X$，确认元素 $4 \\in X$ 在 $f$ 下是否有像。"
    },
    "exam_2023a_c08": {
      "h1": "利用乘法原理套用有限集间映射总数的计数公式 $|Y|^{|X|}$。",
      "h2": "定义域中每个元素独立在陪域 $Y$ 中选像，共有 $|Y|^{|X|}$ 种选法。"
    },
    "exam_2024sim_c09": {
      "h1": "利用复合映射的单满射保持定理（满射复合仍为满射）判定。",
      "h2": "若 $f,g$ 均为满射则 $g \\circ f$ 必满射；考察 $g$ 非单射时 $g \\circ f$ 能否保单射。"
    },
    "exam_2024sim_f04": {
      "h1": "注意“到 $Y$ 上”通常指满射，使每个 $X$ 元素有像且覆盖整个 $Y$。",
      "h2": "将 $1,2,3,4$ 分别映至 $a,b,c,d$，再将 $5$ 任映到 $Y$ 中某个元素即可。"
    },
    "exam_2025wt_01": {
      "h1": "前两问用容斥原理求满射数；第III问构造长度序对并套用抽屉原理。",
      "h2": "1. I、II 按至少缺 $k$ 个陪域元素的映射数作容斥：$\\sum_{k=0}^n (-1)^k \\binom{n}{k}(n-k)^m$；\n2. III 对下标 $k$ 定义 $f(k)=(a_k,b_k)$（以 $x_k$ 结尾的最长增/减子序列长），反设均 $\\le m,n$ 则由抽屉原理得 $i<j$ 使 $f(i)=f(j)$，比较 $x_i,x_j$ 导矛盾。"
    },
    "hw_ch02_01": {
      "h1": "反证法加抽屉原理：构造以各元素为首的最长增/减子序列长度序对。",
      "h2": "1. 反设不成立，定义映射 $\\varphi(u_i) = (\\ell_i^+, \\ell_i^-) \\in \\{1,\\dots,n\\} \\times \\{1,\\dots,m\\}$；\n2. 对任意 $i<j$ 讨论 $u_i < u_j$ 与 $u_i > u_j$，分别导出 $\\ell_i^+ > \\ell_j^+$ 或 $\\ell_i^- > \\ell_j^-$，证 $\\varphi$ 为单射与 $mn+1 > mn$ 矛盾。"
    },
    "hw_ch02_02": {
      "h1": "令 $f$ 单而不满、$g$ 满而不单，并围绕 $f$ 的缺像元素选取子集 $A$。",
      "h2": "1. 令 $f$ 将 $\\{a,b,c\\}$ 一一映到 $\\{1,2,3\\}$，令 $g$ 将 $1,2,3$ 映至 $\\alpha,\\beta,\\gamma$ 且将 $4$ 也并入 $\\gamma$；\n2. 取仅含 $f$ 缺像元素的子集（如 $A=\\{4\\}$），分别检验 $f(f^{-1}(A))$ 与 $g^{-1}(g(A))$ 是否等于 $A$。"
    },
    "hw_ch02_03": {
      "h1": "直接依据像与原像的集合定义，利用双向包含证明等式成立。",
      "h2": "1. 任取 $y \\in f(f^{-1}(B) \\cap A)$，取原像 $x \\in f^{-1}(B) \\cap A$ 直接推出 $y=f(x) \\in B \\cap f(A)$；\n2. 任取 $y \\in B \\cap f(A)$，由 $y \\in f(A)$ 取原像 $x \\in A$，结合 $f(x)=y \\in B$ 得 $x \\in f^{-1}(B)$。"
    },
    "hw_ch02_04": {
      "h1": "先证 $M \\in A$，再用最小闭包思想证 $N\\cup\\varphi(G)\\in A$。",
      "h2": "1. 验 $M \\in A$，由 $G \\subseteq P$ 得 $\\varphi(G) \\subseteq \\varphi(P) \\subseteq P$ 对一切 $P \\in A$ 成立，故 $\\varphi(G) \\subseteq G$ 即 $G \\in A$；\n2. 由 $G \\in A$ 得 $N \\cup \\varphi(G) \\subseteq G$；令 $H = N \\cup \\varphi(G)$，验证 $\\varphi(H) \\subseteq \\varphi(G) \\subseteq H$ 即 $H \\in A$，由最小性得 $G \\subseteq H$。"
    },
    "hw_ch02_05": {
      "h1": "构造加法映射 $f(a,b)=a+b$，按 $f$ 是否为单射分两种情况讨论。",
      "h2": "1. 若 $f$ 非单射，由 $a_1+b_1 = a_2+b_2$（$(a_1,b_1) \\ne (a_2,b_2)$）移项即得正整数 $a_1-a_2 = b_2-b_1$；\n2. 若 $f$ 单射，由 $|A \\times B| \\ge 2n-1 = |\\{2,\\dots,2n\\}|$ 知 $f$ 必满射，取像为 $2$ 与 $2n$ 的原像得 $1,n \\in A \\cap B$，故 $n-1$ 满足要求。"
    },
    "exam_2023a_c02": {
      "h1": "比对 $S$ 相对 $R$ 新增的序偶，判断其补齐了哪种关系性质。",
      "h2": "观察 $S \\setminus R = \\{(3,2)\\}$ 恰好与 $(2,3) \\in R$ 互逆，即 $S = R \\cup R^{-1}$。"
    },
    "exam_2023a_c04": {
      "h1": "区分偏序集中的“极大元（无严格后继）”与“最大元（全集上界）”。",
      "h2": "检查 $X$ 中是否有 $10$ 的真倍数（判极大元），以及是否所有 $x \\in X$ 均整除 $10$（判最大元）。"
    },
    "exam_2023a_c09": {
      "h1": "检验运算是否会引入互补序偶破坏反对称性。",
      "h2": "反对称关系的子集（交、差）仍保持反对称；对并集可构造 $(a,b)\\in R, (b,a)\\in S$ 反例。"
    },
    "exam_2023a_f01": {
      "h1": "将每个划分块内部的所有有序对（含自反环与对称对）取并集即可。",
      "h2": "等价关系为 $\\{1,3,5\\}^2 \\cup \\{2,4\\}^2 \\cup \\{6\\}^2$，逐一列出全部有序对。"
    },
    "exam_2023a_s02": {
      "h1": "(1)据等号性质验证三公理；(2)对应 $5$ 的整数分拆。",
      "h2": "1. 利用等号 $=$ 的自反、对称、传递性证明 $\\mathrm{Type}(\\sigma)=\\mathrm{Type}(\\tau)$ 为等价关系；\n2. 列出满足 $\\sum_{i=1}^5 i b_i = 5$ 的全部 $7$ 组非负整数解对应的循环型。"
    },
    "exam_2024sim_c03": {
      "h1": "逐项核对关系中包含的对角序偶及对称序偶是否成对出现。",
      "h2": "对所有 $x \\in X$ 均有 $(x,x) \\in R$（自反）；存在 $(a,b) \\in R$ 而 $(b,a) \\notin R$（非对称）。"
    },
    "exam_2024sim_c07": {
      "h1": "依据偏序上界定义，找出集合中能同时被 $2$ 和 $3$ 整除的所有元素。",
      "h2": "$x$ 为 $\\{2,3\\}$ 上界 $\\iff 2 \\mid x \\land 3 \\mid x$，即列出 $X$ 中所有 $6$ 的倍数。"
    },
    "exam_2024sim_c10": {
      "h1": "利用等价关系与集合划分的一一对应，计算 $4$ 元集的贝尔数 $B_4$。",
      "h2": "按划分块数 $k=1,2,3,4$ 统计第二类斯特林数 $S(4,k)$ 并求和（或枚举整数 $4$ 的分拆）。"
    },
    "exam_2024sim_f01": {
      "h1": "由 $R^+ = \\bigcup_{n=1}^\\infty R^n$ 沿有向路追踪可达序偶。",
      "h2": "$a \\to b \\to c \\to a$ 构成 $3$-圈，故 $\\{a,b,c\\}$ 两两互达（含自身），$d$ 孤立。"
    },
    "exam_2024sim_s02": {
      "h1": "(1)用 $R$ 的自反传递性证 $\\sim$；(2)先证良定义再验偏序。",
      "h2": "1. 由 $xRy \\land yRx$ 分别验证 $\\sim$ 的自反、对称与传递性；\n2. 由 $a' \\sim a, b' \\sim b$ 推导 $aRb \\iff a'Rb'$ 证良定义性，再由 $[a]\\le[b] \\land [b]\\le[a] \\implies a\\sim b$ 证反对称性。"
    },
    "exam_2025a_03": {
      "h1": "先按等价关系三性质证 $\\sim$，再补证良定义性并逐条验证商集偏序公理。",
      "h2": "1. 利用 $R$ 自反、传递证 $\\sim$ 的自反、对称及传递性；\n2. 证 $[a]\\le[b]$ 不依赖于代表元选取，最后由 $aRb \\land bRa \\iff a\\sim b \\iff [a]=[b]$ 证反对称性。"
    },
    "exam_2025wt_02": {
      "h1": "I 枚举序对；II 辨析极大与最大；III 证最小传递超集。",
      "h2": "1. I、II 按定义列出序对并检验 $16$ 是否整除关系下全部元素；\n2. III 设 $S = \\bigcup_{n=1}^\\infty R^n$，先证 $R \\subseteq S$ 且 $S$ 传递得 $R^+ \\subseteq S$，再用归纳法证对任一含 $R$ 的传递集 $T$ 有 $R^n \\subseteq T$。"
    },
    "hw_ch03_01": {
      "h1": "第一问反证延长最长链；第二问并置无界全序集与孤立点。",
      "h2": "1. 若最大元 $a$ 不是最长链 $A$ 的最大元，则 $a \\notin A$ 且将其并入 $A$ 可得更长链，矛盾；\n2. 取 $Y = \\mathbb{Z} \\cup \\{a\\}$ 保持整数序且 $a$ 与 $\\mathbb{Z}$ 不可比，则 $a$ 唯一极大而无最大/最小元。"
    },
    "hw_ch03_02": {
      "h1": "紧扣等价类定义 $[x]_R = \\{y \\mid xRy\\}$ 双向互推。",
      "h2": "1. ($\\Rightarrow$) 取 $(x,y) \\in R_1$，因 $x,y \\in [x]_{R_1}$ 且同含于某 $[z]_{R_2}$，故 $(x,y) \\in R_2$；\n2. ($\\Leftarrow$) 任取 $y \\in [x]_{R_1}$，由 $(x,y) \\in R_1 \\subseteq R_2$ 直接得 $[x]_{R_1} \\subseteq [x]_{R_2}$。"
    },
    "hw_ch03_03": {
      "h1": "(1)归纳证 $(R\\cup S)^n$ 保对称；(2)验交集保持偏序三性。",
      "h2": "1. 记 $T = R \\cup S$，自反由 $R \\subseteq T^+$ 得，传递由闭包定义得，对 $n$ 归纳证 $T^n$ 对称；\n2. 利用交集对自反、反对称、传递的封闭性直接检验 $R \\cap S$ 满足偏序三公理。"
    },
    "hw_ch03_04": {
      "h1": "(1)据等号性质直接验证；(2)按 $5$ 的分拆枚举循环型。",
      "h2": "1. 利用型相等 $=$ 满足自反、对称与传递性直接证得 $R$ 为等价关系；\n2. 列出满足 $\\sum_{i=1}^5 i b_i = 5$ 的 $7$ 组非负整数解，写出各型对应的置换集合（共 $120$ 个）。"
    },
    "hw_ch03_05": {
      "h1": "逐项检验矩阵偏序条件，去掉自反及传递边画 Hasse 图。",
      "h2": "1. 验主对角全 $1$、$M_{xy}M_{yx}=0$（$x \\ne y$）及后继集包含关系 $y \\in R(x) \\implies R(y) \\subseteq R(x)$；\n2. 去掉自反与可由传递性推出的边得 $11$ 条覆盖边画 Hasse 图，再求 $\\{b,h\\}$ 共同后继/前驱的交集定上下界与确界。"
    },
    "exam_2023a_s01": {
      "h1": "(1)反证列出序列并取对角线位异化构造；(2)用左右逆消去律验证等式。",
      "h2": "1. 反设 $X$ 可数并列出序列，构造新元素使其第 $i$ 位异于第 $i$ 个元素的第 $i$ 位导出矛盾；\n2. 验证 $(g \\circ f) \\circ (f^{-1} \\circ g^{-1}) = I_Z$ 与 $(f^{-1} \\circ g^{-1}) \\circ (g \\circ f) = I_X$。"
    },
    "exam_2024sim_c02": {
      "h1": "比较各选项集合的基数是连续统势 $c$ 还是可数无穷势 $\\aleph_0$。",
      "h2": "实数区间、$\\mathbb{R}$ 与无理数集均为连续统势 $c$，有理数集 $\\mathbb{Q}$ 为可数集。"
    },
    "exam_2024sim_c06": {
      "h1": "依据 $\\aleph_0$ 与 $c = 2^{\\aleph_0}$ 的大小关系及康托定理判定。",
      "h2": "无穷基数存在严格等级（$c > \\aleph_0$ 且无最大基数），有穷基数恒小于无穷基数。"
    },
    "exam_2024sim_s01": {
      "h1": "(1)对角线法证不可数并对应区间；(2)序偶互含证逆分配。",
      "h2": "1. 反设序列集可数列为 $a_1, a_2,\\dots$，令 $b_i = 1 - a_{ii}$ 导矛盾，再由二进制对应 $[0,1]$ 得连续统势；\n2. 展开 $(x,y) \\in (R \\cup S)^{-1} \\iff (y,x) \\in R \\cup S$ 双向等价推导。"
    },
    "exam_2025a_04": {
      "h1": "(1)抽可数子集吸收 $A\\setminus M$；(2)定长编码配合 C-B 定理。",
      "h2": "1. 取 $M$ 的可数无穷子集 $C$，令 $B = A \\setminus M$，由 $C \\cup B \\sim C$ 分段构造双射；\n2. 恒等嵌入给出一侧单射，用 $0\\mapsto 00, 1\\mapsto 01, 2\\mapsto 10$ 构造反向单射后套用 C-B 定理。"
    },
    "exam_2025wt_11": {
      "h1": "I 结合指数律双向构单射；II 选双数字对角线避小数歧义。",
      "h2": "1. 由 $\\{0,1\\} \\subseteq [0,1]$ 得 $2^c \\le c^c$；将实数映为二元序列得 $c^c \\le (2^{\\aleph_0})^c = 2^{\\aleph_0 \\cdot c} = 2^c$，用 C-B 定理收尾；\n2. 反设 $[0,1]$ 可数并规范小数，令新数第 $i$ 位取 $1$ 或 $2$（异于 $a_{ii}$），避免全 $0$/全 $9$ 尾数歧义。"
    },
    "hw_ch04_01": {
      "h1": "用特征函数将有穷子集映为有限位截断的二进制小数，纳入有理数集 $\\mathbb{Q}$。",
      "h2": "1. 对有穷子集 $C \\subseteq \\mathbb{N}$ 作特征函数序列，其仅有限项为 $1$；\n2. 映射为二进制小数 $\\sum \\chi_C(a_i)2^{-i} \\in \\mathbb{Q}$，由 $\\mathbb{Q}$ 可数且单点集已有无穷多个证得可数。"
    },
    "hw_ch04_02": {
      "h1": "反设可数并编号，仅选取两个不同汉字按对角线位置交替构造新序列。",
      "h2": "1. 取两异字 $c_0, c_1$，反设全部序列可排为 $s_1, s_2, \\dots$；\n2. 令新序列 $b$ 第 $i$ 位在 $a_{ii}=c_0$ 时取 $c_1$、否则取 $c_0$，证 $b$ 异于一切 $s_i$ 导矛盾。"
    },
    "hw_ch04_03": {
      "h1": "用自然数表示二进制小数中相邻两个 $1$ 之间的间隔长度（游程编码）。",
      "h2": "1. 对 $\\alpha=(n_1,n_2,\\dots)$ 取前缀和 $k_i = \\sum_{j=1}^i n_j$，定义 $\\varphi(\\alpha) = \\sum_{i=1}^\\infty 2^{-k_i}$；\n2. 由二进制级数余项界证单射，并将任意 $x \\in (0,1]$ 统一写成含无穷个 $1$ 的二进制小数证满射。"
    },
    "hw_ch04_04": {
      "h1": "先双射至 $(0,1)^\\infty$，再按斜对角线交错排小数用 C-B 定理。",
      "h2": "1. 用 $\\tan((x-\\frac{1}{2})\\pi)$ 建立 $(0,1)^\\infty \\sim \\mathbb{R}^\\infty$；\n2. 常序列 $x \\mapsto (x,x,\\dots)$ 给出一侧单射，将无穷个无限小数按对角线斜排拼接成反向单射后用 C-B 定理。"
    },
    "hw_ch04_05": {
      "h1": "以 $[0,1]\\to\\mathbb{R}$ 函数集为桥梁，用特征函数与函数图像构造双向单射。",
      "h2": "1. 令 $F = \\mathbb{R}^{[0,1]}$，借子集特征函数 $\\chi_A$ 构造 $2^{[0,1]} \\hookrightarrow F$；\n2. 将 $f \\in F$ 映为其图像 $A_f \\subseteq \\mathbb{R}\\times\\mathbb{R}$，再借助 $\\mathbb{R}\\times\\mathbb{R} \\sim [0,1]$ 复合出 $F \\hookrightarrow 2^{[0,1]}$，套用 C-B 定理。"
    },
    "exam_2023a_f03": {
      "h1": "直接应用析取三段论（析取真值定义）判定 $p$ 的真值。",
      "h2": "由 $\\neg q$ 为真知 $q$ 为假，要使 $p \\lor q$ 为真则 $p$ 必为真。"
    },
    "exam_2023a_p02": {
      "h1": "借助 $A_1,T_5,T_6,T_7$ 与 $r_{mp}$ 做前件调换及串接。",
      "h2": "1. 先由 $A_1$ 与 $T_7$ 推出 $((A\\to B)\\to C)\\to(B\\to C)$；\n2. 借助 $T_5$ 在左侧加上 $A\\to$，再用 $T_6$ 与 $T_7$ 将 $((A\\to B)\\to(A\\to C))$ 串接至目标。"
    },
    "exam_2024sim_f02": {
      "h1": "选取可表出所有命题真值函数的经典联结词组即可。",
      "h2": "只要能复合出 $\\neg$ 与 $\\land$（或 $\\lor$），或直接选单完备联结词即满足。"
    },
    "exam_2024sim_f05": {
      "h1": "消去蕴含号 $\\to$ 并套用德摩根律与分配律化为合取范式。",
      "h2": "改写为 $\\neg(A\\land B)\\lor(\\neg B\\land C) \\iff (\\neg A\\lor\\neg B)\\lor(\\neg B\\land C)$，再用分配律展开化简。"
    },
    "exam_2024sim_p02": {
      "h1": "先用 $T_3,T_5$ 引入 $\\neg C$，再用 $A_1,T_7$ 消去它。",
      "h2": "1. 用 $T_5$ 将 $T_3: \\neg C \\to (C \\to B)$ 升格为 $\\neg C \\to ((A\\to C)\\to(A\\to B))$；\n2. 结合 $A_1$（为 $(A\\to C)\\to(A\\to B)$ 加前件 $\\neg C$）与 $T_7$ 反复用 $r_{mp}$ 归结为目标式。"
    },
    "exam_2025a_05": {
      "h1": "先用 $A_1, A_2$ 提升前件，再两次套用 $A_2$ 外提内层蕴含。",
      "h2": "1. 记 $D \\equiv A\\to B, E \\equiv B\\to C, F \\equiv A\\to C$，用 $A_1$ 与 $A_2$ 从 $A_2: (A\\to E)\\to(D\\to F)$ 推得 $E \\to (D \\to F)$；\n2. 再用 $A_2$ 变为 $(E \\to D) \\to (E \\to F)$，配合 $A_1: D \\to (E \\to D)$ 与 $A_2$ 换序为 $D \\to (E \\to F)$。"
    },
    "exam_2025wt_03": {
      "h1": "I 辨析最小完备集；II 补极小项；III 化简合取范式再补元。",
      "h2": "1. 单联结词仅与非/或非；双联结词取含 $\\neg$ 组合（排除冗余）；\n2. 将 $p\\to q \\iff \\neg p \\lor q$ 补全变元得极小项之和；对 III 先消 $\\to$ 化简为合取范式再用 $A \\iff (A\\lor R)\\land(A\\lor\\neg R)$ 补元。"
    },
    "exam_2025wt_07": {
      "h1": "I 用 $A_1,A_2$；II 证 $T_4$ 换元；III 用归谬法。",
      "h2": "1. I 记 $X \\equiv A\\to(B\\to C), U \\equiv A\\to B, V \\equiv A\\to C$，由 $A_2$ 配 $B\\to(A\\to B)$ 用 $A_1,A_2$ 推 $X\\to(B\\to V)$；\n2. II 证 $(\\neg A\\to A)\\to A$ 后，用 $T_3, T_7$ 推 $H_1\\to(\\neg A\\to C)$，再用 $T_5,T_6$ 接上 $C\\to A$ 归至 $A$；\n3. III 附加反证假设 $\\neg\\exists x(\\neg\\mathcal{A}\\to\\mathcal{B})$，经 US、化简与 UG 推出 $\\exists x\\mathcal{B}$ 与 $\\neg\\exists x\\mathcal{B}$ 矛盾。"
    },
    "hw_ch05_01": {
      "h1": "直接列出 $A, B$ 的四行真值表，验证公式恒真。",
      "h2": "遍历 $(A,B) \\in \\{0,1\\}^2$ 的 $4$ 组指派，依次计算 $B\\to A$ 与 $A\\to(B\\to A)$ 真值列。"
    },
    "hw_ch05_02": {
      "h1": "用真值表或等价变换证逻辑蕴涵，再由成假/成真指派直接写主范式。",
      "h2": "1. 消去蕴含化为 $\\neg A\\lor\\neg B\\lor C$，直接证得两式逻辑等价（故蕴涵成立）；\n2. $\\neg A\\lor\\neg B\\lor C$ 即唯一极大项 $M_6$（主合取范式），其余 $7$ 组极小项析取即为主析取范式。"
    },
    "hw_ch05_03": {
      "h1": "用公理与 $T_1\\text{–}T_{12}$ 串接推演，(1)亦可用演绎定理。",
      "h2": "1. (1)用 $T_{11},T_7,T_8,T_9$ 将 $(A\\to\\neg B)$ 与 $(A\\to B)$ 归为 $(A\\to\\neg A)\\to\\neg A$；\n2. (2)(3)由 $T_3: \\neg A\\to(A\\to B)$ 配 $T_7$ 消去嵌套前件，再接 $T_8$ 或 $T_{12},A_3$ 化为目标；\n3. (4)从 $T_{12}: (A\\to B)\\to(\\neg B\\to\\neg A)$ 出发，左加 $\\neg C\\to$ 并用 $A_2,A_3,T_6,T_{12}$ 置换前件。"
    },
    "hw_ch05_04": {
      "h1": "用演绎定理把外层蕴含前件转入前提集，简化为极短推演链。",
      "h2": "1. (1) 假设前提 $B\\to A$ 与 $\\neg\\neg B$，由 $T_9, r_{mp}, T_{10}$ 推出 $\\neg\\neg A$，再两次应用演绎定理及逆否过渡；\n2. (2) 假设前提 $A\\to B, B\\to C, A$，连续两次 $r_{mp}$ 得 $C$ 后应用三次演绎定理。"
    },
    "hw_ch05_05": {
      "h1": "化 $\\exists v$ 为 $\\neg\\forall v\\neg$：(1)反证法；(2)$AX_3,AX_4$。",
      "h2": "1. (1) 反设 $A\\to\\neg\\forall v\\neg B$ 与 $\\forall v\\neg(A\\to B)$，由 $T_{FC}1, T_3, T_{13}$ 拆出 $A$ 与 $\\neg B$，经 UG 得 $\\forall v\\neg B$ 矛盾；\n2. (2) 由 $A\\to(\\neg B\\to\\neg(A\\to B))$ 经 UG 与 $AX_3,AX_4$ 推 $A\\to(\\forall v\\neg B\\to\\forall v\\neg(A\\to B))$，再套 $T_{12}$ 与 $T_6$。"
    },
    "exam_2023a_c10": {
      "h1": "区分有向通道（顶点与弧可重）和有向迹（有向弧不可重复）。",
      "h2": "沿各选项逐段列出经过的有向弧，找出有向弧重复出现的一项。"
    },
    "exam_2023a_f02": {
      "h1": "恰有两奇度顶点存在欧拉开迹，补最短路使其闭合成欧拉闭迹。",
      "h2": "先求两奇度顶点间的最短路径并加倍，再求新图的欧拉回路。"
    },
    "exam_2023a_f04": {
      "h1": "对比两图的度序列、圈长（如是否含三角形）等图同构不变量。",
      "h2": "检查左图是否为无三角形的 $3$-正则二分图，右图是否含 $3$-圈或度数为 $4$ 的顶点。"
    },
    "exam_2023a_f05": {
      "h1": "把有向图变为无向基图（$B \\lor B^T$），再求其可达矩阵检验是否全 $1$。",
      "h2": "构造基图邻接矩阵 $B \\lor B^T$（或记为 $B \\lor B^{-1}$），判断其可达矩阵元素是否全为 $1$。"
    },
    "exam_2023a_f10": {
      "h1": "保留指定顶点集及原图中两端点均在该集合内的所有边。",
      "h2": "顶点集取 $\\{v_1, v_2, v_4\\}$，筛出两端点都在该集中的全部边。"
    },
    "exam_2023a_s03": {
      "h1": "(1)考察最长路端点 $4$ 个邻点；(2)对树阶数归纳逐次拔叶子。",
      "h2": "1. (1) 设最长路 $v_1\\cdots v_k$，因 $v_1$ 的 $4$ 个邻点必全在路上（含 $v_2$），最远邻点下标 $i_4 \\ge 5$，闭合即成圈；\n2. (2) 对顶点数 $p$ 归纳，删去一个度为 $1$ 的叶子 $v$，对 $T-v$ 正常 $2$-着色后再给 $v$ 染异色。"
    },
    "exam_2024sim_c08": {
      "h1": "分别用哈密顿圈存在性与欧拉图顶点全偶度条件检验 $K_n$。",
      "h2": "$K_n$（$n\\ge 3$）必有 $n$-圈；每个顶点度为 $n-1$，按 $n$ 奇偶性判定欧拉性。"
    },
    "exam_2024sim_f03": {
      "h1": "比对顶点数、边数与度序列，再尝试构造保持邻接关系的顶点双射。",
      "h2": "两图度序列均为 $(5,4,4,3,3,3)$，将唯一 $5$ 度点及两个 $4$ 度点对应后验证 $3$ 度点邻接。"
    },
    "exam_2024sim_f10": {
      "h1": "找出所有极大强连通子图（两两互相有向可达的顶点集导出子图）。",
      "h2": "识别有向圈 $A\\to B\\to E\\to D\\to A$ 构成非平凡强支，其余单向连通点各自成平凡强支。"
    },
    "exam_2025a_06": {
      "h1": "反设图不连通，利用最极端两分支情形给出边数上界导出矛盾。",
      "h2": "1. 反设至少有两个分支，取一个 $k$ 阶分支（$1 \\le k \\le p-1$），则至少缺失 $k(p-k)$ 条跨边；\n2. 证明 $k(p-k) \\ge p-1$，从而 $q \\le \\binom{p}{2} - (p-1) = \\frac{(p-1)(p-2)}{2}$ 矛盾。"
    },
    "hw_ch06_01": {
      "h1": "无圈连通图即树，考察完全双图 $K_{m,n}$ 中出现 $4$-圈的边数阈值。",
      "h2": "1. $G$ 是树故无 $4$-圈；完全双图 $K_{m,n}$（$m,n \\ge 1$）在 $m,n \\ge 2$ 时必含 $4$-圈；\n2. 因此必有一侧仅 $1$ 个顶点，即 $G$ 同构于星图 $K_{1, p-1}$（$p \\ge 2$）。"
    },
    "hw_ch06_02": {
      "h1": "将 $G$ 拆为两非空无跨边点集，分同侧与异侧验 $G^c$ 连通。",
      "h2": "1. 设 $G$ 的一个分支为 $V_1$，其余点并记为 $V_2$，两者在 $G$ 中无边相连；\n2. 若 $u,v$ 异侧，在 $G^c$ 中直接相邻；若同侧（如 $V_1$），可取异侧点 $w \\in V_2$ 构成长度为 $2$ 的路 $uwv$。"
    },
    "hw_ch06_03": {
      "h1": "极值原理：取跨接边最多的 $2$-划分，单点移动估边数。",
      "h2": "1. 设跨接边数 $c$ 最大的 $2$-划分为 $\\{V_1, V_2\\}$，导出子图边数为 $e_1, e_2$，则 $q = e_1 + e_2 + c$；\n2. 将任一 $v \\in V_1$ 移至 $V_2$ 不增跨边数，故 $\\deg_{V_1}(v) \\le \\deg_{V_2}(v)$，求和得 $2e_1 \\le c$（同理 $2e_2 \\le c$），即 $q \\ge 3e_1$。"
    },
    "hw_ch06_04": {
      "h1": "列连通与 $2/3$ 度点强制边条件，反设圈存在推出分裂子圈。",
      "h2": "1. 必要条件：$G$ 连通无桥、$\\omega(G-S) \\le |S|$、$2$ 度点关联边全入圈、无真子圈；\n2. 反设图 6.1 有圈 $C$，从 $6$ 个 $2$ 度角落点强制入圈出发，在 $3$ 度点排除第三边，迫出两个长 $10$ 的互不相交子圈。"
    },
    "hw_ch06_05": {
      "h1": "先消红弧破圈，再按最长红路长度抽屉导出全黄比赛图。",
      "h2": "1. 在红子图 $D_1$ 中去极小弧集 $E_1$ 得无圈图 $D_1'$，反设无长 $\\ge m$ 红路，则最长红路长 $0 \\le l_{u_i} \\le m-1$；\n2. 由 $p=mn+1$ 与抽屉原理得 $n+1$ 个 $l$ 值相等的点；证其间既无 $D_1'$ 红弧也无 $E_1$ 红弧，导出含哈密顿路的全黄比赛图。"
    },
    "exam_2023a_f09": {
      "h1": "按层统计前 $h$ 层满节点加最底层至少 $1$ 个至最多满层节点数。",
      "h2": "前 $h$ 层（深度 $0$ 至 $h-1$）共有 $2^h - 1$ 个节点，第 $h$ 层有 $1$ 到 $2^h$ 个叶节点。"
    },
    "exam_2024sim_f07": {
      "h1": "等比数列求和计算高为 $h$ 的满二元树（深度 $0$ 至 $h$）总顶点数。",
      "h2": "第 $k$ 层至多 $2^k$ 个顶点，对 $k=0,1,\\dots,h$ 求和得 $2^{h+1}-1$。"
    },
    "exam_2024sim_s03": {
      "h1": "(1)考察最长路起点邻接点；(2)拆去根节点对两子树施数学归纳法。",
      "h2": "1. (1) 取最长路 $v_1\\cdots v_k$，$v_1$ 的 $\\ge m$ 个邻点全在路上，最远邻点位置 $\\ge m+1$ 即成圈；\n2. (2) 拆根为两棵正则二元子树 $T_1, T_2$（内点数 $i_1+i_2 = i-1$），计算挂回根后 $E, I$ 深度增幅并代入归纳假设。"
    },
    "exam_2025a_07": {
      "h1": "($\\Rightarrow$)利用森林边数公式 $q = p - c$；($\\Leftarrow$)取生成树比对边数。",
      "h2": "1. ($\\Rightarrow$) 无圈即森林，设 $c$ 个分支各有 $n_i$ 点，求和 $p-1 = q = \\sum(n_i-1) = p-c \\implies c=1$；\n2. ($\\Leftarrow$) 连通必含 $p$ 阶 $p-1$ 边生成树 $T$，因总边数相等故 $G=T$ 无圈。"
    },
    "exam_2025wt_13": {
      "h1": "联立树的顶点求和式与握手定理 $\\sum i n_i = 2p-2$ 消元。",
      "h2": "1. 由握手定理得 $\\sum_{i=1}^k i n_i = 2q = 2p - 2 = 2\\sum_{i=1}^k n_i - 2$；\n2. 移项合并得 $\\sum_{i=1}^k (i-2)n_i = -2$，将 $-n_1$ 移至等号一侧即可。"
    },
    "hw_ch07_01": {
      "h1": "对阶数 $p$ 施归纳法，寻找度为 $1$ 与度 $\\ge 2$ 的项消元缩阶。",
      "h2": "1. $p=2$ 时 $a_1=a_2=1$ 对应 $K_2$；$p \\ge 3$ 时由平均度 $< 2$ 且和 $> p$，必存在 $a_1=1$ 与 $a_p \\ge 2$；\n2. 对序列 $a_2,\\dots,a_{p-1}, a_p-1$ 套用归纳假设得 $p-1$ 阶树 $T'$，将新叶子挂接至 $a_p-1$ 对应顶点即可。"
    },
    "hw_ch07_02": {
      "h1": "任取两点 $u,v$，相邻时反证寻找共同不邻接的第三点 $w$。",
      "h2": "1. 若 $uv \\notin E(G)$，则 $d_{G^c}(u,v)=1$；\n2. 若 $uv \\in E(G)$，反设不存在同时不邻接 $u,v$ 的点，则任两点均可经 $u,v$ 在 $3$ 步内连通，矛盾；故必有 $w$ 使 $uwv$ 为 $G^c$ 长 $2$ 的路。"
    },
    "hw_ch07_03": {
      "h1": "任取一棵生成树 $T$，对非树边 $e$ 在基本圈 $T+e$ 上破圈换边。",
      "h2": "1. 若 $e \\in E(T)$ 直接成立；\n2. 若 $e \\notin E(T)$，则 $T+e$ 恰含唯一基本圈 $C$，删去 $C$ 上另一边 $e' \\ne e$ 得新生成树 $T+e-e'$。"
    },
    "hw_ch07_04": {
      "h1": "反设存在割边 $e$，利用删去 $e$ 后一侧分支的二部边数统计导出矛盾。",
      "h2": "1. 设 $e=uv$ 为桥，取 $G-e$ 含 $u$ 的分支 $G_1$ 及其二部划分 $\\{X_1,Y_1\\}$（设 $u \\in X_1$）；\n2. 在 $G_1$ 中 $u$ 度数为 $k-1$ 而其余点为 $k$，从两侧对边数求和得 $k|X_1|-1 = |E_1| = k|Y_1|$，与 $k \\ge 2$ 矛盾。"
    },
    "hw_ch07_05": {
      "h1": "可用树边对叶子/内点的深度差贡献法，或拆根施数学归纳法。",
      "h2": "1. 边贡献法：任一有向边 $(u,v)$ 下方子树中叶数总比内点数多 $1$，全树共 $2i$ 条边故差 $2i$；\n2. 归纳法：拆去根得子树 $T_1,T_2$（$i_1+i_2=i-1$），更新深度和并代入归纳假设。"
    },
    "exam_2023a_f06": {
      "h1": "优先满足元素最紧缩的子集 $S_2, S_3$，再依次匹配其余集。",
      "h2": "先给 $S_2, S_3$ 分别指派 $1$ 和 $3$，再为 $S_1$ 选 $2$、$S_4$ 选 $4$ 或 $5$。"
    },
    "exam_2023a_s05": {
      "h1": "(1)简述最小生成树算法；(2)寻增广路调流至某割满流。",
      "h2": "1. Kruskal：按边权升序贪心选不成圈的边直到选满 $p-1$ 条；\n2. 网络流：验源点出边总容量 $7+8=15$，构造可行流使 $v_1$ 出边全饱和，即得最大流与最小割 $\\{v_1v_2,v_1v_3\\}$。"
    },
    "exam_2024sim_c05": {
      "h1": "直接应用完全图边连通度公式 $\\lambda(K_p) = p - 1$。",
      "h2": "由 $\\lambda(G) \\le \\delta(G)$ 与孤立单顶点所需删边数 $\\delta(K_p) = p-1$ 确定。"
    },
    "exam_2024sim_s05": {
      "h1": "(1)简述最大流增广路法；(2)分别构最大匹配与最小点覆盖。",
      "h2": "1. Ford-Fulkerson：从零流出发，反复在残存网络找增广路并按瓶颈容量调流至无增广路；\n2. 因 $|V|=7$ 匹配数至多 $3$，找出 $3$ 条不交边；结合图含奇圈验最小点覆盖至少 $4$ 点并给出实例。"
    },
    "exam_2025wt_05": {
      "h1": "I 简述最小生成树算法；II 借汇点入边容量上限构饱和流。",
      "h2": "1. Kruskal：边权排序后逐条无圈加入直至 $p-1$ 条边；\n2. 汇点 $t$ 三条入弧容量和为 $5+4+3=12$，令漏标弧 $(v_4,v_7)$ 流量取 $0$ 并分配满流即得最大流与割 $(\\{t\\}^c, \\{t\\})$。"
    },
    "exam_2025wt_06": {
      "h1": "I 割点两侧边用抽屉原理；II 余边成 $1$-因子，按轮辐数分类。",
      "h2": "1. I 删割点 $v$ 分两侧 $V_1, V_2$，因总边数 $a+b=r$，必有一侧 $\\le \\lfloor r/2 \\rfloor$，断该侧即成边割；\n2. II 反设含哈密顿圈 $C$，轮辐边 $S$ 入 $C$ 必为 $2$ 或 $4$ 条：若 $2$ 条导出外圈小圈或内圈缺边，若 $4$ 条则迫使外/内圈余边配对出 $5$-圈。"
    },
    "hw_ch08_01": {
      "h1": "任删 $k-1$ 个顶点得 $G_1$，验证 $\\delta(G_1) \\ge p_1/2$。",
      "h2": "1. 设删去 $k-1$ 点后余 $p_1 = p-k+1$ 个点，每点度数至多减 $k-1$；\n2. 推得 $\\delta(G_1) \\ge \\frac{p+k-1}{2}-(k-1) = \\frac{p_1}{2}$，由不相邻点度和 $\\ge p_1$ 知 $G_1$ 必连通，故 $\\kappa(G) \\ge k$。"
    },
    "hw_ch08_02": {
      "h1": "借 Whitney 不等式 $\\kappa \\le \\lambda \\le 3$，对 $\\kappa$ 逐值分类。",
      "h2": "1. $\\kappa=0$ 或 $3$ 时直接相等；$\\kappa=1$ 时由 $\\lambda \\le \\lfloor 3/2 \\rfloor = 1$ 得 $\\lambda=1$；\n2. $\\kappa=2$ 时取点割 $\\{u,v\\}$，利用两点共 $3$ 条关联边在两分支上的分布必存在大小 $\\le 2$ 的边割，故 $\\lambda=2$。"
    },
    "hw_ch08_03": {
      "h1": "删割点 $v$ 分图成两半，对 $v$ 连向两侧边数用抽屉原理。",
      "h2": "1. 删割点 $v$ 得非空两部分 $V_1,V_2$，设 $v$ 向两侧连边数分别为 $a,b$，满足 $a+b=r$；\n2. 必有一侧边数 $\\le \\lfloor r/2 \\rfloor$，断该侧边即可分离 $V_1$ 与 $V_2 \\cup \\{v\\}$，故 $\\lambda(G) \\le \\lfloor r/2 \\rfloor$。"
    },
    "hw_ch08_04": {
      "h1": "反用 Tutte 定理，借无桥与握手定理估奇分支向 $S$ 的连边数。",
      "h2": "1. 反设存在 $S \\subseteq V$ 使 $G-S$ 的奇分支数 $m > |S|$；\n2. 对任一奇分支 $V_i$，由 $3|V_i| = 2|E_i| + e(V_i, S)$ 知跨边数 $e(V_i, S)$ 为正奇数，结合无桥必 $\\ge 3$；\n3. 汇总得 $3m \\le \\sum e(V_i, S) \\le 3|S| \\implies m \\le |S|$，矛盾。"
    },
    "hw_ch08_05": {
      "h1": "检验源点出边容量之和，通过增广流使某关键割集完全饱和。",
      "h2": "1. 源点 $v_1$ 出边总容量为 $7+8=15$；\n2. 沿可饱和汇点 $v_6$（$4+5+6=15$）的路径分配流量，同时得最小割 $\\{(v_1,v_2),(v_1,v_3)\\}$。"
    },
    "exam_2023a_c05": {
      "h1": "结合 $K_5$ 非平面性及单删一边后是否仍含库氏子图判定。",
      "h2": "$K_5$ 含 $10$ 条边非平面，检验 $K_5 - e$（$9$ 条边）是否可平面嵌入。"
    },
    "exam_2024sim_p01": {
      "h1": "先用 $q \\le 2p-4$ 证存在度 $\\le 3$ 顶点，再对 $p$ 归纳着色。",
      "h2": "1. 反设所有点度 $\\ge 4$，由握手定理得 $q \\ge 2p$，与无三角形平面图推论 $q \\le 2p-4$ 矛盾，故存在点 $v$ 使 $\\deg(v) \\le 3$；\n2. 对 $p$ 归纳：删 $v$ 对 $G-v$ 正常 $4$-着色，加回 $v$ 时其至多 $3$ 个邻点占 $\\le 3$ 色，必余可用色。"
    },
    "exam_2025a_08": {
      "h1": "用团下界定色数与独立数，借补集对偶与 Gallai 式定覆盖。",
      "h2": "1. 含 $K_3$ 故 $\\chi \\ge 3$，构造 $3$-着色；将点集分为两团一点故 $\\alpha \\le 3$，最大独立集补集即最小点覆盖；\n2. 无 $6$ 度点故 $\\gamma \\ge 2$，找 $2$ 点支配全图；$\\lfloor 7/2 \\rfloor = 3$ 定最大匹配，再由 $\\alpha'+\\beta'=7$ 补边得最小边覆盖。"
    },
    "exam_2025a_09": {
      "h1": "用 $rF=2E=sV$ 代入欧拉公式 $V-E+F=2$ 导出分式不等式。",
      "h2": "1. 由每面 $r$ 边、每点 $s$ 棱得 $F=2E/r, V=2E/s$（$r,s \\ge 3$）；\n2. 代入欧拉公式消去 $E$ 得 $\\frac{1}{r}+\\frac{1}{s} = \\frac{1}{2}+\\frac{1}{E} > \\frac{1}{2}$，故 $r,s$ 不能同 $\\ge 4$，枚举得 $5$ 组整数解。"
    },
    "exam_2025wt_08": {
      "h1": "I 统计圈内外弦与面次消元；II 极大非 H 图反例配抽屉原理。",
      "h2": "1. I 设圈长 $p$、内部弦 $m_1$ 条，联立 $\\sum f_i = m_1+1$ 与 $\\sum i f_i = p+2m_1$ 消 $m_1$ 得 $\\sum (i-2)f_i = p-2$（外部同理）；\n2. II 反设极大非哈密顿图 $G$，加边 $uv$ 后取 H-路 $v_1\\cdots v_p$，对邻点下标集 $S,T$ 应用 $|S|+|T|\\ge p$ 得 $S\\cap T\\ne\\varnothing$ 翻接成圈。"
    },
    "exam_2025wt_09": {
      "h1": "I 由全三角面排斥 $\\deg\\le 2$；II 用 $2q=6p-12$ 反证。",
      "h2": "1. I 分类讨论 $\\deg(v)=0,1,2$，必破坏“所有面为 $3$-圈”或“不可再加平面边”的极大性；\n2. II 反设至多 $3$ 个点度 $\\le 5$（且均 $\\ge 3$），其余点度 $\\ge 6$，求和得 $2q \\ge 3|S|+6(p-|S|) \\ge 6p-9$，与 $2q=6p-12$ 矛盾。"
    },
    "hw_ch09_01": {
      "h1": "将边 $x,y$ 收缩为点，利用 $2$ 度顶点强制边合并简化为教材已知构型。",
      "h2": "1. 反设存在含 $x,y$ 的圈 $C$，收缩 $x,y$ 为顶点 $s,t$，圈 $C$ 保持为新图哈密顿圈；\n2. 此时对向点 $u,v$ 度数降为 $2$，其两条邻边必全入圈，合并为边即归约到教材例 8.8 导出矛盾。"
    },
    "hw_ch09_02": {
      "h1": "利用中心 $3$ 度点至少缺一条外联边，将另外两碎片收缩归约到第 1 题。",
      "h2": "1. 反设含圈 $C$，因中心点 $u$ 度为 $3$，必有一条关联边（如 $uv_1$）不在 $C$ 上；\n2. 删去 $uv_1$ 后，$v_1$ 度为 $2$ 迫使 $v_1v_2,v_1v_3 \\in C$，且下方碎片对外两桥边也必在 $C$ 上，收缩其余部分即归约为第 1 题导矛盾。"
    },
    "hw_ch09_03": {
      "h1": "(1)欧拉公式代入 $q\\le 3p-6$；(2)反设握手式违背边数上界。",
      "h2": "1. (1) 由 $p-q+f=2$ 得 $f = q+2-p$，代入简单平面图上界 $q \\le 3p-6$；\n2. (2) 反设度 $\\le 5$ 点至多 $5$ 个（度 $\\ge 4$），其余至少 $p-5$ 点度 $\\ge 6$，求和得 $2q \\ge 20+6(p-5) = 6p-10$ 矛盾。"
    },
    "hw_ch09_04": {
      "h1": "考察正常 $k$-着色的 $k$ 个色类，用合并色类反证任意两色类间必有连边。",
      "h2": "1. 设 $G$ 的一种正常 $k$-着色的非空色类为 $V_1,\\dots,V_k$；\n2. 若存在两色类 $V_i, V_j$ 间无边，则可合并同色降为 $(k-1)$-着色，矛盾；故 $\\binom{k}{2}$ 对色类间各至少含 $1$ 条边。"
    },
    "hw_ch09_05": {
      "h1": "反设面次皆 $\\ge 5$，由面和点握手式估计 $p,q,f$ 代入广义欧拉公式。",
      "h2": "1. 反设所有面次 $\\ge 5$，得 $2q \\ge 5f$（即 $q \\ge \\frac{5}{2}f$）；又 $\\delta(G) \\ge 3$ 得 $2q \\ge 3p$（即 $p \\le \\frac{2}{3}q$）；\n2. 代入广义欧拉公式 $2 \\le k+1 = p-q+f \\le f - \\frac{1}{3}q \\le \\frac{1}{6}f$，导出 $f \\ge 12$ 矛盾。"
    },
    "exam_2023a_f07": {
      "h1": "依据左理想定义写出元素左乘吸收封闭性条件。",
      "h2": "半群对任意左侧元素作用仍落回 $A$ 中，即 $SA \\subseteq A$。"
    },
    "exam_2023a_f08": {
      "h1": "利用“若同时存在左、右单位元，则二者必相等且唯一”定理判定。",
      "h2": "若存在左单位元 $e_l$ 与右单位元 $e_r$，由 $e_l = e_l \\circ e_r = e_r$ 知右单位元必唯一。"
    },
    "exam_2023a_p01": {
      "h1": "反设成半群，对 $a\\circ b$ 分类讨论并利用结合律构造乘积链导矛盾。",
      "h2": "1. 若 $a\\circ b=a$，左乘 $a$ 结合律得 $b\\circ b = a\\circ a$ 即 $c=b$ 矛盾；\n2. 若 $a\\circ b=b$ 或 $c$，依次在两侧乘 $a,b,c$ 均可借助结合律推出 $a\\circ c = c$ 进而导得 $b=a$ 矛盾。"
    },
    "exam_2023a_p03": {
      "h1": "以特征函数映射 $\\varphi(A)=\\chi_A$ 为同构映射，分别证双射与保运算性。",
      "h2": "1. 构造 $\\varphi(A)=\\chi_A$，由特征函数差异处与逆构造 $\\{x\\mid\\chi(x)=1\\}$ 证双射；\n2. 对任一 $x \\in X$ 按 $x \\in A, B$ 归属的四种组合逐一核对 $\\chi_{A\\cup B}(x) = (\\chi_A \\lor \\chi_B)(x)$。"
    },
    "exam_2024sim_f06": {
      "h1": "从最小未处理数字出发依次追踪像直到闭合为一个循环，再处理其余元素。",
      "h2": "追踪 $1\\to 3\\to 5\\to 8\\to 1$ 与 $2\\to 6\\to 2$，注意不动点 $4, 7$。"
    },
    "exam_2024sim_f08": {
      "h1": "直接写出左乘消去为幺半群单位元 $e$ 的定义式。",
      "h2": "左逆元 $a_l$ 需置于 $a$ 左侧相乘得单位元，即 $a_l \\circ a = e$。"
    },
    "exam_2024sim_f09": {
      "h1": "因幺半群含单位元 $e$，$A, SA, AS$ 均可吸收进双边乘积中。",
      "h2": "一般半群生成理想为 $A \\cup SA \\cup AS \\cup SAS$，含 $e$ 时简并为主项 $SAS$。"
    },
    "exam_2024sim_p03": {
      "h1": "充分性借 $aba=a$ 造幂等元，再结合 $ab^2a=e$ 消出单位元。",
      "h2": "1. ($\\Rightarrow$) 直接代换 $ab=ba=e$ 验证两式；\n2. ($\\Leftarrow$) 由 $aba=a$ 推 $(ab)^2=ab$ 与 $(ba)^2=ba$，再在 $(ab)(ba) = ab^2a = e$ 中利用幂等与替换分别消出 $ab=e$ 与 $ba=e$。"
    },
    "exam_2025a_02": {
      "h1": "固定一个对换，构造左乘对换的自身双射以对调奇偶置换。",
      "h2": "1. 取对换 $\\tau = (1\\ 2)$，定义 $f(\\sigma) = \\tau\\sigma$；\n2. 验 $f(f(\\sigma))=\\sigma$ 故为双射，且左乘对换改变对换分解奇偶性，从而在偶、奇置换集间建立一一对应。"
    },
    "exam_2025a_10": {
      "h1": "逐条验证群的四条公理（或直接构造到原群的同构映射）。",
      "h2": "1. 封闭性与结合律直接继承自原群 $(G,\\circ)$；\n2. 验证 $a*u = u*a = a$ 确定单位元为 $u$，验证 $a*(u\\circ a^{-1}\\circ u) = u$ 确定逆元（亦可用 $\\varphi(a)=u^{-1}\\circ a$ 证同构）。"
    },
    "exam_2025wt_04": {
      "h1": "I 换行重排；II 拆循环算对换数判奇偶；III 构左乘对换双射。",
      "h2": "1. I 交换上下两行并按首行递增排列；II 拆为不相交循环，由各循环长度 $(l-1)$ 之和的奇偶性定置换奇偶；\n2. III 当 $n \\ge 2$ 时取 $\\tau=(1\\ 2)$ 令 $\\varphi(\\sigma)=\\tau\\sigma$，证其为奇偶置换集间的双射。"
    },
    "exam_2025wt_10": {
      "h1": "反设成半群，对 $a\\circ b$ 枚举三值并结合律推演导矛盾。",
      "h2": "1. 若 $a\\circ b=a$，左乘 $a$ 用结合律得 $b\\circ b = a\\circ a \\implies c=b$ 矛盾；\n2. 若 $a\\circ b=b$ 或 $c$，利用结合律先推出 $a\\circ c=c$，再右乘 $c$ 推出 $a=b$ 矛盾。"
    },
    "exam_2025wt_12": {
      "h1": "证明生成理想套路：验证其包含 $A$、满足左/双边吸收封闭性及最小性。",
      "h2": "1. 对左理想 $L = A \\cup S\\circ A$，用结合律验证 $S\\circ L \\subseteq L$，且对含 $A$ 的任一左理想 $L'$ 有 $S\\circ A \\subseteq S\\circ L' \\subseteq L'$；\n2. 对双边理想 $I$ 同理分左乘 $S\\circ I$、右乘 $I\\circ S$ 证封闭性，再从任意含 $A$ 理想 $I'$ 推出 $I \\subseteq I'$。"
    },
    "exam_2025wt_14": {
      "h1": "($\\Rightarrow$)用 $e \\in H$；($\\Leftarrow$)用子群对乘法和逆元的封闭性双向包含。",
      "h2": "1. ($\\Rightarrow$) 由 $e \\in H$ 得 $a = ae \\in aH = H$；\n2. ($\\Leftarrow$) 若 $a \\in H$，则 $ah \\in H$ 得 $aH \\subseteq H$；又 $a^{-1} \\in H$ 故任取 $h \\in H$ 可写为 $a(a^{-1}h) \\in aH$。"
    },
    "hw_ch10_01": {
      "h1": "先写逆否命题“$xy=yx \\implies x=y$”，用结合律凑交换对。",
      "h2": "1. (1) 由 $(aa)a=a(aa)$ 取 $x=aa,y=a$ 用逆否命题得 $aa=a$；\n2. (2) 由 $(aba)a = a(aba) = aba$ 凑出交换对得 $aba=a$；\n3. (3) 借助 $cac=c$ 与 $aca=a$ 验证 $(abc)(ac) = (ac)(abc)$ 从而 $abc=ac$。"
    },
    "hw_ch10_02": {
      "h1": "取元素 $b$ 作幂序列，由有限性必有 $b^i=b^{i+k}$，再凑倍周期幂。",
      "h2": "1. 因 $S$ 有限，存在 $i \\ge 1, k \\ge 1$ 使 $b^i = b^{i+k}$，归纳得对一切 $r \\ge 0$ 有 $b^i = b^{i+rk}$；\n2. 选取 $r$ 使 $rk \\ge i$，令 $a = b^{rk}$，利用 $b^{2rk} = b^{rk-i}b^{i+rk} = b^{rk-i}b^i = b^{rk}$ 证 $a^2=a$。"
    },
    "hw_ch10_03": {
      "h1": "依次验证单位元 $e$ 幂等、可交换性保证幂等元乘积封闭以及结合律继承。",
      "h2": "1. $e \\circ e = e$ 故含单位元；\n2. 对 $a,b \\in P$，利用交换律与结合律重排 $(ab)(ab) = (aa)(bb) = ab \\in P$，结合律自然继承。"
    },
    "hw_ch10_04": {
      "h1": "直接按照同态映射定义，连续两次展开复合运算式验证保持运算即可。",
      "h2": "任取 $a,b \\in S_1$，依次将 $(\\varphi_2\\circ\\varphi_1)(a\\circ b)$ 展开并先后应用 $\\varphi_1$ 与 $\\varphi_2$ 的同态性质。"
    },
    "hw_ch10_05": {
      "h1": "逐条核对封闭性、结合律，并从定义出发找出单位元与逆元。",
      "h2": "1. 封闭与结合律由 $(G,\\circ)$ 直接保证；\n2. 验证 $a*u=u*a=a$ 定单位元 $u$，验证 $a*(u\\circ a^{-1}\\circ u)=u$ 定逆元（亦可用 $f(x)=u\\circ x$ 证群同构）。"
    }
  }
};
