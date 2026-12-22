window.LISAN_BANK = {
  "meta": {
    "title": "哈尔滨工业大学（本部）《离散数学》复习题库（26秋）",
    "total": 794,
    "generated_at": "2026-12-22"
  },
  "questions": [
    {
      "id": "exam_2023a_c01",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》一、选择题第1题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "集合相等",
        "集合的无序性与互异性"
      ],
      "question": "设 $a, b, c$ 各不相同，下面哪个等式成立？$\\varepsilon$ 表示空。\nA. $\\{a, b, a\\} = \\{b, a\\}$\nB. $\\{\\{a\\}, \\{b\\}\\} = \\{\\{a, b\\}\\}$\nC. $\\{\\{a, b\\}, c, \\varepsilon\\} = \\{\\{a, b\\}, c\\}$\nD. $\\{\\varepsilon, \\{\\varepsilon\\}, a, b\\} = \\{\\{\\varepsilon, \\{\\varepsilon\\}\\}, a, b\\}$",
      "answer": "A。集合的元素具有无序性与互异性，故 $\\{a, b, a\\} = \\{b, a\\}$。",
      "note": "易错点：C 中 $\\varepsilon$ 作为空集（元素）是集合的一个成员，不能从集合中省略。"
    },
    {
      "id": "exam_2023a_c03",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》一、选择题第3题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "集合表示",
        "罗素悖论思想"
      ],
      "question": "下列描述正确的是（ ）。\nA. 对任何集 $Y$，$\\{x \\mid x \\in Y\\} \\ne \\{Y \\mid Y \\in Y\\}$\nB. 对任何集 $Y$，$\\{x \\mid x \\in Y\\} \\ne \\{Y \\mid Y \\notin Y\\}$\nC. 对任何集 $Y$，$Y \\subseteq \\{Y\\}$\nD. 对任何集 $Y$，$Y \\subseteq 2^Y$",
      "answer": "B。若 $Y = \\{Y \\mid Y \\notin Y\\}$（集合 $Z$ 满足对任意 $Y$ 有 $Y \\in Z \\iff Y \\notin Y$），代入 $Y=Z$ 会导致罗素悖论 $Z \\in Z \\iff Z \\notin Z$，故对任何集 $Y$ 均有 $\\{x \\mid x \\in Y\\} \\ne \\{Y \\mid Y \\notin Y\\}$。",
      "note": ""
    },
    {
      "id": "exam_2023a_c07",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》一、选择题第7题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "集合与元素",
        "属于与包含"
      ],
      "question": "集合 $X = \\{a, 3, 4, 2\\}$，下列哪个命题是错误的？\nA. $\\varnothing \\subseteq X$\nB. $\\{a\\} \\subseteq X$\nC. $\\{a, 3, 4, 2\\} \\subseteq X$\nD. $\\{a\\} \\in X$",
      "answer": "D。$X$ 的元素为 $a, 3, 4, 2$，并不包含集合 $\\{a\\}$ 作为元素，故 $\\{a\\} \\in X$ 错误。",
      "note": ""
    },
    {
      "id": "exam_2023a_s04",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》三、简答题第4题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "笛卡尔积",
        "对称差",
        "容斥原理"
      ],
      "question": "设 $A, B, C$ 是集合：\n(1) 证明：$A \\times (B \\cap C) = (A \\times B) \\cap (A \\times C)$；\n(2) 证明：$|A \\triangle B| = |A| + |B| - 2|A \\cap B|$。",
      "answer": "(1) 【证明】先证 $A \\times (B \\cap C) \\subseteq (A \\times B) \\cap (A \\times C)$。假设 $(x, y) \\in A \\times (B \\cap C)$，则 $x \\in A$ 且 $y \\in B \\cap C$，从而 $y \\in B$ 且 $y \\in C$，于是 $(x, y) \\in A \\times B$ 且 $(x, y) \\in A \\times C$，故 $(x, y) \\in (A \\times B) \\cap (A \\times C)$，因此 $A \\times (B \\cap C) \\subseteq (A \\times B) \\cap (A \\times C)$。\n再证 $(A \\times B) \\cap (A \\times C) \\subseteq A \\times (B \\cap C)$。假设 $(x, y) \\in (A \\times B) \\cap (A \\times C)$，则 $(x, y) \\in A \\times B$ 且 $(x, y) \\in A \\times C$，于是 $x \\in A$ 且 $y \\in B$ 且 $y \\in C$，亦即 $x \\in A$ 且 $y \\in B \\cap C$，故 $(x, y) \\in A \\times (B \\cap C)$，从而有 $(A \\times B) \\cap (A \\times C) \\subseteq A \\times (B \\cap C)$。\n综上，$A \\times (B \\cap C) = (A \\times B) \\cap (A \\times C)$。\n\n(2) 【证明】\n$$|A \\triangle B| = |(A \\cup B) \\setminus (A \\cap B)| = |A \\cup B| - |A \\cap B| = |A| + |B| - |A \\cap B| - |A \\cap B| = |A| + |B| - 2|A \\cap B|.$$",
      "note": ""
    },
    {
      "id": "exam_2024sim_c01",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》一、选择题第1题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "空集",
        "幂集",
        "属于与包含"
      ],
      "question": "现有四个命题如下：①对每个集 $A$，$\\varnothing \\in A$；②对每个集 $A$，$\\varnothing \\subseteq A$；③对每个集 $A$，$A \\in 2^A$；④对每个集 $A$，$A \\subseteq 2^A$；则上述命题中真命题的个数为（ ）。\nA. $1$\nB. $2$\nC. $3$\nD. $4$",
      "answer": "B。②和③为真命题（空集是任何集合的子集；任何集合都是自身幂集的元素）；①和④为假命题（例如 $A = \\varnothing$ 时 $\\varnothing \\notin \\varnothing$；一般集 $A$ 的元素未必是集合，故 $A \\subseteq 2^A$ 不恒成立）。",
      "note": ""
    },
    {
      "id": "exam_2024sim_c04",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》一、选择题第4题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "幂集基数",
        "集合基数"
      ],
      "question": "设 $S = \\{1, 2, 3\\}$，则 $|2^S| =$（ ）。\nA. $3$\nB. $6$\nC. $8$\nD. $9$",
      "answer": "C。$|2^S| = 2^{|S|} = 2^3 = 8$。",
      "note": ""
    },
    {
      "id": "exam_2024sim_s04",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》三、简答题第4题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "笛卡尔积",
        "对称差结合律"
      ],
      "question": "(1) 设 $A, B$ 是集合，证明 $A \\times B = B \\times A$ 当且仅当下列条件之一成立：① $A = \\varnothing$；② $B = \\varnothing$；③ $A = B$。\n(2) 设 $A, B, C$ 是集合，证明 $A \\triangle (B \\triangle C) = (A \\triangle B) \\triangle C$。",
      "answer": "(1) 【证明】\n必要性（$\\Rightarrow$）：假设结论不成立，即 $A \\ne \\varnothing$ 且 $B \\ne \\varnothing$ 且 $A \\ne B$，则 $A \\times B = B \\times A \\ne \\varnothing$。对于任意 $x \\in A, y \\in B$，均有 $(x, y) \\in A \\times B = B \\times A$，从而可得 $x \\in B$ 且 $y \\in A$，所以 $A \\subseteq B$ 且 $B \\subseteq A$，即 $A = B$，矛盾。因此 ① $A = \\varnothing$、② $B = \\varnothing$、③ $A = B$ 中至少有一个成立。\n充分性（$\\Leftarrow$）：若 $A = \\varnothing$ 或 $B = \\varnothing$，则 $A \\times B = \\varnothing = B \\times A$；若 $A = B$，显然 $A \\times B = A \\times A = B \\times A$。\n\n(2) 【证明】记 $A^c$ 为集合 $A$ 的补集，则\n$$\n\\begin{aligned}\nA \\triangle (B \\triangle C) &= ((A \\setminus B) \\cup (B \\setminus A)) \\triangle C = ((A \\cap B^c) \\cup (B \\cap A^c)) \\triangle C \\\\\n&= (((A \\cap B^c) \\cup (B \\cap A^c)) \\cap C^c) \\cup (C \\cap ((A \\cap B^c) \\cup (B \\cap A^c))^c) \\\\\n&= (A \\cap B^c \\cap C^c) \\cup (A^c \\cap B \\cap C^c) \\cup (C \\cap (A^c \\cup B) \\cap (B^c \\cup A)) \\\\\n&= (A \\cap B^c \\cap C^c) \\cup (A^c \\cap B \\cap C^c) \\cup (A^c \\cap B^c \\cap C) \\cup (A \\cap B \\cap C).\n\\end{aligned}\n$$\n同理（或由对称性）可得\n$$(A \\triangle B) \\triangle C = (A \\cap B^c \\cap C^c) \\cup (A^c \\cap B \\cap C^c) \\cup (A^c \\cap B^c \\cap C) \\cup (A \\cap B \\cap C).$$\n因此，$A \\triangle (B \\triangle C) = (A \\triangle B) \\triangle C$。",
      "note": "注：原卷参考答案中 (1) 误将必要性与充分性的名称对调，此处已按逻辑方向修正。"
    },
    {
      "id": "exam_2025a_01",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "exam_main",
      "source_detail": "《2025秋离散数学A卷回忆题》第1题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "幂集",
        "交集与并集"
      ],
      "question": "用 $\\mathcal{P}(A)$（或 $2^A$）表示集合 $A$ 的幂集。证明：对任意集合 $A, B$，都有 $\\mathcal{P}(A \\cap B) = \\mathcal{P}(A) \\cap \\mathcal{P}(B)$，并说明为什么不能直接把等式中的交集换成并集。",
      "answer": "【证明】幂集的元素本身是集合。对任意集合 $X$，有\n$$\n\\begin{aligned}\nX \\in \\mathcal{P}(A \\cap B) &\\iff X \\subseteq A \\cap B \\\\\n&\\iff X \\subseteq A \\ \\land \\ X \\subseteq B \\\\\n&\\iff X \\in \\mathcal{P}(A) \\ \\land \\ X \\in \\mathcal{P}(B) \\\\\n&\\iff X \\in \\mathcal{P}(A) \\cap \\mathcal{P}(B).\n\\end{aligned}\n$$\n由集合外延性公理即得 $\\mathcal{P}(A \\cap B) = \\mathcal{P}(A) \\cap \\mathcal{P}(B)$。\n\n不能把交集直接换成并集：一般仅有 $\\mathcal{P}(A) \\cup \\mathcal{P}(B) \\subseteq \\mathcal{P}(A \\cup B)$，反向不一定成立。例如取 $A = \\{1\\}$，$B = \\{2\\}$，则 $\\{1, 2\\} \\in \\mathcal{P}(A \\cup B)$，但 $\\{1, 2\\} \\notin \\mathcal{P}(A)$ 且 $\\{1, 2\\} \\notin \\mathcal{P}(B)$，故 $\\{1, 2\\} \\notin \\mathcal{P}(A) \\cup \\mathcal{P}(B)$。",
      "note": ""
    },
    {
      "id": "hw_ch01_01",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "hw_26fall",
      "source_detail": "26秋第1章作业第1题",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "集合表示",
        "幂集",
        "子集枚举"
      ],
      "question": "假设 $A = \\{\\varnothing, \\{1, 2\\}, \\{2, 3\\}, \\{\\varnothing\\}\\}$，$B = \\{F \\mid E \\in A,\\, F \\subseteq 2^E\\}$，请列出 $B$ 的每个元素。",
      "answer": "【参考解答】\n由 $B = \\{F \\mid E \\in A,\\, F \\subseteq 2^E\\} = \\bigcup_{E \\in A} 2^{2^E}$，先分别求出 $A$ 中每个元素 $E$ 的幂集 $2^E$ 及其子集 $F \\subseteq 2^E$：\n\n1. 当 $E = \\varnothing$ 时，$2^\\varnothing = \\{\\varnothing\\}$，其子集 $F$ 有 $2$ 个：\n   $$\\varnothing,\\; \\{\\varnothing\\}$$\n2. 当 $E = \\{1, 2\\}$ 时，$2^{\\{1, 2\\}} = \\{\\varnothing, \\{1\\}, \\{2\\}, \\{1, 2\\}\\}$，其子集 $F$ 有 $2^4 = 16$ 个：\n   - $0$ 元子集：$\\varnothing$\n   - $1$ 元子集：$\\{\\varnothing\\},\\; \\{\\{1\\}\\},\\; \\{\\{2\\}\\},\\; \\{\\{1, 2\\}\\}$\n   - $2$ 元子集：$\\{\\varnothing, \\{1\\}\\},\\; \\{\\varnothing, \\{2\\}\\},\\; \\{\\varnothing, \\{1, 2\\}\\},\\; \\{\\{1\\}, \\{2\\}\\},\\; \\{\\{1\\}, \\{1, 2\\}\\},\\; \\{\\{2\\}, \\{1, 2\\}\\}$\n   - $3$ 元子集：$\\{\\varnothing, \\{1\\}, \\{2\\}\\},\\; \\{\\varnothing, \\{1\\}, \\{1, 2\\}\\},\\; \\{\\varnothing, \\{2\\}, \\{1, 2\\}\\},\\; \\{\\{1\\}, \\{2\\}, \\{1, 2\\}\\}$\n   - $4$ 元子集：$\\{\\varnothing, \\{1\\}, \\{2\\}, \\{1, 2\\}\\}$\n3. 当 $E = \\{2, 3\\}$ 时，$2^{\\{2, 3\\}} = \\{\\varnothing, \\{2\\}, \\{3\\}, \\{2, 3\\}\\}$，其子集 $F$ 有 $2^4 = 16$ 个（其中 $\\varnothing, \\{\\varnothing\\}, \\{\\{2\\}\\}, \\{\\varnothing, \\{2\\}\\}$ 与上重复，新增 $12$ 个）：\n   - 新增 $1$ 元子集：$\\{\\{3\\}\\},\\; \\{\\{2, 3\\}\\}$\n   - 新增 $2$ 元子集：$\\{\\varnothing, \\{3\\}\\},\\; \\{\\varnothing, \\{2, 3\\}\\},\\; \\{\\{2\\}, \\{3\\}\\},\\; \\{\\{2\\}, \\{2, 3\\}\\},\\; \\{\\{3\\}, \\{2, 3\\}\\}$\n   - 新增 $3$ 元子集：$\\{\\varnothing, \\{2\\}, \\{3\\}\\},\\; \\{\\varnothing, \\{2\\}, \\{2, 3\\}\\},\\; \\{\\varnothing, \\{3\\}, \\{2, 3\\}\\},\\; \\{\\{2\\}, \\{3\\}, \\{2, 3\\}\\}$\n   - 新增 $4$ 元子集：$\\{\\varnothing, \\{2\\}, \\{3\\}, \\{2, 3\\}\\}$\n4. 当 $E = \\{\\varnothing\\}$ 时，$2^{\\{\\varnothing\\}} = \\{\\varnothing, \\{\\varnothing\\}\\}$，其子集 $F$ 有 $2^2 = 4$ 个（其中 $\\varnothing, \\{\\varnothing\\}$ 已列出，新增 $2$ 个）：\n   $$\\{\\{\\varnothing\\}\\},\\; \\{\\varnothing, \\{\\varnothing\\}\\}$$\n\n综上，$B$ 共有 $16 + 12 + 2 = 30$ 个元素，即：\n$$\\begin{aligned}\nB = \\bigl\\{ &\\varnothing,\\; \\{\\varnothing\\},\\; \\{\\{1\\}\\},\\; \\{\\{2\\}\\},\\; \\{\\{3\\}\\},\\; \\{\\{\\varnothing\\}\\},\\; \\{\\{1, 2\\}\\},\\; \\{\\{2, 3\\}\\}, \\\\\n&\\{\\varnothing, \\{1\\}\\},\\; \\{\\varnothing, \\{2\\}\\},\\; \\{\\varnothing, \\{3\\}\\},\\; \\{\\varnothing, \\{\\varnothing\\}\\},\\; \\{\\varnothing, \\{1, 2\\}\\},\\; \\{\\varnothing, \\{2, 3\\}\\}, \\\\\n&\\{\\{1\\}, \\{2\\}\\},\\; \\{\\{1\\}, \\{1, 2\\}\\},\\; \\{\\{2\\}, \\{1, 2\\}\\},\\; \\{\\{2\\}, \\{3\\}\\},\\; \\{\\{2\\}, \\{2, 3\\}\\},\\; \\{\\{3\\}, \\{2, 3\\}\\}, \\\\\n&\\{\\varnothing, \\{1\\}, \\{2\\}\\},\\; \\{\\varnothing, \\{1\\}, \\{1, 2\\}\\},\\; \\{\\varnothing, \\{2\\}, \\{1, 2\\}\\},\\; \\{\\{1\\}, \\{2\\}, \\{1, 2\\}\\}, \\\\\n&\\{\\varnothing, \\{2\\}, \\{3\\}\\},\\; \\{\\varnothing, \\{2\\}, \\{2, 3\\}\\},\\; \\{\\varnothing, \\{3\\}, \\{2, 3\\}\\},\\; \\{\\{2\\}, \\{3\\}, \\{2, 3\\}\\}, \\\\\n&\\{\\varnothing, \\{1\\}, \\{2\\}, \\{1, 2\\}\\},\\; \\{\\varnothing, \\{2\\}, \\{3\\}, \\{2, 3\\}\\} \\bigr\\}.\n\\end{aligned}$$",
      "note": "注意区分 $\\varnothing$、$\\{\\varnothing\\}$ 与 $\\{\\{\\varnothing\\}\\}$，以及 $F \\subseteq 2^E$（即 $F \\in 2^{2^E}$）而非 $F \\in 2^E$。"
    },
    {
      "id": "hw_ch01_02",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "hw_26fall",
      "source_detail": "26秋第1章作业第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "集合序列",
        "上极限",
        "下极限",
        "无限交并"
      ],
      "question": "设 $A_1, A_2, A_3, \\cdots$ 是集合的无穷序列，$\\overline{A}$ 由这样的元素 $x$ 构成：$x$ 属于集序列 $A_1, A_2, A_3, \\cdots$ 的无穷多项，$\\overline{A}$ 称为 $A_1, A_2, A_3, \\cdots$ 的上极限，记为 $\\overline{\\lim\\limits_{n\\to\\infty} A_n}$。$\\underline{A}$ 由这样的元素 $x$ 构成：集序列 $A_1, A_2, A_3, \\cdots$ 只有有限项不包含 $x$，$\\underline{A}$ 称为 $A_1, A_2, A_3, \\cdots$ 的下极限，记为 $\\underline{\\lim\\limits_{n\\to\\infty} A_n}$。试证明：\n(1) $\\overline{\\lim\\limits_{n\\to\\infty} A_n} = \\bigcap_{n=1}^{\\infty} \\left(\\bigcup_{k=n}^{\\infty} A_k\\right)$；\n(2) $\\underline{\\lim\\limits_{n\\to\\infty} A_n} = \\bigcup_{n=1}^{\\infty} \\left(\\bigcap_{k=n}^{\\infty} A_k\\right)$。",
      "answer": "【证明】\n(1) 令 $A = \\overline{\\lim\\limits_{n\\to\\infty} A_n}$，$B = \\bigcap_{n=1}^{\\infty} \\left(\\bigcup_{k=n}^{\\infty} A_k\\right)$。\n- 先证 $A \\subseteq B$：假设 $x \\in A$，则存在无穷递增下标列 $i_1 < i_2 < i_3 < \\cdots$ 使得 $x \\in A_{i_k}$（$k = 1, 2, 3, \\cdots$）。于是对 $\\forall n \\in \\mathbb{N}$，总存在 $i_l > n$ 使得 $x \\in A_{i_l} \\subseteq \\bigcup_{k=n}^{\\infty} A_k$，从而 $x \\in \\bigcap_{n=1}^{\\infty} \\left(\\bigcup_{k=n}^{\\infty} A_k\\right) = B$，所以 $A \\subseteq B$。\n- 再证 $B \\subseteq A$：假设 $x \\in B$，则对 $\\forall n \\in \\mathbb{N}$，都有 $x \\in \\bigcup_{k=n}^{\\infty} A_k$。当 $n = 1$ 时，$x \\in \\bigcup_{k=1}^{\\infty} A_k$，于是 $\\exists i_1 \\in \\mathbb{N}$ 使得 $x \\in A_{i_1}$；取 $n = i_1 + 1$ 时，$x \\in \\bigcup_{k=i_1+1}^{\\infty} A_k$，于是 $\\exists i_2 \\in \\mathbb{N},\\, i_2 > i_1$ 使得 $x \\in A_{i_2}$；取 $n = i_2 + 1$ 时，依此类推，可得 $i_1 < i_2 < i_3 < \\cdots$ 使得 $x \\in A_{i_k}$（$k = 1, 2, 3, \\cdots$），即 $x \\in A$，所以 $B \\subseteq A$。\n\n综上，$A = B$，即 $\\overline{\\lim\\limits_{n\\to\\infty} A_n} = \\bigcap_{n=1}^{\\infty} \\left(\\bigcup_{k=n}^{\\infty} A_k\\right)$。\n\n(2) 令 $A = \\underline{\\lim\\limits_{n\\to\\infty} A_n}$，$B = \\bigcup_{n=1}^{\\infty} \\left(\\bigcap_{k=n}^{\\infty} A_k\\right)$。\n- 先证 $A \\subseteq B$：假设 $x \\in A$，则只有有限个集合不包含 $x$，故 $\\exists i \\in \\mathbb{N}$，使得对 $\\forall l \\ge i$（或取最大不含 $x$ 的下标之后），有 $x \\in A_l$，亦即 $x \\in \\bigcap_{k=i}^{\\infty} A_k \\subseteq \\bigcup_{n=1}^{\\infty} \\left(\\bigcap_{k=n}^{\\infty} A_k\\right) = B$，所以 $A \\subseteq B$。\n- 再证 $B \\subseteq A$：假设 $x \\in B$，则 $\\exists i \\in \\mathbb{N}$ 使得 $x \\in \\bigcap_{k=i}^{\\infty} A_k$，亦即 $\\exists i \\in \\mathbb{N}$，使得对 $\\forall l \\ge i$ 均有 $x \\in A_l$，因此集序列中至多只有前 $i-1$ 项（有限项）不包含 $x$，故 $x \\in A$，所以 $B \\subseteq A$。\n\n综上，$A = B$，即 $\\underline{\\lim\\limits_{n\\to\\infty} A_n} = \\bigcup_{n=1}^{\\infty} \\left(\\bigcap_{k=n}^{\\infty} A_k\\right)$。",
      "note": "集合上极限与下极限的定义转化为全称/存在量词的逻辑表达是核心技巧，常与 $\\underline{\\lim} A_n \\subseteq \\overline{\\lim} A_n$ 及单调集列极限一起考查。"
    },
    {
      "id": "hw_ch01_03",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "hw_26fall",
      "source_detail": "26秋第1章作业第3题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "对称差",
        "数学归纳法",
        "奇偶计数"
      ],
      "question": "设 $A_1, A_2, \\cdots, A_n$ 是集合的序列，使用数学归纳法证明：“$x \\in A_1 \\triangle A_2 \\triangle \\cdots \\triangle A_n$”当且仅当“$x$ 恰好属于 $A_1, A_2, \\cdots, A_n$ 中的奇数个集合”。",
      "answer": "【参考解答】\n对集合个数 $n$ 使用数学归纳法证明：\n1. **归纳基础**：当 $n = 1$ 时，$x \\in A_1$ 当且仅当 $x$ 属于 $\\{A_1\\}$ 中的 $1$ 个（即奇数个）集合，命题显然成立。\n   （若从 $n = 2$ 看，$x \\in A_1 \\triangle A_2 = (A_1 \\setminus A_2) \\cup (A_2 \\setminus A_1)$ 当且仅当 $x \\in A_1, x \\notin A_2$ 或 $x \\notin A_1, x \\in A_2$，即 $x$ 恰好属于 $A_1, A_2$ 中的 $1$ 个集合，也成立。）\n2. **归纳假设**：假设当 $n = k$（$k \\ge 1$）时命题成立，即 $x \\in A_1 \\triangle A_2 \\triangle \\cdots \\triangle A_k$ 当且仅当 $x$ 恰好属于 $A_1, A_2, \\cdots, A_k$ 中的奇数个集合。\n3. **归纳步骤**：考虑 $n = k + 1$。由对称差的结合律，令 $B = A_1 \\triangle A_2 \\triangle \\cdots \\triangle A_k$，则\n   $$A_1 \\triangle A_2 \\triangle \\cdots \\triangle A_k \\triangle A_{k+1} = B \\triangle A_{k+1} = (B \\setminus A_{k+1}) \\cup (A_{k+1} \\setminus B).$$\n   分两种情况讨论：\n   - **情况 1**：若 $x \\notin A_{k+1}$，则 $x \\in B \\triangle A_{k+1} \\iff x \\in B$。由归纳假设，$x \\in B$ 当且仅当 $x$ 属于 $A_1, \\cdots, A_k$ 中的奇数个集合；又因为 $x \\notin A_{k+1}$，故这等价于 $x$ 属于 $A_1, \\cdots, A_k, A_{k+1}$ 中的奇数个集合。\n   - **情况 2**：若 $x \\in A_{k+1}$，则 $x \\in B \\triangle A_{k+1} \\iff x \\notin B$。由归纳假设，$x \\notin B$ 当且仅当 $x$ 属于 $A_1, \\cdots, A_k$ 中的偶数个集合；加上 $x \\in A_{k+1}$，这恰好等价于 $x$ 属于 $A_1, \\cdots, A_k, A_{k+1}$ 中的奇数个集合。\n\n综合两种情况，$x \\in A_1 \\triangle A_2 \\triangle \\cdots \\triangle A_{k+1}$ 当且仅当 $x$ 恰好属于 $A_1, \\cdots, A_{k+1}$ 中的奇数个集合。由数学归纳法，命题对一切正整数 $n$ 成立。",
      "note": "利用对称差结合律和“分 $x \\in A_{k+1}$ 与 $x \\notin A_{k+1}$ 讨论”可使归纳步骤非常简洁。"
    },
    {
      "id": "hw_ch01_04",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "hw_26fall",
      "source_detail": "26秋第1章作业第4题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "笛卡尔积",
        "补集",
        "集合恒等式"
      ],
      "question": "设 $A \\subseteq X,\\; B \\subseteq Y$，试证：$(A \\times B)^c = (A^c \\times B) \\cup (A \\times B^c) \\cup (A^c \\times B^c)$。",
      "answer": "【参考解答】\n题中全集为 $X \\times Y$，且 $A^c = X \\setminus A$，$B^c = Y \\setminus B$，$(A \\times B)^c = (X \\times Y) \\setminus (A \\times B)$。\n\n【证法一（元素互含法）】\n1. 先证 $(A \\times B)^c \\subseteq (A^c \\times B) \\cup (A \\times B^c) \\cup (A^c \\times B^c)$：\n   任取 $(x, y) \\in (A \\times B)^c$，则 $(x, y) \\in X \\times Y$ 且 $(x, y) \\notin A \\times B$。因此 $x \\in X, y \\in Y$，且 $x \\notin A$ 或 $y \\notin B$。按 $x \\in A$ 与 $y \\in B$ 的归属可分为三种情况：\n   - 若 $x \\notin A$ 且 $y \\in B$，则 $x \\in A^c, y \\in B$，故 $(x, y) \\in A^c \\times B$；\n   - 若 $x \\in A$ 且 $y \\notin B$，则 $x \\in A, y \\in B^c$，故 $(x, y) \\in A \\times B^c$；\n   - 若 $x \\notin A$ 且 $y \\notin B$，则 $x \\in A^c, y \\in B^c$，故 $(x, y) \\in A^c \\times B^c$。\n   三种情况下均有 $(x, y) \\in (A^c \\times B) \\cup (A \\times B^c) \\cup (A^c \\times B^c)$。\n2. 再证 $(A^c \\times B) \\cup (A \\times B^c) \\cup (A^c \\times B^c) \\subseteq (A \\times B)^c$：\n   任取 $(x, y) \\in (A^c \\times B) \\cup (A \\times B^c) \\cup (A^c \\times B^c)$，必有 $(x, y) \\in X \\times Y$。若 $(x, y) \\in A^c \\times B$ 或 $(x, y) \\in A^c \\times B^c$，则 $x \\notin A$；若 $(x, y) \\in A \\times B^c$，则 $y \\notin B$。因此必有 $x \\notin A$ 或 $y \\notin B$，从而 $(x, y) \\notin A \\times B$，即 $(x, y) \\in (A \\times B)^c$。\n\n综上，$(A \\times B)^c = (A^c \\times B) \\cup (A \\times B^c) \\cup (A^c \\times B^c)$。\n\n【证法二（集合运算律）】\n$$\\begin{aligned}\n(A \\times B)^c &= (X \\times Y) \\setminus (A \\times B) \\\\\n&= ((A \\cup A^c) \\times (B \\cup B^c)) \\setminus (A \\times B) \\\\\n&= \\bigl((A \\times B) \\cup (A^c \\times B) \\cup (A \\times B^c) \\cup (A^c \\times B^c)\\bigr) \\setminus (A \\times B) \\\\\n&= (A^c \\times B) \\cup (A \\times B^c) \\cup (A^c \\times B^c)\n\\end{aligned}$$\n（因右侧三项均与 $A \\times B$ 互不相交）。",
      "note": "注意明确补集对应的全集分别是 $X$、$Y$ 与 $X \\times Y$。"
    },
    {
      "id": "hw_ch01_05",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "hw_26fall",
      "source_detail": "26秋第1章作业第5题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "容斥原理",
        "整除计数",
        "集合基数"
      ],
      "question": "利用容斥原理求 $1$ 到 $250$ 之间不能被 $2, 3, 5, 7$ 中任一数整除的数的个数，要求给出套用容斥原理公式的计算过程。",
      "answer": "【参考解答】\n设全集 $S = \\{1, 2, \\cdots, 250\\}$，则 $|S| = 250$。分别记 $A_1, A_2, A_3, A_4$ 为 $S$ 中能被 $2, 3, 5, 7$ 整除的数构成的集合。\n\n由整除计数公式，各单个集合及交集的基数分别为：\n- $|A_1| = \\lfloor 250 / 2 \\rfloor = 125$，$|A_2| = \\lfloor 250 / 3 \\rfloor = 83$，$|A_3| = \\lfloor 250 / 5 \\rfloor = 50$，$|A_4| = \\lfloor 250 / 7 \\rfloor = 35$；\n- $|A_1 \\cap A_2| = \\lfloor 250 / 6 \\rfloor = 41$，$|A_1 \\cap A_3| = \\lfloor 250 / 10 \\rfloor = 25$，$|A_1 \\cap A_4| = \\lfloor 250 / 14 \\rfloor = 17$，\n  $|A_2 \\cap A_3| = \\lfloor 250 / 15 \\rfloor = 16$，$|A_2 \\cap A_4| = \\lfloor 250 / 21 \\rfloor = 11$，$|A_3 \\cap A_4| = \\lfloor 250 / 35 \\rfloor = 7$；\n- $|A_1 \\cap A_2 \\cap A_3| = \\lfloor 250 / 30 \\rfloor = 8$，$|A_1 \\cap A_2 \\cap A_4| = \\lfloor 250 / 42 \\rfloor = 5$，\n  $|A_1 \\cap A_3 \\cap A_4| = \\lfloor 250 / 70 \\rfloor = 3$，$|A_2 \\cap A_3 \\cap A_4| = \\lfloor 250 / 105 \\rfloor = 2$；\n- $|A_1 \\cap A_2 \\cap A_3 \\cap A_4| = \\lfloor 250 / 210 \\rfloor = 1$。\n\n由容斥原理，能被 $2, 3, 5, 7$ 中至少一个整除的数的个数为：\n$$\\begin{aligned}\n|A_1 \\cup A_2 \\cup A_3 \\cup A_4| &= \\sum_{i=1}^4 |A_i| - \\sum_{1 \\le i < j \\le 4} |A_i \\cap A_j| + \\sum_{1 \\le i < j < k \\le 4} |A_i \\cap A_j \\cap A_k| - |A_1 \\cap A_2 \\cap A_3 \\cap A_4| \\\\\n&= (125 + 83 + 50 + 35) - (41 + 25 + 17 + 16 + 11 + 7) + (8 + 5 + 3 + 2) - 1 \\\\\n&= 293 - 117 + 18 - 1 = 193.\n\\end{aligned}$$\n\n因此，$1$ 到 $250$ 之间不能被 $2, 3, 5, 7$ 中任一数整除的数的个数为：\n$$|S \\setminus (A_1 \\cup A_2 \\cup A_3 \\cup A_4)| = |S| - |A_1 \\cup A_2 \\cup A_3 \\cup A_4| = 250 - 193 = 57.$$",
      "note": "容斥原理标准计算题：注意先算最小公倍数（因 $2,3,5,7$ 两两互素，可直接相乘）再向下取整，勿漏掉任意组合项。"
    },
    {
      "id": "tbex_ch01_01",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》例1.2（P5）",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "集合",
        "属于关系",
        "非传递性"
      ],
      "question": "设 $A, B, C$ 为集合，如果 $A \\in B$ 且 $B \\in C$ 成立，问 $A \\in C$ 是否一定成立？",
      "answer": "不一定成立。\n（1）反例：令 $A=\\{a\\}$，$B=\\{\\{a\\}\\}$，$C=\\{\\{\\{a\\}\\}\\}$。此时 $A \\in B$ 且 $B \\in C$ 均成立，但 $C$ 的元素仅有 $\\{\\{a\\}\\}$，故 $A=\\{a\\} \\notin C$。这说明属于关系 $\\in$ 一般不具有传递性。\n（2）可成立的特例：存在特定集合使三者同时成立，例如 $A=\\{a\\}$，$B=\\{\\{a\\}, a\\}$，$C=\\{\\{\\{a\\}, a\\}, \\{a\\}\\}$，此时 $A \\in B$、$B \\in C$ 且 $A \\in C$。",
      "note": "易错点：混淆属于关系 $\\in$ 与包含关系 $\\subseteq$ 的传递性，$\\subseteq$ 具有传递性而 $\\in$ 一般不具有传递性。"
    },
    {
      "id": "tbex_ch01_02",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》例1.3（P5）",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "属于与包含",
        "集合构造",
        "空集"
      ],
      "question": "设 $A, B$ 为集合，问 $A \\in B$ 和 $A \\subseteq B$ 能否同时成立？",
      "answer": "能够同时成立。例如，令 $A=\\{1\\}$，$B=\\{1, \\{1\\}\\}$，则因 $\\{1\\}$ 是 $B$ 的元素故 $A \\in B$，同时 $A$ 的元素 $1 \\in B$ 故 $A \\subseteq B$。又如取 $A=\\varnothing$，$B=\\{\\varnothing\\}$，同样满足 $A \\in B$ 且 $A \\subseteq B$。",
      "note": "高频概念辨析考点，常出现在选择题或判断题中（如考查 $\\varnothing \\in \\{\\varnothing\\}$ 与 $\\varnothing \\subseteq \\{\\varnothing\\}$）。"
    },
    {
      "id": "tbex_ch01_03",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》例1.4（P10-11）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "集合建模",
        "反证法",
        "包含关系"
      ],
      "question": "（跳舞问题）毕业舞会上，小伙子与姑娘跳舞。已知每个小伙子至少与一个姑娘跳过舞，但未能与所有姑娘跳过舞。同样地，每个姑娘也至少与一个小伙子跳过舞，但也未能与所有的小伙子跳过舞。试证明：在所有参加舞会的小伙子与姑娘中，必可找到两个小伙子和两个姑娘，这两个小伙子中的每一个只与这两个姑娘中的一个跳过舞，而这两个姑娘中的每一个也只与这两个小伙子中的一个跳过舞。（原书附图 1.5 为跳舞问题示意图，其中四个顶点 $f, f'$ 表示小伙子，$g, g'$ 表示姑娘，实线边 $(f,g)$ 与 $(f',g')$ 表示跳过舞，虚线边 $(f,g')$ 与 $(f',g)$ 表示未跳过舞。）",
      "answer": "【分析】用集合 $F=\\{f_1, f_2, \\dots, f_m\\}$ 表示所有小伙子的集合，集合 $G=\\{g_1, g_2, \\dots, g_n\\}$ 表示所有姑娘的集合。对 $\\forall f_i \\in F$，用 $G_{f_i}$ 表示与 $f_i$ 跳过舞的所有姑娘的集合（$i=1,2,\\dots,m$）。依题意，有 $G_{f_i} \\ne \\varnothing$ 且 $G_{f_i} \\subset G$。要证存在 $f, f' \\in F$ 及 $g, g' \\in G$，使得 $g \\in G_f$ 但 $g \\notin G_{f'}$，且 $g' \\in G_{f'}$ 但 $g' \\notin G_f$（如原书图 1.5 所示），这等价于证明存在 $G_f$ 与 $G_{f'}$ 使得 $G_f \\nsubseteq G_{f'}$ 且 $G_{f'} \\nsubseteq G_f$。\n\n【证明】采用反证法。假设 $G_{f_1}, G_{f_2}, \\dots, G_{f_m}$ 中不存在 $G_{f_i}, G_{f_j}$ 使得 $G_{f_i} \\nsubseteq G_{f_j}$ 且 $G_{f_j} \\nsubseteq G_{f_i}$（$1 \\le i, j \\le m$），即对 $\\forall i \\forall j\\,(1 \\le i, j \\le m)$ 均有 $G_{f_i} \\subseteq G_{f_j}$ 或 $G_{f_j} \\subseteq G_{f_i}$。于是可将这 $m$ 个集合按包含关系排成链：$$\\varnothing \\ne G_{f_{i_1}} \\subseteq G_{f_{i_2}} \\subseteq \\cdots \\subseteq G_{f_{i_m}} \\subset G$$根据集合并运算的性质，有 $G_{f_{i_m}} = \\bigcup_{j=1}^m G_{f_{i_j}} = G$（因每个姑娘至少与一个小伙子跳过舞，故所有小伙子舞伴集之并必为 $G$），从而 $G \\subseteq G_{f_{i_m}}$，这与 $G_{f_{i_m}} \\subset G$ 相矛盾。\n因此，必存在 $G_{f_i}, G_{f_j}$ 使得 $G_{f_i} \\nsubseteq G_{f_j}$ 且 $G_{f_j} \\nsubseteq G_{f_i}$。由 $G_{f_i} \\nsubseteq G_{f_j}$ 知 $\\exists g \\in G_{f_i}$ 且 $g \\notin G_{f_j}$；由 $G_{f_j} \\nsubseteq G_{f_i}$ 知 $\\exists g' \\in G_{f_j}$ 且 $g' \\notin G_{f_i}$。于是 $f_i, f_j$ 与 $g, g'$ 即为满足条件的两位小伙子和两位姑娘。",
      "note": "关键建模技巧：将“恰各与一人跳舞”的二分图匹配结构转化为两个集合互不包含（$G_f \\nsubseteq G_{f'}$ 且 $G_{f'} \\nsubseteq G_f$）。"
    },
    {
      "id": "tbex_ch01_04",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》例1.5（P13）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "集合相等",
        "并集与交集",
        "代数恒等变形"
      ],
      "question": "设 $A, B, C$ 为集合，如果 $A \\cup B = A \\cup C$ 且 $A \\cap B = A \\cap C$，试证明：$B = C$。",
      "answer": "【证明方法一（概念法/元素法）】\n先证 $B \\subseteq C$。对 $\\forall x \\in B$，分两种情况讨论：\n（1）如果 $x \\in A$，则 $x \\in A \\cap B$。由 $A \\cap B = A \\cap C$，得 $x \\in A \\cap C$，从而 $x \\in C$。\n（2）如果 $x \\notin A$，因为 $x \\in B$，所以 $x \\in A \\cup B$。由 $A \\cup B = A \\cup C$，得 $x \\in A \\cup C$，即 $x \\in A$ 或 $x \\in C$；又 $x \\notin A$，故必有 $x \\in C$。\n综合（1）、（2）可知 $B \\subseteq C$。由 $B$ 与 $C$ 的对称性，同理可证 $C \\subseteq B$。因此 $B = C$。\n\n【证明方法二（等替法/运算律法）】\n利用吸收律、分配律与交换律进行等价变换：$$\\begin{aligned} B &= B \\cap (A \\cup B) = B \\cap (A \\cup C) = (B \\cap A) \\cup (B \\cap C) \\\\ &= (A \\cap B) \\cup (B \\cap C) = (A \\cap C) \\cup (B \\cap C) \\\\ &= (A \\cup B) \\cap C = (A \\cup C) \\cap C = C \\end{aligned}$$",
      "note": "高频真题原型，同时考查“集合消去律不单独成立，但并交同时相等可消去”的典型结论。"
    },
    {
      "id": "tbex_ch01_05",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》例1.14（P22）",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "容斥原理",
        "计数法则",
        "整数整除"
      ],
      "question": "甲、乙、丙三人在同一时刻开始放同一种炮，每人各放 21 个。甲每 5 秒放一个，乙每 6 秒放一个，丙每 7 秒放一个。试问总共能听到多少个炮声？",
      "answer": "【解】令 $A, B, C$ 分别为甲、乙、丙放炮的时刻集合，以起始时刻为 $0$ 秒，则：$$A = \\{0, 5, 10, \\dots, 100\\}, \\quad B = \\{0, 6, 12, \\dots, 120\\}, \\quad C = \\{0, 7, 14, \\dots, 140\\}$$显然 $|A| = |B| = |C| = 21$。同时刻放的炮只听见一个炮声，故需计算 $|A \\cup B \\cup C|$。先求两两及三者交集的基数：$$|A \\cap B| = 1 + \\left\\lfloor \\frac{100}{5 \\times 6} \\right\\rfloor = 1 + 3 = 4$$$$|B \\cap C| = 1 + \\left\\lfloor \\frac{120}{6 \\times 7} \\right\\rfloor = 1 + 2 = 3$$$$|A \\cap C| = 1 + \\left\\lfloor \\frac{100}{5 \\times 7} \\right\\rfloor = 1 + 2 = 3$$$$|A \\cap B \\cap C| = 1 + \\left\\lfloor \\frac{100}{5 \\times 6 \\times 7} \\right\\rfloor = 1$$由容斥原理得：$$\\begin{aligned} |A \\cup B \\cup C| &= |A| + |B| + |C| - |A \\cap B| - |B \\cap C| - |A \\cap C| + |A \\cap B \\cap C| \\\\ &= 21 + 21 + 21 - 4 - 3 - 3 + 1 = 54 \\end{aligned}$$所以，总共能听到 $54$ 个炮声。",
      "note": "易错点：（1）每人放 21 个炮的最后时刻分别为 $20 \\times 5 = 100$、$20 \\times 6 = 120$、$20 \\times 7 = 140$，求交集上限应取两者结束时刻的较小值；（2）不要漏掉 $0$ 秒时刻（需加 $1$）。"
    },
    {
      "id": "tbex_ch01_06",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》例1.15（P23）",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "容斥原理",
        "错排问题",
        "古典概型"
      ],
      "question": "“一个人写了 $n$ 封不同的信并且有相应的 $n$ 个不同的信封，他把这 $n$ 封信全部装错了信封，问全部装错了信封的装法有多少种？”（伯努利-欧拉装错信封问题）试用容斥原理求每封信全部装错了信封的概率。",
      "answer": "【解】将 $n$ 个信封编号为 $1, 2, \\dots, n$ 并视为位置，$n$ 封信也编号为 $1, 2, \\dots, n$。基本事件集合（样本空间）$\\Omega = S_n$ 为 $1, 2, \\dots, n$ 的所有全排列之集，故 $|\\Omega| = n!$。对每个样本 $\\omega \\in \\Omega$ 赋以概率 $P(\\omega) = 1/n!$。\n所求事件为 $A = \\{(i_1, i_2, \\dots, i_n) \\in \\Omega \\mid i_1 \\ne 1, i_2 \\ne 2, \\dots, i_n \\ne n\\}$，其概率为 $|A| / n!$。\n令 $P_i$ 表示 $\\Omega$ 中排列 $\\omega$ 的性质“$i$ 排在第 $i$ 个位置上”（$i=1, 2, \\dots, n$），令 $A_i$ 为具有性质 $P_i$ 的排列之集，则根据题意有 $A = A_1^c \\cap A_2^c \\cap \\cdots \\cap A_n^c$。\n易见 $|A_i| = (n-1)!$，$|A_i \\cap A_j| = (n-2)!$（$i \\ne j$），一般地，对 $1 \\le i_1 < i_2 < \\cdots < i_k \\le n$（$k=1, 2, \\dots, n$），有 $|A_{i_1} \\cap A_{i_2} \\cap \\cdots \\cap A_{i_k}| = (n-k)!$。\n应用容斥原理的形式二，得全部装错信封的装法总数为：$$\\begin{aligned} |A| &= \\left|\\bigcap_{i=1}^n A_i^c\\right| = n! - C_n^1 (n-1)! + C_n^2 (n-2)! - \\cdots + (-1)^k C_n^k (n-k)! + \\cdots + (-1)^n C_n^n 0! \\\\ &= n!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!} + \\cdots + (-1)^k \\frac{1}{k!} + \\cdots + (-1)^n \\frac{1}{n!}\\right) \\\\ &= n!\\left(e^{-1} - \\sum_{i=n+1}^{\\infty} \\frac{(-1)^i}{i!}\\right) \\end{aligned}$$于是，每封信全部装错了信封的概率为：$$\\frac{|A|}{n!} = e^{-1} - \\sum_{i=n+1}^{\\infty} \\frac{(-1)^i}{i!} \\approx 0.3679$$（当 $n > 10$ 时，该概率几乎无变化。）",
      "note": "经典错排公式 $D_n = n!\\sum_{k=0}^n \\frac{(-1)^k}{k!}$，需掌握用容斥原理形式二（补集交）的推导过程。"
    },
    {
      "id": "tbex_ch01_07",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》例1.16（P23-24）",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "容斥原理",
        "集合基数不等式",
        "极值估计"
      ],
      "question": "某校学生参加数学、物理、英语三科竞赛，某班 30 个学生中有 15 人参加了数学竞赛，8 人参加了物理竞赛，6 人参加了英语竞赛，且有 3 人参加了三科竞赛。问：至少有多少人一科竞赛都未参加？",
      "answer": "【解】设全班学生集合为 $S$（$|S|=30$），参加数学、物理、英语竞赛的学生集合分别为 $A, B, C$，则 $|A|=15$，$|B|=8$，$|C|=6$，$|A \\cap B \\cap C|=3$。\n因为 $A \\cap B \\cap C \\subseteq A \\cap B$、$A \\cap B \\cap C \\subseteq A \\cap C$、$A \\cap B \\cap C \\subseteq B \\cap C$，所以：$$|A \\cap B| \\ge |A \\cap B \\cap C| = 3, \\quad |A \\cap C| \\ge |A \\cap B \\cap C| = 3, \\quad |B \\cap C| \\ge |A \\cap B \\cap C| = 3$$于是，由容斥原理得参加竞赛的总人数满足：$$\\begin{aligned} |A \\cup B \\cup C| &= |A| + |B| + |C| - |A \\cap B| - |B \\cap C| - |A \\cap C| + |A \\cap B \\cap C| \\\\ &= 15 + 8 + 6 - |A \\cap B| - |B \\cap C| - |A \\cap C| + 3 \\\\ &= 32 - |A \\cap B| - |B \\cap C| - |A \\cap C| \\le 32 - 9 = 23 \\end{aligned}$$也就是说，全班最多有 $23$ 人参加了竞赛，即至少有 $30 - 23 = 7$ 人一科竞赛都未参加。\n若直接应用容斥原理的形式二，亦可一步得到：$$\\begin{aligned} |A^c \\cap B^c \\cap C^c| &= 30 - |A \\cup B \\cup C| \\\\ &= 30 - 32 + |A \\cap B| + |B \\cap C| + |A \\cap C| \\\\ &= |A \\cap B| + |B \\cap C| + |A \\cap C| - 2 \\ge 9 - 2 = 7 \\end{aligned}$$",
      "note": "注意题目并未给出两两交集人数，需利用 $A \\cap B \\cap C \\subseteq A \\cap B$ 等包含关系给出下界估计。"
    },
    {
      "id": "tbex_ch01_08",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》例1.18（P27）",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "命题逻辑",
        "自然语言符号化",
        "蕴涵联结词"
      ],
      "question": "令 $P_1=$“山无棱”，$P_2=$“江水为竭”，$P_3=$“冬雷震震”，$P_4=$“夏雨雪”，$P_5=$“天地合”，$Q=$“敢与君绝”，将语句“山无棱，江水为竭，冬雷震震，夏雨雪，天地合，乃敢与君绝。”符号化为命题公式。",
      "answer": "【解】语句中“……，乃……”表示只有当前述五个条件同时满足时才敢与君绝，即前五个条件合取是 $Q$ 成立的必要条件，因此可符号化为：$$Q \\to P_1 \\land P_2 \\land P_3 \\land P_4 \\land P_5$$",
      "note": "注意区分充分条件（“如果……则……”）与必要条件（“只有……才……” / “……乃……”）在蕴涵箭头方向上的区别。"
    },
    {
      "id": "tbex_ch01_09",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》例1.19（P27）",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "命题逻辑",
        "自然语言符号化",
        "联结词"
      ],
      "question": "令 $P=$“你陪伴我”，$Q=$“你代我叫车子”，$R=$“我将出去”，将语句“如果你不陪伴我或不代我叫车子，我将不出去”符号化为命题公式。",
      "answer": "【解】该语句可符号化为：$$(\\neg P \\lor \\neg Q) \\to \\neg R$$",
      "note": ""
    },
    {
      "id": "tbex_ch01_10",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》例1.20（P30）",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "谓词逻辑",
        "形式化描述",
        "三段论推理"
      ],
      "question": "用一阶谓词逻辑对苏格拉底三段论（“所有的人都是要死的，苏格拉底是人，所以苏格拉底是要死的”）进行形式化逻辑描述。",
      "answer": "【解】假设一元谓词 $H(x)$ 表示“$x$ 是人”，$M(x)$ 表示“$x$ 是要死的”，个体常量 $s$ 表示“苏格拉底”，则苏格拉底三段论可以形式化地描述为：$$\\{\\forall x\\,(H(x) \\to M(x)),\\; H(s)\\} \\Rightarrow M(s)$$",
      "note": "谓词逻辑中全称量词常与蕴涵 $\\to$ 搭配（不要误用合取 $\\land$）。"
    },
    {
      "id": "tbex_ch01_11",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》1.7习题选解 例1.22（P33）",
      "q_type": "计算题",
      "importance": 1,
      "tags": [
        "形式语言",
        "字母表乘积",
        "非交换性"
      ],
      "question": "根据字母表乘积的定义 $\\Sigma_1 \\Sigma_2 = \\{ab \\mid a \\in \\Sigma_1, b \\in \\Sigma_2\\}$，计算下列字母表的乘积，并判断字母表的乘积是否满足交换律：\n（1）$\\{0, 1\\}\\{0, 1\\}$；\n（2）$\\{0, 1\\}\\{a, b, c, d\\}$；\n（3）$\\{a, b, c, d\\}\\{0, 1\\}$。",
      "answer": "【解】\n（1）$\\{0, 1\\}\\{0, 1\\} = \\{00, 01, 10, 11\\}$。\n（2）$\\{0, 1\\}\\{a, b, c, d\\} = \\{0a, 0b, 0c, 0d, 1a, 1b, 1c, 1d\\}$。\n（3）$\\{a, b, c, d\\}\\{0, 1\\} = \\{a0, a1, b0, b1, c0, c1, d0, d1\\}$。\n由（2）与（3）的结果不同可知，字母表的乘积不满足交换律。",
      "note": ""
    },
    {
      "id": "tbex_ch01_12",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》1.7习题选解 例1.23（P33）",
      "q_type": "计算题",
      "importance": 1,
      "tags": [
        "形式语言",
        "正闭包",
        "克林闭包"
      ],
      "question": "写出下列字母表的正闭包或克林闭包：\n（1）$\\{0, 1\\}^+$；\n（2）$\\{0, 1\\}^*$；\n（3）$\\{a, b, c, \\dots, x, y, z\\}^+$。",
      "answer": "【解】由正闭包 $\\Sigma^+ = \\Sigma \\cup \\Sigma^2 \\cup \\Sigma^3 \\cup \\cdots$ 与克林闭包 $\\Sigma^* = \\Sigma^0 \\cup \\Sigma^+$（其中 $\\Sigma^0 = \\{\\varepsilon\\}$，$\\varepsilon$ 为空字符串）的定义，得：\n（1）$\\{0, 1\\}^+ = \\{0, 1, 00, 01, 10, 11, 000, 001, 010, 011, 100, \\dots\\}$。\n（2）$\\{0, 1\\}^* = \\{\\varepsilon, 0, 1, 00, 01, 10, 11, 000, 001, 010, 011, 100, \\dots\\}$。\n（3）$\\{a, b, c, \\dots, x, y, z\\}^+ = \\{a, b, c, d, \\dots, aa, ab, ac, ad, \\dots, ba, bb, bc, bd, \\dots, aaa, aab, aac, aad, \\dots, aba, abb, abc, \\dots\\}$。",
      "note": "注意 $\\Sigma^*$ 包含空串 $\\varepsilon$，而 $\\Sigma^+$ 不包含 $\\varepsilon$。"
    },
    {
      "id": "tbex_ch01_13",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》1.7习题选解 例1.26（P34）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "对称差",
        "结合律",
        "等替法"
      ],
      "question": "证明：$A \\triangle (B \\triangle C) = (A \\triangle B) \\triangle C$。",
      "answer": "【证明】采用等替法，利用对称差定义与集合运算律进行等价变换：$$\\begin{aligned} (A \\triangle B) \\triangle C &= ((A \\setminus B) \\cup (B \\setminus A)) \\triangle C = ((A \\cap B^c) \\cup (B \\cap A^c)) \\triangle C \\\\ &= (((A \\cap B^c) \\cup (B \\cap A^c)) \\cap C^c) \\cup (C \\cap ((A \\cap B^c) \\cup (B \\cap A^c))^c) \\\\ &= (A \\cap B^c \\cap C^c) \\cup (A^c \\cap B \\cap C^c) \\cup (C \\cap (A^c \\cup B) \\cap (B^c \\cup A)) \\\\ &= (A \\cap B^c \\cap C^c) \\cup (A^c \\cap B \\cap C^c) \\cup (A^c \\cap B^c \\cap C) \\cup (A \\cap B \\cap C) \\end{aligned}$$根据对称性，同理可得$$A \\triangle (B \\triangle C) = (A \\cap B^c \\cap C^c) \\cup (A^c \\cap B \\cap C^c) \\cup (A^c \\cap B^c \\cap C) \\cup (A \\cap B \\cap C)$$因此 $A \\triangle (B \\triangle C) = (A \\triangle B) \\triangle C$。",
      "note": "对称差结合律是第10章代数系统中 $(\\mathcal{P}(S), \\triangle)$ 构成阿贝尔群的关键证明之一。"
    },
    {
      "id": "tbex_ch01_14",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》1.7习题选解 例1.27（P34）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "对称差",
        "充要条件",
        "等替法"
      ],
      "question": "证明：$B = A \\triangle B \\iff A = \\varnothing$。",
      "answer": "【证明】\n充分性（$\\Leftarrow$）：将 $A = \\varnothing$ 代入即可验证当 $A = \\varnothing$ 时，$A \\triangle B = \\varnothing \\triangle B = B$ 成立。\n必要性（$\\Rightarrow$）：若 $B = A \\triangle B$，两边同时与 $B$ 作对称差，并利用对称差结合律、$B \\triangle B = \\varnothing$ 及 $A \\triangle \\varnothing = A$，得：$$\\varnothing = B \\triangle B = (A \\triangle B) \\triangle B = A \\triangle (B \\triangle B) = A \\triangle \\varnothing = A$$亦即 $A = \\varnothing$。",
      "note": "非常巧妙的代数消元技巧：利用对称差对任意集合均满足自反消去（$B \\triangle B = \\varnothing$）直接求解。"
    },
    {
      "id": "tbex_ch01_15",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》1.7习题选解 例1.28（P34）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "集合差运算",
        "充要条件",
        "反证法"
      ],
      "question": "证明：$(A \\setminus B) \\cup B = (A \\cup B) \\setminus B \\iff B = \\varnothing$。",
      "answer": "【证明】\n必要性（$\\Rightarrow$）：采用反证法。假设结论不成立，即 $B \\ne \\varnothing$，则 $\\exists x \\in B$，从而 $x \\in (A \\setminus B) \\cup B = (A \\cup B) \\setminus B$，因此 $x \\notin B$，矛盾。所以 $B = \\varnothing$。（注：原书此处印刷笔误为“所以 $B \\ne \\varnothing$”，按反证逻辑应为 $B = \\varnothing$。）\n充分性（$\\Leftarrow$）：将 $B = \\varnothing$ 代入可得 $(A \\setminus B) \\cup B = A = (A \\cup B) \\setminus B$，即 $B = \\varnothing$ 时等式成立。",
      "note": "原书 P34 必要性末尾存在印刷笔误（将“所以 $B=\\varnothing$”误印为“所以 $B \\ne \\varnothing$”），答题时应注意写作 $B=\\varnothing$。"
    },
    {
      "id": "tbex_ch01_16",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》1.7习题选解 例1.29（P34-35）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "笛卡儿乘积",
        "充要条件",
        "反证法"
      ],
      "question": "证明：$A \\times B = B \\times A$ 当且仅当下列条件之一成立：① $A = \\varnothing$；② $B = \\varnothing$；③ $A = B$。",
      "answer": "【证明方法一（反证法）】\n必要性（$\\Rightarrow$）：假设结论不成立，即 $A \\ne \\varnothing$，$B \\ne \\varnothing$ 且 $A \\ne B$，则 $A \\times B = B \\times A \\ne \\varnothing$。于是 $\\forall x \\in A, y \\in B$ 均有 $(x, y) \\in A \\times B = B \\times A$，从而可得 $x \\in B, y \\in A$，所以 $A \\subseteq B$ 且 $B \\subseteq A$，即 $A = B$，矛盾。因此 ① $A = \\varnothing$、② $B = \\varnothing$、③ $A = B$ 中至少有一个成立。\n充分性（$\\Leftarrow$）：将每个条件代入验证即可得证（当 $A = \\varnothing$ 或 $B = \\varnothing$ 时，$A \\times B = \\varnothing = B \\times A$；当 $A = B$ 时，显然 $A \\times B = B \\times A$）。\n\n【证明方法二（直接分类证明）】\n必要性（$\\Rightarrow$）：如果 $A \\times B = \\varnothing$，则 ① $A = \\varnothing$ 或 ② $B = \\varnothing$ 成立；如果 $A \\times B \\ne \\varnothing$，往证 $A = B$。由 $\\forall (x, y) \\in A \\times B = B \\times A$，均有“若 $x \\in A$ 且 $y \\in B$，则 $x \\in B$ 且 $y \\in A$”，所以 $A \\subseteq B$ 且 $B \\subseteq A$，从而 $A = B$。\n充分性（$\\Leftarrow$）：将每个条件代入验证即可得证。",
      "note": "易错点：切忌遗漏 $A = \\varnothing$ 或 $B = \\varnothing$ 的空集情形（若直接取 $x \\in A, y \\in B$ 必须先保证非空）。"
    },
    {
      "id": "tbex_ch01_17",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》1.7习题选解 例1.30（P35-36）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "集合序列",
        "对称差",
        "概念法"
      ],
      "question": "设 $M_1, M_2, \\dots$ 和 $N_1, N_2, \\dots$ 是集合 $S$ 的子集序列，$i, j = 1, 2, \\dots$，$i \\ne j$ 时 $N_i \\cap N_j = \\varnothing$。令 $Q_1 = M_1$，$Q_n = M_n \\cap \\left(\\bigcup_{k=1}^{n-1} M_k\\right)^c$（$n = 2, 3, \\dots$）。证明：$N_n \\triangle Q_n \\subseteq \\bigcup_{i=1}^n (N_i \\triangle M_i)$。",
      "answer": "【证明方法一（概念法）】\n假设 $x \\in N_n \\triangle Q_n = (N_n \\setminus Q_n) \\cup (Q_n \\setminus N_n)$，则 $x \\in N_n$ 且 $x \\notin Q_n$，或 $x \\in Q_n$ 且 $x \\notin N_n$。\n（1）如果 $x \\in N_n$ 且 $x \\notin Q_n = M_n \\cap \\left(\\bigcup_{k=1}^{n-1} M_k\\right)^c$，则 $x \\notin M_n$ 或 $x \\notin \\left(\\bigcup_{k=1}^{n-1} M_k\\right)^c = \\bigcap_{k=1}^{n-1} M_k^c$，即 $x \\notin M_n$ 或 $\\exists i\\,(1 \\le i \\le n-1)$ 使得 $x \\notin M_i^c$。\n- 若 $x \\notin M_n$（且 $x \\in N_n$），则 $x \\in N_n \\triangle M_n \\subseteq \\bigcup_{i=1}^n (N_i \\triangle M_i)$。\n- 若 $\\exists i\\,(1 \\le i \\le n-1)$ 使得 $x \\in M_i$，因为 $1 \\le i \\le n-1$，所以 $N_i \\cap N_n = \\varnothing$，从而由 $x \\in N_n$ 知 $x \\notin N_i$，故 $x \\in M_i \\setminus N_i \\subseteq N_i \\triangle M_i \\subseteq \\bigcup_{i=1}^n (N_i \\triangle M_i)$。\n（原书附图 1.11 给出了上述证明逻辑的判定树：从根部 $x \\in N_n \\triangle Q_n$ 展开 $x \\in N_n \\setminus Q_n$ 与 $x \\in Q_n \\setminus N_n$ 两条主分支，各子分支逐步归约至 $x \\in N_n \\triangle M_n$ 或 $x \\in N_i \\triangle M_i$，最终均推出 $N_n \\triangle Q_n \\subseteq \\bigcup_{i=1}^n (N_i \\triangle M_i)$。）\n（2）其次，如果 $x \\in Q_n$ 且 $x \\notin N_n$，因 $Q_n \\subseteq M_n$ 故 $x \\in M_n$ 且 $x \\notin N_n$，从而 $x \\in M_n \\setminus N_n \\subseteq N_n \\triangle M_n \\subseteq \\bigcup_{i=1}^n (N_i \\triangle M_i)$。\n综上，$N_n \\triangle Q_n \\subseteq \\bigcup_{i=1}^n (N_i \\triangle M_i)$。\n\n【证明方法二（逆否法）】\n由 $x \\notin \\bigcup_{i=1}^n (N_i \\triangle M_i)$ 推出 $x \\notin N_n \\triangle Q_n$。\n假设 $x \\notin \\bigcup_{i=1}^n (N_i \\triangle M_i)$，则 $x \\notin N_i \\triangle M_i$（$i=1,2,\\dots,n$），于是 $x \\notin N_i \\cup M_i$ 或 $x \\in N_i \\cap M_i$（$i=1,2,\\dots,n$）。特别地，$x \\notin N_n \\cup M_n$ 或 $x \\in N_n \\cap M_n$。\n（1）如果 $x \\notin N_n \\cup M_n$，则 $x \\notin N_n$ 且 $x \\notin M_n$，从而 $x \\notin N_n$ 且 $x \\notin Q_n$，故 $x \\notin N_n \\triangle Q_n$。\n（2）如果 $x \\in N_n \\cap M_n$，则 $x \\in N_n$ 且 $x \\in M_n$。因为 $Q_n = M_n \\cap (M_1^c \\cap M_2^c \\cap \\cdots \\cap M_{n-1}^c)$，且当 $i \\ne n$ 时 $N_n \\cap N_i = \\varnothing$（$i=1,2,\\dots,n-1$），所以 $x \\notin N_i$，$x \\notin N_i \\cap M_i$。结合 $x \\notin N_i \\cup M_i$ 或 $x \\in N_i \\cap M_i$，故 $x \\notin M_i$（$i=1,2,\\dots,n-1$）。于是 $x \\in Q_n$，从而 $x \\in N_n \\cap Q_n$，因此 $x \\notin N_n \\triangle Q_n$。\n综上，原包含关系成立。",
      "note": "原书图 1.11 展示的逻辑判定树是“概念法”分情况讨论的规范思路，但不建议在考试中直接用树图代替书面推导。"
    },
    {
      "id": "tbex_ch01_18",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》1.7习题选解 例1.31（P35-37）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "集合序列",
        "上极限与下极限",
        "形式化翻译"
      ],
      "question": "设 $A_1, A_2, A_3, \\dots$ 是集合的无穷序列。$\\overline{A}$ 由这样的元素 $x$ 构成：$x$ 属于集合序列 $A_1, A_2, A_3, \\dots$ 的无穷多项，则 $\\overline{A}$ 称为 $A_1, A_2, A_3, \\dots$ 的上极限，记为 $\\overline{\\lim}_{n \\to \\infty} A_n$。$\\underline{A}$ 由这样的元素 $x$ 构成：集合序列 $A_1, A_2, A_3, \\dots$ 中只有有限项不包含 $x$，则 $\\underline{A}$ 称为 $A_1, A_2, A_3, \\dots$ 的下极限，记为 $\\underline{\\lim}_{n \\to \\infty} A_n$。试证明：\n（1）$\\overline{\\lim}_{n \\to \\infty} A_n = \\bigcap_{n=1}^{\\infty} \\left(\\bigcup_{k=n}^{\\infty} A_k\\right)$；\n（2）$\\underline{\\lim}_{n \\to \\infty} A_n = \\bigcup_{n=1}^{\\infty} \\left(\\bigcap_{k=n}^{\\infty} A_k\\right)$。",
      "answer": "【分析】证明的关键是将自然语言描述形式化：\n“$x$ 属于集合序列 $A_1, A_2, A_3, \\dots$ 的无穷多项”可形式化为$$\\overline{A} = \\{x \\mid \\exists i_1 < i_2 < i_3 < \\cdots \\text{ 使得 } x \\in A_{i_k},\\; k=1,2,3,\\dots\\}$$“集合序列 $A_1, A_2, A_3, \\dots$ 中只有有限项不包含 $x$”可形式化为$$\\underline{A} = \\{x \\mid \\exists i \\in \\mathbb{N} \\text{ 使得对于 } \\forall l > i,\\; x \\in A_l\\}$$\n【证明】\n（1）令 $A = \\overline{\\lim}_{n \\to \\infty} A_n$，$B = \\bigcap_{n=1}^{\\infty} \\left(\\bigcup_{k=n}^{\\infty} A_k\\right)$。\n先证 $A \\subseteq B$。假设 $x \\in A$，则 $\\exists i_1 < i_2 < i_3 < \\cdots$ 使得 $x \\in A_{i_k}$（$k=1,2,3,\\dots$）。于是对 $\\forall n \\in \\mathbb{N}$，$\\exists i_l \\in \\mathbb{N}$ 满足 $i_l > n$ 且 $x \\in A_{i_l} \\subseteq \\bigcup_{k=n}^{\\infty} A_k$，从而 $x \\in \\bigcap_{n=1}^{\\infty} \\bigcup_{k=n}^{\\infty} A_k = B$，所以 $A \\subseteq B$。\n再证 $B \\subseteq A$。假设 $x \\in B$，则对 $\\forall n \\in \\mathbb{N}$ 有 $x \\in \\bigcup_{k=n}^{\\infty} A_k$。取 $n=1$，有 $x \\in \\bigcup_{k=1}^{\\infty} A_k$，于是 $\\exists i_1 \\in \\mathbb{N}$ 使得 $x \\in A_{i_1}$；取 $n = i_1 + 1$，有 $x \\in \\bigcup_{k=i_1+1}^{\\infty} A_k$，所以 $\\exists i_2 \\in \\mathbb{N}$ 且 $i_2 > i_1$ 使得 $x \\in A_{i_2}$；取 $n = i_2 + 1$，依此类推，可构造递增无穷下标列 $i_1 < i_2 < i_3 < \\cdots$ 使得 $x \\in A_{i_k}$（$k=1,2,3,\\dots$），即 $x \\in A$，所以 $B \\subseteq A$。\n综上，$A = B$，即 $\\overline{\\lim}_{n \\to \\infty} A_n = \\bigcap_{n=1}^{\\infty} \\left(\\bigcup_{k=n}^{\\infty} A_k\\right)$。\n\n（2）令 $A = \\underline{\\lim}_{n \\to \\infty} A_n$，$B = \\bigcup_{n=1}^{\\infty} \\left(\\bigcap_{k=n}^{\\infty} A_k\\right)$。\n先证 $A \\subseteq B$。假设 $x \\in A$，则 $\\exists i \\in \\mathbb{N}$ 使得对于 $\\forall l > i$，$x \\in A_l$，亦即 $x \\in \\bigcap_{k=i+1}^{\\infty} A_k$，从而 $x \\in \\bigcup_{n=1}^{\\infty} \\left(\\bigcap_{k=n}^{\\infty} A_k\\right) = B$，所以 $A \\subseteq B$。\n再证 $B \\subseteq A$。假设 $x \\in B$，则 $\\exists i \\in \\mathbb{N}$ 使得 $x \\in \\bigcap_{k=i}^{\\infty} A_k$，亦即 $\\exists i \\in \\mathbb{N}$ 使得对 $\\forall l > i$ 有 $x \\in A_l$，即 $x \\in A$，所以 $B \\subseteq A$。\n综上，$A = B$，即 $\\underline{\\lim}_{n \\to \\infty} A_n = \\bigcup_{n=1}^{\\infty} \\left(\\bigcap_{k=n}^{\\infty} A_k\\right)$。",
      "note": "第1章最核心的无穷集合序列证明题，本质是把“属于无穷多项”与“至多有限项不属于”转化为带 $\\forall\\exists$ 或 $\\exists\\forall$ 的量词表达式。"
    },
    {
      "id": "tbex_ch01_19",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》1.7习题选解 例1.32（P37）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "集合建模",
        "极端原理",
        "反证法"
      ],
      "question": "若有一些人组成的一个团体。试证可以把这些人分为两组，使每个人在其所在的组中的朋友数至多是他在团体中的朋友数的一半。",
      "answer": "【分析】令集合 $S$ 表示这些人组成的团体。若 $A \\subseteq S$，则 $\\{A, A^c\\}$ 就是把 $S$ 分为两组的一种唯一表示方法。用谓词 $P(a, b)$ 表示 $a$ 与 $b$ 是朋友。\n要使每个人的组内朋友数至多是其在团体中全部朋友数的一半，等价于每个人的组内朋友数不超过其组外朋友数。因此所求分组应使组间朋友数尽可能多。由于 $S$ 是有穷集合，在所有分组方法中必存在一种分组使得组间朋友数达到最大。形式化地，令$$S_{\\{A, A^c\\}} = \\{(a, b) \\mid (a, b) \\in A \\times A^c,\\; P(a, b)\\}$$则必存在分组 $\\{B, B^c\\}$ 使得 $|S_{\\{B, B^c\\}}|$ 最大，$\\{B, B^c\\}$ 即为所求分组。\n\n【证明】采用反证法。\n根据题意，需证对 $\\forall a \\in S$（不妨设 $a \\in B$；若 $a \\in B^c$ 同理），$a$ 在 $B$ 中的朋友数小于或等于 $a$ 在 $B^c$ 中的朋友数。假若不然，则 $\\exists b \\in S, b \\in B$，使得 $b$ 在 $B$ 中的朋友数 $d$ 大于 $b$ 在 $B^c$ 中的朋友数 $d'$，则把 $b$ 从 $B$ 调到 $B^c$ 中得到一种新的分组 $\\{B \\setminus \\{b\\}, B^c \\cup \\{b\\}\\}$，记为 $\\{B', B'^c\\}$，于是有：$$|S_{\\{B', B'^c\\}}| = |S_{\\{B, B^c\\}}| + (d - d') > |S_{\\{B, B^c\\}}|$$这与 $|S_{\\{B, B^c\\}}|$ 为最大相矛盾。因此原命题成立。",
      "note": "极端原理与反证法结合的经典建模题（在图论中对应“最大割”性质：任意图均存在二分，使得每个顶点至少有一半的邻边跨过割集）。"
    },
    {
      "id": "tb_ch01_01",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第1章习题第1题",
      "q_type": "构造题",
      "importance": 1,
      "tags": [
        "集合表示法",
        "枚举法",
        "概括法"
      ],
      "question": "分别用枚举法和概括法各给出现实中的一个集合。",
      "answer": "枚举法见一组交通信号灯颜色 $\\{\\text{红}, \\text{黄}, \\text{绿}\\}$。概括法见 $\\{x \\mid x \\text{ 是本校图书馆当前登记在册的图书}\\}$。",
      "note": ""
    },
    {
      "id": "tb_ch01_02",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第1章习题第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "对称差",
        "结合律",
        "集合运算"
      ],
      "question": "证明对称差的结合律 $A \\triangle (B \\triangle C) = (A \\triangle B) \\triangle C$。",
      "answer": "对称差保留恰好属于两个操作数中一个的元素。两边都保留在 $A, B, C$ 中出现奇数次的元素，故相等。",
      "note": ""
    },
    {
      "id": "tb_ch01_03",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第1章习题第3题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "对称差",
        "集合等式",
        "空集"
      ],
      "question": "证明 $B = A \\triangle B \\iff A = \\varnothing$。",
      "answer": "若等式成立，两边各与 $B$ 取对称差。用结合律和 $B \\triangle B = \\varnothing$，得到 $A = \\varnothing$。反过来，$\\varnothing \\triangle B = B$。",
      "note": ""
    },
    {
      "id": "tb_ch01_04",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第1章习题第4题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "集合差",
        "集合并",
        "集合等式"
      ],
      "question": "证明 $(A \\setminus B) \\cup B = (A \\cup B) \\setminus B \\iff B = \\varnothing$。",
      "answer": "左边含有 $B$ 的全部元素，右边不含 $B$ 的任何元素，所以等式要求 $B = \\varnothing$。此时两边都等于 $A$。",
      "note": ""
    },
    {
      "id": "tb_ch01_05",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第1章习题第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "德摩根律",
        "集合差",
        "集合运算"
      ],
      "question": "证明 $A \\setminus (B \\cap C) = (A \\setminus B) \\cup (A \\setminus C)$。",
      "answer": "元素属于左边，等价于它在 $A$ 中且至少有一个条件 $x \\in B,\\ x \\in C$ 不成立。这正是它属于右边的条件。",
      "note": ""
    },
    {
      "id": "tb_ch01_06",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第1章习题第6题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "笛卡尔积",
        "空集",
        "集合等式"
      ],
      "question": "证明 $A \\times B = B \\times A$ 当且仅当 $A = \\varnothing$、$B = \\varnothing$ 或 $A = B$。",
      "answer": "这三种情况都使等式成立。反过来，若两集合均非空，比较两边有序对第一坐标的所有可能取值，左边得到 $A$，右边得到 $B$，所以 $A = B$。",
      "note": ""
    },
    {
      "id": "tb_ch01_07",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第1章习题第7题",
      "q_type": "构造题",
      "importance": 1,
      "tags": [
        "笛卡尔积",
        "集合建模",
        "二元关系"
      ],
      "question": "设 $A$ 是某高校师生的集合。为 $B \\subseteq A \\times A$ 给出一种有现实意义的解释。",
      "answer": "可定义 $B = \\{(x, y) \\mid x \\text{ 是本校教师，且正在指导学生 } y \\text{ 的毕业设计}\\}$。有序对的两个位置分别表示指导者和被指导者。",
      "note": ""
    },
    {
      "id": "tb_ch01_08",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第1章习题第8题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "对称差",
        "两两不交",
        "集合序列"
      ],
      "question": "设 $M_i, N_i \\subseteq S$，且 $N_i$ 两两不交。令 $Q_1 = M_1$，$Q_n = M_n \\setminus \\bigcup_{k < n} M_k$（$n \\ge 2$）。证明 $N_n \\triangle Q_n \\subseteq \\bigcup_{i=1}^n (N_i \\triangle M_i)$。",
      "answer": "若 $x$ 不在右边，则对每个 $i \\le n$，$x$ 在 $M_i$ 与 $N_i$ 中的归属完全相同。因 $N_i$ 两两不交，$x \\in N_n$ 当且仅当 $x \\in M_n$ 且不属于任何较早的 $M_i$，即当且仅当 $x \\in Q_n$。故 $x$ 也不在左边。",
      "note": ""
    },
    {
      "id": "tb_ch01_09",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第1章习题第9题",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "组合构造",
        "局部改进算法",
        "极值原理"
      ],
      "question": "将一个有限团体分成两组，使每人的组内朋友数至多为其全部朋友数的一半。设计一个找分组的算法，并对照例 1.32 体会两种证明思路。",
      "answer": "任意分组。只要有人组内朋友多于组外朋友，就把该人移到另一组。每移一次，跨组的友谊对数严格增加，且最多为总友谊对数，所以必停。停止时人人都满足要求。极值思路是直接考虑跨组友谊对数最多的分组，算法则给出从任意分组出发的改进步骤。",
      "note": "可与第2章第3题对照。"
    },
    {
      "id": "tb_ch01_10",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第1章习题第10题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "集合序列极限",
        "上极限",
        "下极限",
        "德摩根律"
      ],
      "question": "设 $A_1, A_2, \\dots$ 为集合序列。上极限 $U$ 由属于无穷多项的元素组成，下极限 $L$ 由至多被有限项遗漏的元素组成。证明：（1）$U = \\bigcap_{n \\ge 1} \\bigcup_{k \\ge n} A_k$；（2）$L = \\bigcup_{n \\ge 1} \\bigcap_{k \\ge n} A_k$；（3）$L \\subseteq U$；（4）$L^c = \\limsup A_n^c$，$U^c = \\liminf A_n^c$；（5）若 $A_1 \\subseteq A_2 \\subseteq \\cdots$，则 $L = U$。",
      "answer": "（1）无穷多次出现，等价于每个尾段至少出现一次。（2）只遗漏有限次，等价于从某一项起一直出现。（3）从某一项起一直出现，自然出现无穷多次。（4）对（1）（2）取补，用德摩根律分别交换尾段的交与并。（5）递增时元素一旦出现便不会消失，所以两极限都等于 $\\bigcup_n A_n$。",
      "note": ""
    },
    {
      "id": "tb_ch01_11",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第1章习题第11题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "笛卡尔积",
        "子集关系",
        "反例"
      ],
      "question": "证明 $A \\subseteq C, B \\subseteq D \\Rightarrow A \\times B \\subseteq C \\times D$，并给出逆命题的反例。",
      "answer": "取 $(a, b) \\in A \\times B$，则 $a \\in C$ 且 $b \\in D$。反例取 $A = \\{1\\}$，$B = C = D = \\varnothing$。两个积均为空，但 $A \\not\\subseteq C$。",
      "note": ""
    },
    {
      "id": "tb_ch01_12",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第1章习题第12题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "笛卡尔积",
        "集合运算",
        "严格包含"
      ],
      "question": "证明 $(A \\times C) \\cup (B \\times D) \\subseteq (A \\cup B) \\times (C \\cup D)$，并举例说明可以严格包含。",
      "answer": "左边任一对的第一坐标在 $A \\cup B$，第二坐标在 $C \\cup D$。取 $A = C = \\{1\\}$，$B = D = \\{2\\}$，右边还含有左边没有的 $(1, 2)$。",
      "note": ""
    },
    {
      "id": "tb_ch01_13",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第1章习题第13题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "德摩根律",
        "补集",
        "集合恒等式"
      ],
      "question": "用 $(A \\cup B)^c = A^c \\cap B^c$ 推出 $(A \\cap B)^c = A^c \\cup B^c$。",
      "answer": "已知公式用于 $A^c, B^c$，有 $(A^c \\cup B^c)^c = A \\cap B$。对两边再取补即得。",
      "note": ""
    },
    {
      "id": "tb_ch01_14",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第1章习题第14题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "幂集",
        "子集关系",
        "等价命题"
      ],
      "question": "证明 $A \\subseteq B \\iff 2^A \\subseteq 2^B$，其中 $2^X$ 表示幂集。",
      "answer": "若 $A \\subseteq B$，$A$ 的每个子集自然也是 $B$ 的子集。若 $2^A \\subseteq 2^B$，由 $A \\in 2^A$ 得 $A \\in 2^B$，故 $A \\subseteq B$。",
      "note": ""
    },
    {
      "id": "tb_ch01_15",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第1章习题第15题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "幂集",
        "集合交",
        "集合等式"
      ],
      "question": "证明 $2^{A \\cap B} = 2^A \\cap 2^B$。",
      "answer": "$X \\subseteq A \\cap B$ 恰好等价于 $X \\subseteq A$ 且 $X \\subseteq B$。两边幂集因此含有完全相同的元素。",
      "note": ""
    },
    {
      "id": "tb_ch01_16",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第1章习题第16题",
      "q_type": "简答题",
      "importance": 1,
      "tags": [
        "数学建模",
        "图论抽象",
        "工程应用"
      ],
      "question": "任选一个复杂工程问题，分别用自然语言和数学语言描述。说明背景和工程价值，把问题抽象成若干定义清楚的数学问题，再写出困难与初步处理思路。书中示例涉及道路通行时间估计、公交线路规划、兴趣点推荐和社区发现。",
      "answer": "以道路通行时间估计为例。背景与价值：根据车辆轨迹估计各路段在不同时间的耗时，帮助导航避开拥堵。模型：用有向图 $(V, E)$ 表示路网，顶点是路口，弧是允许通行的路段。对路段 $e$ 和时段 $t$，从映射到 $e$ 的轨迹提取通行时间样本，取其中位数为 $\\hat{w}(e, t)$。固定时段内，给定起点 $s$、终点 $z$，找使 $\\sum_{e \\in P} \\hat{w}(e, t)$ 最小的 $s$ 到 $z$ 的路径 $P$。难点与思路：定位误差可用候选道路和轨迹连续性校正，样本稀疏可借用相邻时段或同类路段的数据，再用留出的轨迹评估误差。",
      "note": ""
    },
    {
      "id": "ppt_ch01_01",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "ppt_example",
      "source_detail": "26秋第1章PPT第13页例题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "幂集",
        "子集",
        "集合包含",
        "充要条件"
      ],
      "question": "设 $A, B$ 为集合，证明：$A \\subseteq B \\Leftrightarrow 2^A \\subseteq 2^B$。",
      "answer": "【参考解答】\n（$\\Rightarrow$ 充分性）假设 $A \\subseteq B$。任取 $X \\in 2^A$，由幂集定义知 $X \\subseteq A$。由子集关系的传递性及 $A \\subseteq B$，得 $X \\subseteq B$，故 $X \\in 2^B$。因此 $2^A \\subseteq 2^B$。\n\n（$\\Leftarrow$ 必要性）假设 $2^A \\subseteq 2^B$。因为 $A \\subseteq A$，由幂集定义知 $A \\in 2^A$。又因 $2^A \\subseteq 2^B$，故 $A \\in 2^B$，再由幂集定义即得 $A \\subseteq B$。\n\n综上，$A \\subseteq B \\Leftrightarrow 2^A \\subseteq 2^B$。",
      "note": "易错点：注意区分元素属于关系 $\\in$ 与子集包含关系 $\\subseteq$，反向证明直接取 $A \\in 2^A$ 最为简捷。"
    },
    {
      "id": "ppt_ch01_02",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "ppt_example",
      "source_detail": "26秋第1章PPT例1.4（习题选解P37例1.32）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "集合建模",
        "极端原理",
        "反证法"
      ],
      "question": "毕业舞会上，小伙子与姑娘跳舞。已知每个小伙子至少与一个姑娘跳过舞，但未能与所有姑娘跳过舞。同样地，每个姑娘也至少与一个小伙子跳过舞，但也未能与所有的小伙子跳过舞。证明：在所有参加舞会的小伙子与姑娘中，必可找到两个小伙子和两个姑娘，这两个小伙子中的每一个只与这两个姑娘中的一个跳过舞，而这两个姑娘中的每一个也只与这两个小伙子中的一个跳过舞。（注：1.7习题选解第5题P37例1.32亦为此题，见原PPT第87页人物连线示意图。）",
      "answer": "【参考解答】\n设参加舞会的小伙子集合为 $M$，姑娘集合为 $W$（均为非空有穷集）。对每个小伙子 $b \\in M$，记 $D(b) \\subseteq W$ 为曾与 $b$ 跳过舞的所有姑娘构成的集合。\n\n由题意，对任意 $b \\in M$，有 $1 \\le |D(b)| < |W|$。因 $M$ 为有穷集，故可在 $M$ 中选取一个与最多姑娘跳过舞的小伙子 $b_1$，即对所有 $b \\in M$ 均有 $|D(b)| \\le |D(b_1)|$。\n\n1. 因为 $b_1$ 未能与所有姑娘跳过舞，所以 $W \\setminus D(b_1) \\neq \\varnothing$，从而存在姑娘 $g_2 \\in W$ 使得 $g_2 \\notin D(b_1)$（即 $b_1$ 未与 $g_2$ 跳过舞）。\n2. 因为每个姑娘至少与一个小伙子跳过舞，所以存在小伙子 $b_2 \\in M$ 与 $g_2$ 跳过舞，即 $g_2 \\in D(b_2)$（显然 $b_2 \\neq b_1$）。\n3. 我们断言 $D(b_1) \\not\\subseteq D(b_2)$。否则，若 $D(b_1) \\subseteq D(b_2)$，由于 $g_2 \\in D(b_2)$ 且 $g_2 \\notin D(b_1)$，必有 $D(b_1) \\cup \\{g_2\\} \\subseteq D(b_2)$，从而 $|D(b_2)| \\ge |D(b_1)| + 1 > |D(b_1)|$，与 $b_1$ 的选取矛盾。\n4. 由 $D(b_1) \\not\\subseteq D(b_2)$ 可知存在姑娘 $g_1 \\in D(b_1) \\setminus D(b_2)$（显然 $g_1 \\neq g_2$）。\n\n考察 $b_1, b_2$ 与 $g_1, g_2$：$b_1$ 与 $g_1$ 跳过舞而未与 $g_2$ 跳过舞，$b_2$ 与 $g_2$ 跳过舞而未与 $g_1$ 跳过舞。因此，这两个小伙子中的每一个只与这两个姑娘中的一个跳过舞，而这两个姑娘中的每一个也只与这两个小伙子中的一个跳过舞。",
      "note": "典型集合数学建模题，关键在于用集合 $D(b)$ 刻画舞伴关系并选取 $|D(b_1)|$ 最大的小伙子。"
    },
    {
      "id": "ppt_ch01_03",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "ppt_example",
      "source_detail": "26秋第1章PPT例1.5",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "集合相等",
        "分配律",
        "吸收律",
        "并交运算"
      ],
      "question": "设 $A, B, C$ 是集合，且 $A \\cup B = A \\cup C$，$A \\cap B = A \\cap C$，试证：$B = C$。",
      "answer": "【参考解答】\n（方法一：利用集合运算律）\n$$\\begin{aligned}\nB &= B \\cap (A \\cup B) && (\\text{吸收律}) \\\\\n&= B \\cap (A \\cup C) && (\\text{已知 } A \\cup B = A \\cup C) \\\\\n&= (B \\cap A) \\cup (B \\cap C) && (\\text{分配律}) \\\\\n&= (A \\cap B) \\cup (B \\cap C) && (\\text{交换律}) \\\\\n&= (A \\cap C) \\cup (B \\cap C) && (\\text{已知 } A \\cap B = A \\cap C) \\\\\n&= (A \\cup B) \\cap C && (\\text{分配律}) \\\\\n&= (A \\cup C) \\cap C && (\\text{已知 } A \\cup B = A \\cup C) \\\\\n&= C. && (\\text{吸收律})\n\\end{aligned}$$\n\n（方法二：元素法）\n任取 $x \\in B$。若 $x \\in A$，则 $x \\in A \\cap B = A \\cap C$，故 $x \\in C$；若 $x \\notin A$，因 $x \\in B \\subseteq A \\cup B = A \\cup C$ 且 $x \\notin A$，故必有 $x \\in C$。因此 $B \\subseteq C$。由 $B$ 与 $C$ 的对称性同理可得 $C \\subseteq B$，从而 $B = C$。",
      "note": "高频考点：集合运算消去律一般不成立，必须同时满足并相等与交相等（或对称差相等）才能推出 $B = C$。"
    },
    {
      "id": "ppt_ch01_04",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "ppt_example",
      "source_detail": "26秋第1章PPT例1.8",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "对称差",
        "集合方程"
      ],
      "question": "设 $A, B$ 为集合，求集合 $X$ 使 $A \\triangle X = B$。",
      "answer": "【参考解答】\n利用定理 1.14 中对称差的结合律、空集律与自反律（$A \\triangle A = \\varnothing$）：\n若 $A \\triangle X = B$，两边同时与 $A$ 作对称差运算，得：\n$$A \\triangle (A \\triangle X) = A \\triangle B$$\n由结合律，左边为 $(A \\triangle A) \\triangle X = \\varnothing \\triangle X = X$，故 $X = A \\triangle B$。\n\n检验：将 $X = A \\triangle B$ 代入原方程，有\n$$A \\triangle X = A \\triangle (A \\triangle B) = (A \\triangle A) \\triangle B = \\varnothing \\triangle B = B$$\n成立。因此满足方程的集合唯一，为 $X = A \\triangle B$。",
      "note": "对称差构成阿贝尔群的雏形，注意不要遗漏检验充分性（或指出推导每步可逆）。"
    },
    {
      "id": "ppt_ch01_05",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "ppt_example",
      "source_detail": "26秋第1章PPT例1.27",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "对称差",
        "空集",
        "充要条件"
      ],
      "question": "设 $A, B$ 为集合，证明：$B = A \\triangle B \\Leftrightarrow A = \\varnothing$。",
      "answer": "【参考解答】\n（$\\Leftarrow$ 充分性）若 $A = \\varnothing$，则 $A \\triangle B = \\varnothing \\triangle B = B$。\n\n（$\\Rightarrow$ 必要性）若 $B = A \\triangle B$，两边同时与 $B$ 作对称差运算，得：\n$$B \\triangle B = (A \\triangle B) \\triangle B$$\n左边 $B \\triangle B = \\varnothing$，右边由结合律得 $A \\triangle (B \\triangle B) = A \\triangle \\varnothing = A$。因此 $A = \\varnothing$。\n\n综上，$B = A \\triangle B \\Leftrightarrow A = \\varnothing$。",
      "note": ""
    },
    {
      "id": "ppt_ch01_06",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "ppt_example",
      "source_detail": "26秋第1章PPT例1.11",
      "q_type": "计算题",
      "importance": 1,
      "tags": [
        "笛卡尔乘积",
        "序对"
      ],
      "question": "设 $A = \\{x, y\\}$，$B = \\{a, b, c\\}$，求 $A \\times B$，$B \\times A$，$A \\times A$。",
      "answer": "【参考解答】\n由笛卡尔乘积的定义 $X \\times Y = \\{(u, v) \\mid u \\in X, v \\in Y\\}$，直接列举得：\n1. $A \\times B = \\{(x, a), (x, b), (x, c), (y, a), (y, b), (y, c)\\}$；\n2. $B \\times A = \\{(a, x), (a, y), (b, x), (b, y), (c, x), (c, y)\\}$；\n3. $A \\times A = \\{(x, x), (x, y), (y, x), (y, y)\\}$。\n\n由此可见，一般地 $A \\times B \\neq B \\times A$（笛卡尔乘积不满足交换律）。",
      "note": ""
    },
    {
      "id": "ppt_ch01_07",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "ppt_example",
      "source_detail": "26秋第1章PPT例1.14",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "容斥原理",
        "有穷集合基数",
        "最小公倍数"
      ],
      "question": "甲、乙、丙三人在同一时刻开始放同一种炮，每人各放 $21$ 个。甲每 $5$ 秒放一个，乙每 $6$ 秒放一个，丙每 $7$ 秒放一个。试问共能听到多少个炮声？",
      "answer": "【参考解答】\n以开始放第一响的时刻记为 $t = 0$ 秒。则甲、乙、丙三人放炮的时刻集合分别为：\n- 甲：$A = \\{5k \\mid k = 0, 1, 2, \\dots, 20\\} = \\{0, 5, 10, \\dots, 100\\}$，$|A| = 21$；\n- 乙：$B = \\{6k \\mid k = 0, 1, 2, \\dots, 20\\} = \\{0, 6, 12, \\dots, 120\\}$，$|B| = 21$；\n- 丙：$C = \\{7k \\mid k = 0, 1, 2, \\dots, 20\\} = \\{0, 7, 14, \\dots, 140\\}$，$|C| = 21$。\n\n同一时刻响起的炮声只能听到一声，故所求炮声总数为 $|A \\cup B \\cup C|$。计算两两交集与三交集的基数：\n- $\\operatorname{lcm}(5, 6) = 30$，$A \\cap B = \\{0, 30, 60, 90\\}$，$|A \\cap B| = 4$；\n- $\\operatorname{lcm}(5, 7) = 35$，$A \\cap C = \\{0, 35, 70\\}$，$|A \\cap C| = 3$；\n- $\\operatorname{lcm}(6, 7) = 42$，$B \\cap C = \\{0, 42, 84\\}$，$|B \\cap C| = 3$；\n- $\\operatorname{lcm}(5, 6, 7) = 210$，$A \\cap B \\cap C = \\{0\\}$，$|A \\cap B \\cap C| = 1$。\n\n由容斥原理得：\n$$|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C| = 21 + 21 + 21 - 4 - 3 - 3 + 1 = 54.$$\n因此，共能听到 $54$ 个炮声。",
      "note": "易错点：注意在 $t=0$ 时刻三人同时放第1个炮，第21个炮分别在 $100, 120, 140$ 秒放出，不要误算为 $105, 126, 147$ 秒。"
    },
    {
      "id": "ppt_ch01_08",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "ppt_example",
      "source_detail": "26秋第1章PPT例1.15",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "容斥原理",
        "错排问题",
        "计数法则"
      ],
      "question": "（伯努利-欧拉装错信封问题）一位秘书写了 $n$ 封信和 $n$ 个信封，然后随机地把信装入信封，试求每封信都装错了信封的概率是多少？（PPT 提示递推式：$D_n = (n-1)(D_{n-1} + D_{n-2})$）",
      "answer": "【参考解答】\n将 $n$ 封信与 $n$ 个信封分别编号为 $1, 2, \\dots, n$。所有装信方式构成全集 $U$，共有 $|U| = n!$ 种等可能情形。\n\n设性质 $P_i$ 表示“第 $i$ 封信装入第 $i$ 个信封”，具有性质 $P_i$ 的装法集合为 $A_i$（$1 \\le i \\le n$）。则每封信都装错的装法数为不具有任何性质 $P_i$ 的元素个数 $D_n = |U| - |\\bigcup_{i=1}^n A_i|$。\n\n对任意 $k$ 个下标 $1 \\le i_1 < i_2 < \\dots < i_k \\le n$，第 $i_1, \\dots, i_k$ 封信均装对，其余 $n-k$ 封信任意装，故：\n$$|A_{i_1} \\cap A_{i_2} \\cap \\dots \\cap A_{i_k}| = (n-k)!$$\n这样的 $k$ 重交集共有 $\\binom{n}{k}$ 个。由容斥原理（不具有所有性质的对象个数公式）得：\n$$D_n = n! + \\sum_{k=1}^{n} (-1)^k \\binom{n}{k} (n-k)! = n! \\sum_{k=0}^{n} \\frac{(-1)^k}{k!}.$$\n\n（亦可由递推式 $D_n = (n-1)(D_{n-1} + D_{n-2})$ 配合 $D_1 = 0, D_2 = 1$ 推得同结果。）\n\n因此，每封信都装错的概率为：\n$$P = \\frac{D_n}{n!} = \\sum_{k=0}^{n} \\frac{(-1)^k}{k!} = \\frac{1}{2!} - \\frac{1}{3!} + \\dots + \\frac{(-1)^n}{n!}.$$",
      "note": "当 $n \\to \\infty$ 时，该概率趋近于 $e^{-1} \\approx 0.3679$。"
    },
    {
      "id": "ppt_ch01_09",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "ppt_example",
      "source_detail": "26秋第1章PPT例1.16",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "容斥原理",
        "最值问题",
        "有穷集合基数"
      ],
      "question": "某校学生参加数学、物理、英语三科竞赛，某班 $30$ 个学生中有 $15$ 人参加了数学竞赛，$8$ 人参加了物理竞赛，$6$ 人参加了英语竞赛，且有 $3$ 人参加了三科竞赛。问：至少有多少人一科竞赛都未参加？",
      "answer": "【参考解答】\n设全班学生集合为 $U$（$|U| = 30$），参加数学、物理、英语竞赛的学生集合分别为 $M, P, E$。已知：$|M| = 15$，$|P| = 8$，$|E| = 6$，$|M \\cap P \\cap E| = 3$。\n\n要求一科竞赛都未参加的最少人数，即求 $|U| - |M \\cup P \\cup E|$ 的最小值，等价于求 $|M \\cup P \\cup E|$ 的最大值。\n由容斥原理：\n$$|M \\cup P \\cup E| = |M| + |P| + |E| - |M \\cap P| - |M \\cap E| - |P \\cap E| + |M \\cap P \\cap E|.$$\n因为 $M \\cap P \\cap E$ 分别是 $M \\cap P$、$M \\cap E$、$P \\cap E$ 的子集，所以\n$$|M \\cap P| \\ge 3, \\quad |M \\cap E| \\ge 3, \\quad |P \\cap E| \\ge 3.$$\n从而\n$$|M \\cup P \\cup E| \\le 15 + 8 + 6 - 3 - 3 - 3 + 3 = 23.$$\n当且仅当 $|M \\cap P| = |M \\cap E| = |P \\cap E| = 3$（即除同时参加三科的 $3$ 人外，其余参赛学生均只参加一科：只参加数学 $12$ 人、只参加物理 $5$ 人、只参加英语 $3$ 人，共 $23$ 人）时等号成立，且 $23 \\le 30$ 可行。\n\n因此，至少有 $30 - 23 = 7$ 人一科竞赛都未参加。",
      "note": "切忌直接写 $15+8+6-3$ 而忘记减去两两交集下界中的三个 $3$。"
    },
    {
      "id": "ppt_ch01_10",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "ppt_example",
      "source_detail": "26秋第1章PPT例1.17",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "命题",
        "命题逻辑",
        "概念辨析"
      ],
      "question": "判断下列句子哪些是命题，哪些不是命题，并说明理由：\n（1）篮球是圆的；\n（2）哈尔滨是黑龙江省的省会；\n（3）$3 < 10$；\n（4）$4 = 12 - 18$；\n（5）把门关上；\n（6）为什么不是你！\n（7）你要进来吗？\n（8）今天天气真好！",
      "answer": "【参考解答】\n命题是能够判断真假的陈述句，真值非真即假且唯一。\n- （1）—（4）**是命题**：它们均为陈述句且具有确定的真值。其中（1）（2）（3）真值为真（$T$）；（4）虽然在数学上不成立（$12 - 18 = -6 \\neq 4$），但其真值确定为假（$F$），因此仍是命题。\n- （5）—（8）**不是命题**：（5）是祈使句，（6）是带疑问词的感叹句/疑问句，（7）是疑问句，（8）是感叹句，均无法判断真假。",
      "note": "易错点：第（4）句 $4 = 12 - 18$ 虽然是假命题，但假命题依然是命题。"
    },
    {
      "id": "ppt_ch01_11",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "ppt_example",
      "source_detail": "26秋第1章PPT例1.18",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "命题符号化",
        "蕴涵词",
        "必要条件"
      ],
      "question": "令 $P_1 =$“山无陵”，$P_2 =$“江水为竭”，$P_3 =$“冬雷震震”，$P_4 =$“夏雨雪”，$P_5 =$“天地合”，$Q =$“敢与君绝”，将汉乐府诗句“山无陵，江水为竭，冬雷震震，夏雨雪，天地合，乃敢与君绝。”符号化。",
      "answer": "【参考解答】\n句中的“……，乃……”相当于“只有……，才……”，表示前五件事全部发生是“敢与君绝”的**必要条件**（即若敢与君绝，则必须山无陵、江水为竭、冬雷震震、夏雨雪且天地合）。\n\n因此，该语句可以符号化为：\n$$Q \\to P_1 \\land P_2 \\land P_3 \\land P_4 \\land P_5$$",
      "note": "高频易错点：“只有 $P$ 才 $Q$”符号化为 $Q \\to P$，切勿写反成 $P_1 \\land \\dots \\land P_5 \\to Q$。"
    },
    {
      "id": "ppt_ch01_12",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "ppt_example",
      "source_detail": "26秋第1章PPT例1.20",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "谓词逻辑",
        "苏格拉底三段论",
        "演绎推理"
      ],
      "question": "假设 $H(x)$ 表示“$x$ 是人”，$M(x)$ 表示“$x$ 是要死的”，$s$ 表示“苏格拉底”，试将苏格拉底三段论（“凡人都是要死的，苏格拉底是人，所以苏格拉底是要死的”）用谓词逻辑形式化描述，并写出推导步骤。",
      "answer": "【参考解答】\n该推理可形式化描述为：\n$$\\{\\forall x\\,(H(x) \\to M(x)),\\; H(s)\\} \\Rightarrow M(s)$$\n\n推导过程：\n1. $\\forall x\\,(H(x) \\to M(x))$（前提引入）；\n2. $H(s) \\to M(s)$（由第 1 步应用全称量词消去规则 UI，取 $x = s$）；\n3. $H(s)$（前提引入）；\n4. $M(s)$（由第 2 步与第 3 步应用假言推理 MP）。",
      "note": ""
    },
    {
      "id": "ppt_ch01_13",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "ppt_example",
      "source_detail": "26秋第1章PPT习题选解（P34例1.26）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "对称差",
        "结合律",
        "集合恒等式"
      ],
      "question": "设 $A, B, C$ 为集合，利用对称差与并、交、补运算的性质，证明：$(A \\triangle B) \\triangle C = A \\triangle (B \\triangle C)$。",
      "answer": "【参考解答】\n先在包含 $A, B, C$ 的某个全集 $U$ 下利用 $X \\triangle Y = (X \\cap Y^c) \\cup (X^c \\cap Y)$ 与德摩根律求 $(X \\triangle Y)^c$：\n$$(X \\triangle Y)^c = \\bigl((X \\cap Y^c) \\cup (X^c \\cap Y)\\bigr)^c = (X^c \\cup Y) \\cap (X \\cup Y^c) = (X \\cap Y) \\cup (X^c \\cap Y^c).$$\n由此展开等式左边：\n$$\\begin{aligned}\n(A \\triangle B) \\triangle C &= \\bigl((A \\triangle B) \\cap C^c\\bigr) \\cup \\bigl((A \\triangle B)^c \\cap C\\bigr) \\\\\n&= \\bigl(((A \\cap B^c) \\cup (A^c \\cap B)) \\cap C^c\\bigr) \\cup \\bigl(((A \\cap B) \\cup (A^c \\cap B^c)) \\cap C\\bigr) \\\\\n&= (A \\cap B^c \\cap C^c) \\cup (A^c \\cap B \\cap C^c) \\cup (A \\cap B \\cap C) \\cup (A^c \\cap B^c \\cap C).\n\\end{aligned}$$\n同理展开等式右边：\n$$\\begin{aligned}\nA \\triangle (B \\triangle C) &= \\bigl(A \\cap (B \\triangle C)^c\\bigr) \\cup \\bigl(A^c \\cap (B \\triangle C)\\bigr) \\\\\n&= \\bigl(A \\cap ((B \\cap C) \\cup (B^c \\cap C^c))\\bigr) \\cup \\bigl(A^c \\cap ((B \\cap C^c) \\cup (B^c \\cap C))\\bigr) \\\\\n&= (A \\cap B \\cap C) \\cup (A \\cap B^c \\cap C^c) \\cup (A^c \\cap B \\cap C^c) \\cup (A^c \\cap B^c \\cap C).\n\\end{aligned}$$\n两边结果完全相同，故 $(A \\triangle B) \\triangle C = A \\triangle (B \\triangle C)$。",
      "note": "学过特征函数后，也可用 $\\chi_{A\\triangle B} = (\\chi_A + \\chi_B) \\bmod 2$ 一行证出。"
    },
    {
      "id": "ppt_ch01_14",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "ppt_example",
      "source_detail": "26秋第1章PPT习题选解第2题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "差运算",
        "集合恒等式"
      ],
      "question": "设 $A, B, C$ 为集合，证明：$(A \\setminus B) \\setminus C = (A \\setminus B) \\setminus (C \\setminus B)$。",
      "answer": "【参考解答】\n（方法一：集合运算律）\n在全集下，利用 $X \\setminus Y = X \\cap Y^c$ 与吸收律、分配律：\n$$\\begin{aligned}\n(A \\setminus B) \\setminus (C \\setminus B) &= (A \\cap B^c) \\cap (C \\cap B^c)^c \\\\\n&= (A \\cap B^c) \\cap (C^c \\cup B) \\\\\n&= (A \\cap B^c \\cap C^c) \\cup (A \\cap B^c \\cap B) \\\\\n&= (A \\cap B^c \\cap C^c) \\cup \\varnothing \\\\\n&= (A \\cap B^c) \\cap C^c = (A \\setminus B) \\setminus C.\n\\end{aligned}$$\n\n（方法二：元素法）\n$x \\in (A \\setminus B) \\setminus (C \\setminus B) \\Leftrightarrow x \\in A \\land x \\notin B \\land \\neg(x \\in C \\land x \\notin B)$。在 $x \\notin B$ 的条件下，$\\neg(x \\in C \\land x \\notin B) \\Leftrightarrow x \\notin C$。故原式等价于 $x \\in A \\land x \\notin B \\land x \\notin C \\Leftrightarrow x \\in (A \\setminus B) \\setminus C$。",
      "note": ""
    },
    {
      "id": "ppt_ch01_15",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "ppt_example",
      "source_detail": "26秋第1章PPT习题选解（P35例1.30）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "集序列",
        "对称差",
        "不交化",
        "集合包含"
      ],
      "question": "设集序列 $\\{N_i\\}_{i=1}^\\infty$ 两两互不相交（即 $N_i \\cap N_j = \\varnothing$，$i \\neq j$，$i, j = 1, 2, \\dots$），$\\{M_i\\}_{i=1}^\\infty$ 为任意集序列。令 $Q_1 = M_1$，$Q_n = M_n \\cap \\left(\\bigcup_{k=1}^{n-1} M_k\\right)^c$（$n = 2, 3, \\dots$）。证明对任意正整数 $n$：\n$$N_n \\triangle Q_n \\subseteq \\bigcup_{i=1}^n (N_i \\triangle M_i).$$",
      "answer": "【参考解答】\n当 $n = 1$ 时，$Q_1 = M_1$，从而 $N_1 \\triangle Q_1 = N_1 \\triangle M_1$，结论显然成立。\n\n当 $n \\ge 2$ 时，注意 $N_n \\triangle Q_n = (N_n \\setminus Q_n) \\cup (Q_n \\setminus N_n)$，分两部分证明：\n1. 因为 $Q_n = M_n \\cap \\left(\\bigcup_{k=1}^{n-1} M_k\\right)^c \\subseteq M_n$，所以\n   $$Q_n \\setminus N_n \\subseteq M_n \\setminus N_n \\subseteq N_n \\triangle M_n \\subseteq \\bigcup_{i=1}^n (N_i \\triangle M_i).$$\n2. 任取 $x \\in N_n \\setminus Q_n$，则 $x \\in N_n$ 且 $x \\notin Q_n$。\n   - 情况 A：若 $x \\notin M_n$，则 $x \\in N_n \\setminus M_n \\subseteq N_n \\triangle M_n \\subseteq \\bigcup_{i=1}^n (N_i \\triangle M_i)$。\n   - 情况 B：若 $x \\in M_n$，因 $x \\notin Q_n = M_n \\cap \\left(\\bigcup_{k=1}^{n-1} M_k\\right)^c$，必有 $x \\in \\bigcup_{k=1}^{n-1} M_k$，故存在 $k \\in \\{1, 2, \\dots, n-1\\}$ 使得 $x \\in M_k$。又因为 $x \\in N_n$ 且 $N_k \\cap N_n = \\varnothing$，所以 $x \\notin N_k$。从而 $x \\in M_k \\setminus N_k \\subseteq N_k \\triangle M_k \\subseteq \\bigcup_{i=1}^n (N_i \\triangle M_i)$。\n\n综上，$N_n \\triangle Q_n \\subseteq \\bigcup_{i=1}^n (N_i \\triangle M_i)$。",
      "note": "这是测度论/集合论中的经典引理，证明关键在于展开 $Q_n$ 的定义后对 $x \\in N_n \\setminus Q_n$ 分 $x \\notin M_n$ 与 $x \\in M_n$ 两种情况讨论。"
    },
    {
      "id": "ppt_ch01_16",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "ppt_example",
      "source_detail": "26秋第1章PPT习题选解（P35例1.31）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "集序列极限",
        "上极限",
        "下极限",
        "量词形式化"
      ],
      "question": "设 $\\{A_n\\}_{n=1}^\\infty$ 为集序列，试形式化并证明集合序列的下极限与上极限公式：\n1. $\\varliminf\\limits_{n\\to\\infty} A_n = \\bigcup\\limits_{n=1}^{\\infty} \\bigcap\\limits_{k=n}^{\\infty} A_k$；\n2. $\\varlimsup\\limits_{n\\to\\infty} A_n = \\bigcap\\limits_{n=1}^{\\infty} \\bigcup\\limits_{k=n}^{\\infty} A_k$。",
      "answer": "【参考解答】\n根据集序列极限的定义：\n1. 集序列的下极限 $\\varliminf_{n\\to\\infty} A_n$ 是由属于除有穷多个集之外的一切 $A_k$ 的元素所组成的集合，即“存在正整数 $n$，使得对一切 $k \\ge n$ 都有 $x \\in A_k$”。将其逻辑量词形式化：\n$$\\begin{aligned}\nx \\in \\varliminf_{n\\to\\infty} A_n &\\Leftrightarrow \\exists n \\ge 1,\\; \\forall k \\ge n,\\; x \\in A_k \\\\\n&\\Leftrightarrow \\exists n \\ge 1,\\; x \\in \\bigcap_{k=n}^{\\infty} A_k \\\\\n&\\Leftrightarrow x \\in \\bigcup_{n=1}^{\\infty} \\bigcap_{k=n}^{\\infty} A_k.\n\\end{aligned}$$\n故 $\\varliminf_{n\\to\\infty} A_n = \\bigcup_{n=1}^{\\infty} \\bigcap_{k=n}^{\\infty} A_k$。\n\n2. 集序列的上极限 $\\varlimsup_{n\\to\\infty} A_n$ 是由属于无穷多个 $A_k$ 的元素所组成的集合，即“对任意正整数 $n$，都存在 $k \\ge n$ 使得 $x \\in A_k$”。将其逻辑量词形式化：\n$$\\begin{aligned}\nx \\in \\varlimsup_{n\\to\\infty} A_n &\\Leftrightarrow \\forall n \\ge 1,\\; \\exists k \\ge n,\\; x \\in A_k \\\\\n&\\Leftrightarrow \\forall n \\ge 1,\\; x \\in \\bigcup_{k=n}^{\\infty} A_k \\\\\n&\\Leftrightarrow x \\in \\bigcap_{n=1}^{\\infty} \\bigcup_{k=n}^{\\infty} A_k.\n\\end{aligned}$$\n故 $\\varlimsup_{n\\to\\infty} A_n = \\bigcap_{n=1}^{\\infty} \\bigcup_{k=n}^{\\infty} A_k$。",
      "note": "核心方法：将自然语言描述的“最终恒成立”（$\\exists n \\forall k \\ge n$）与“无穷多次成立”（$\\forall n \\exists k \\ge n$）直接翻译为存在/全称量词与并/交运算的对应。"
    },
    {
      "id": "old_2020gt_01",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "exam_old",
      "source_detail": "2020春哈工大《集合论与图论》期末试题 第1题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "笛卡尔积",
        "空集",
        "充要条件"
      ],
      "question": "设 $A, B$ 为集合，试证：$A \\times B = B \\times A$ 的充要条件是下列三个条件至少一个成立：(1) $A = \\varnothing$；(2) $B = \\varnothing$；(3) $A = B$。（6分）",
      "answer": "【参考解答】\n**充分性**（$\\Leftarrow$）：\n- 若 $A = \\varnothing$ 或 $B = \\varnothing$，则 $A \\times B = \\varnothing$ 且 $B \\times A = \\varnothing$，故 $A \\times B = B \\times A$；\n- 若 $A = B$，显然 $A \\times B = A \\times A = B \\times A$。\n\n**必要性**（$\\Rightarrow$）：\n设 $A \\times B = B \\times A$。若 $A = \\varnothing$ 或 $B = \\varnothing$，结论已成立；现假设 $A \\neq \\varnothing$ 且 $B \\neq \\varnothing$，下证 $A = B$：\n- 任取 $a \\in A$，因 $B \\neq \\varnothing$，取定 $b \\in B$，则 $\\langle a, b \\rangle \\in A \\times B = B \\times A$，由有序对第一分量定义得 $a \\in B$，故 $A \\subseteq B$；\n- 同理，任取 $b \\in B$，因 $A \\neq \\varnothing$，取定 $a \\in A$，则 $\\langle a, b \\rangle \\in A \\times B = B \\times A$，由有序对第二分量定义得 $b \\in A$，故 $B \\subseteq A$。\n因此 $A = B$。综上，三个条件至少一个成立。",
      "note": ""
    },
    {
      "id": "old_2020gt_02",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "exam_old",
      "source_detail": "2020春哈工大《集合论与图论》期末试题 第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "集序列",
        "上极限",
        "集合证明"
      ],
      "question": "设 $A_1, A_2, \\dots$ 为一集序列，记 $\\overline{A}$ 为这样的元素 $x$ 的全体形成的集合：$x \\in \\overline{A}$ 当且仅当在序列 $A_1, A_2, \\dots$ 中有无穷多项 $A_n$ 含有 $x$。集合 $\\overline{A}$ 称为集序列 $A_1, A_2, \\dots$ 的上极限，记为 $\\varlimsup_{n\\to\\infty} A_n$。证明：$\\varlimsup_{n\\to\\infty} A_n = \\bigcap_{n=1}^{\\infty} \\bigcup_{k=n}^{\\infty} A_k$。（6分）",
      "answer": "【参考解答】\n记 $U = \\bigcap_{n=1}^{\\infty} \\bigcup_{k=n}^{\\infty} A_k$。按集合相等的双包含法证明：\n1. **证明 $\\overline{A} \\subseteq U$**：\n   任取 $x \\in \\overline{A}$，则集合 $I_x = \\{k \\in \\mathbb{Z}^+ \\mid x \\in A_k\\}$ 为无穷集。对任意给定的 $n \\in \\mathbb{Z}^+$，由于无穷集 $I_x$ 不可能只包含有限个 $< n$ 的正整数，必存在 $k \\ge n$ 使得 $k \\in I_x$，即 $x \\in A_k$，从而 $x \\in \\bigcup_{k=n}^{\\infty} A_k$。由 $n$ 的任意性，得 $x \\in \\bigcap_{n=1}^{\\infty} \\bigcup_{k=n}^{\\infty} A_k = U$。\n2. **证明 $U \\subseteq \\overline{A}$**：\n   任取 $x \\in U$，即对每个 $n \\in \\mathbb{Z}^+$ 都有 $x \\in \\bigcup_{k=n}^{\\infty} A_k$。若 $x \\notin \\overline{A}$，则仅存在有限个下标使 $x \\in A_k$（或全不含 $x$）；记这些下标的最大值为 $N$（若为空则令 $N=0$），则对所有 $k \\ge N+1$ 均有 $x \\notin A_k$，即 $x \\notin \\bigcup_{k=N+1}^{\\infty} A_k$，这与 $x \\in U$ 矛盾！故必有无穷多项 $A_k$ 含有 $x$，即 $x \\in \\overline{A}$。\n综上，$\\varlimsup_{n\\to\\infty} A_n = \\bigcap_{n=1}^{\\infty} \\bigcup_{k=n}^{\\infty} A_k$。",
      "note": "同系列拓展：下极限 $\\varliminf_{n\\to\\infty} A_n = \\bigcup_{n=1}^{\\infty} \\bigcap_{k=n}^{\\infty} A_k$（除有限项外全含有 $x$）。"
    },
    {
      "id": "old_2021gt_05",
      "chapter": 1,
      "chapter_name": "第1章 集合及其运算",
      "source_type": "exam_old",
      "source_detail": "2021秋哈工大《集合论与图论》期末试卷（回忆版）大题第1题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "容斥原理",
        "集合计数"
      ],
      "question": "某校有 $75$ 个学生，他们可以参加数理化竞赛（数学、物理、化学三门竞赛）。有 $20$ 人三门竞赛都参加了，有 $55$ 人至少参加了两场竞赛。已知每一门竞赛每一个报名费都是 $10$ 元，这 $75$ 人的报名费之和是 $1400$ 元，求有多少人没有参加任何一门竞赛？（使用容斥原理作答，10分）",
      "answer": "【参考解答】\n设参加数学、物理、化学竞赛的学生集合分别为 $M, P, C$，全集 $|U| = 75$。\n1. 总报名费为 $1400$ 元，每门每人 $10$ 元，故总参加人次为：\n   $$|M| + |P| + |C| = \\frac{1400}{10} = 140.$$\n2. 三门都参加的人数为 $|M \\cap P \\cap C| = 20$。\n3. 至少参加两门的人数为 $|(M \\cap P) \\cup (P \\cap C) \\cup (M \\cap C)| = 55$。由三集合容斥关系（三门都参加者在 $|M \\cap P| + |P \\cap C| + |M \\cap C|$ 中被计了 $3$ 次，而在并集中只应计 $1$ 次）：\n   $$|(M \\cap P) \\cup (P \\cap C) \\cup (M \\cap C)| = |M \\cap P| + |P \\cap C| + |M \\cap C| - 2|M \\cap P \\cap C|,$$\n   代入得：\n   $$|M \\cap P| + |P \\cap C| + |M \\cap C| = 55 + 2 \\times 20 = 95.$$\n4. 由三集合容斥原理，至少参加一门竞赛的人数为：\n   $$|M \\cup P \\cup C| = (|M| + |P| + |C|) - (|M \\cap P| + |P \\cap C| + |M \\cap C|) + |M \\cap P \\cap C| = 140 - 95 + 20 = 65.$$\n因此，没有参加任何一门竞赛的人数为 $75 - 65 = 10$ 人。",
      "note": ""
    },
    {
      "id": "exam_2023a_c06",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》一、选择题第6题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "映射的定义",
        "二元关系"
      ],
      "question": "设 $X = \\{1, 2, 3, 4\\}$，$Y = \\{a, b, c\\}$，$f = \\{(1,a), (2,b), (3,c)\\}$，则 $f$ 是_____。\nA. 从 $X$ 到 $Y$ 的双射\nB. 从 $X$ 到 $Y$ 的满射，但不是单射\nC. 从 $X$ 到 $Y$ 的映射，但不是满射也不是单射\nD. 从 $X$ 到 $Y$ 的二元关系，但不是从 $X$ 到 $Y$ 的映射",
      "answer": "D。元素 $4 \\in X$ 在 $f$ 下没有像，即 $\\mathrm{dom}(f) = \\{1,2,3\\} \\ne X$，不满足映射的全域性条件，故只是从 $X$ 到 $Y$ 的二元关系。",
      "note": ""
    },
    {
      "id": "exam_2023a_c08",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》一、选择题第8题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "映射计数",
        "函数空间基数"
      ],
      "question": "设有集合 $X = \\{1, 2, 3, 4\\}$，则从 $X$ 到 $\\{a, b, c\\}$ 的不同的映射有____个。\nA. $64$\nB. $27$\nC. $16$\nD. $81$",
      "answer": "D。共有 $|Y|^{|X|} = 3^4 = 81$ 个不同的映射。",
      "note": ""
    },
    {
      "id": "exam_2024sim_c09",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》一、选择题第9题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "复合映射",
        "单射与满射"
      ],
      "question": "设 $f: X \\to Y$，$g: Y \\to Z$，若 $f$ 为双射，$g$ 为满射，则（ ）。\nA. $g \\circ f$ 是单射\nB. $g \\circ f$ 是满射\nC. $g \\circ f$ 是双射\nD. $g$ 是双射",
      "answer": "B。两个满射的复合仍为满射；因为 $g$ 未必单射，所以 $g \\circ f$ 未必单射。",
      "note": ""
    },
    {
      "id": "exam_2024sim_f04",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》二、填空题第4题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "映射构造",
        "满射"
      ],
      "question": "设 $X = \\{1, 2, 3, 4, 5\\}$，$Y = \\{a, b, c, d\\}$，给出从 $X$ 到 $Y$ 上的一个映射________。",
      "answer": "$\\{(1,a), (2,b), (3,c), (4,d), (5,a)\\}$（答案不唯一，此例同时为满射）。",
      "note": ""
    },
    {
      "id": "exam_2025wt_01",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "exam_main",
      "source_detail": "《2025秋问天讲师团模拟试题》一、解答题第1题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "满射计数",
        "容斥原理",
        "抽屉原理",
        "Erdos-Szekeres定理"
      ],
      "question": "I. 设有一个集合 $X = \\{1, 2, 3, 4\\}$，$Y = \\{a, b, c\\}$，那么从 $X$ 到 $Y$ 上的不同的满射的个数是多少？\nII. 一般地，如果集合 $|X| = m$，$|Y| = n$，那从 $X$ 到 $Y$ 上的不同的满射的个数是多少？\nIII. 利用映射的关系或者抽屉原理，证明 Erdős-Szekeres 定理：在由 $mn + 1$ 个元素构成的序列中，必存在长度为 $m + 1$ 的递增子序列，或存在长度为 $n + 1$ 的递减子序列（不允许使用 Dilworth 定理直接导出结论）。",
      "answer": "【参考解答】\nI. 由容斥原理，从 $4$ 元集 $X$ 到 $3$ 元集 $Y$ 的满射个数为：\n$$3^4 - \\binom{3}{1} 2^4 + \\binom{3}{2} 1^4 = 81 - 48 + 3 = 36.$$\n\nII. 当 $m < n$ 时，不存在满射，个数为 $0$；当 $m \\ge n$ 时，由容斥原理可得满射个数为：\n$$\\sum_{k=0}^{n} (-1)^k \\binom{n}{k} (n - k)^m = n! \\, S(m, n),$$\n其中 $S(m, n)$ 为第二类斯特林数。\n\nIII. 【证明】设序列为 $x_1, x_2, \\dots, x_{mn+1}$（这里“递增”指非降 $x_i \\le x_j$，“递减”指严格递减 $x_i > x_j$；若各元素互异，则均为严格单调）。\n采用反证法。假设序列中既不存在长度为 $m+1$ 的递增子序列，也不存在长度为 $n+1$ 的递减子序列。\n对每个位置 $k \\in \\{1, 2, \\dots, mn+1\\}$，定义映射 $f(k) = (a_k, b_k)$，其中：\n- $a_k$ 表示以 $x_k$ 结尾的最长递增子序列的长度；\n- $b_k$ 表示以 $x_k$ 结尾的最长递减子序列的长度。\n由反证假设，对所有 $k$ 都有 $1 \\le a_k \\le m$ 且 $1 \\le b_k \\le n$，因此有序对 $(a_k, b_k)$ 至多有 $mn$ 种不同的取值。\n因为共有 $mn + 1$ 个下标（鸽子），而只有 $mn$ 种取值（抽屉），由抽屉原理必存在 $1 \\le i < j \\le mn + 1$，使得 $(a_i, b_i) = (a_j, b_j)$。\n考察 $x_i$ 与 $x_j$ 的大小关系：\n- 若 $x_i \\le x_j$，则可将 $x_j$ 接在以 $x_i$ 结尾的最长递增子序列之后，得到一个以 $x_j$ 结尾、长度为 $a_i + 1$ 的递增子序列，故 $a_j \\ge a_i + 1$，与 $a_i = a_j$ 矛盾；\n- 若 $x_i > x_j$，则可将 $x_j$ 接在以 $x_i$ 结尾的最长递减子序列之后，得到一个以 $x_j$ 结尾、长度为 $b_i + 1$ 的递减子序列，故 $b_j \\ge b_i + 1$，与 $b_i = b_j$ 矛盾。\n因此原假设不成立，必存在长度为 $m+1$ 的递增子序列或长度为 $n+1$ 的递减子序列。",
      "note": ""
    },
    {
      "id": "hw_ch02_01",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "hw_26fall",
      "source_detail": "26秋第2章作业第1题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "单调子序列",
        "反证法",
        "单射"
      ],
      "question": "设 $u_1, u_2, \\cdots, u_{mn+1}$ 是一个互不相同的整数构成的序列，则必有长至少为 $n+1$ 的递增子序列或有长至少为 $m+1$ 的递减子序列。要求用抽屉原理证明上述结论。",
      "answer": "【证明】\n令 $A = \\{u_1, u_2, \\cdots, u_{mn+1}\\}$，由于各项互不相同，故 $|A| = mn + 1$。\n对每个 $u_i \\in A$（$i = 1, 2, \\cdots, mn+1$），设以 $u_i$ 为首项的最长递增子序列的长度为 $\\ell_i^+$，以 $u_i$ 为首项的最长递减子序列的长度为 $\\ell_i^-$。\n\n采用反证法。假设结论不成立，则对一切 $i = 1, 2, \\cdots, mn+1$，均有：\n$$1 \\le \\ell_i^+ \\le n, \\qquad 1 \\le \\ell_i^- \\le m.$$\n构造映射 $\\varphi: A \\to \\{1, 2, \\cdots, n\\} \\times \\{1, 2, \\cdots, m\\}$，定义为\n$$\\varphi(u_i) = (\\ell_i^+, \\ell_i^-), \\quad \\forall u_i \\in A.$$\n下面证明 $\\varphi$ 是单射：对任意 $u_i, u_j \\in A$ 且 $i < j$（从而 $u_i \\neq u_j$）：\n- 如果 $u_i < u_j$，则将 $u_i$ 接在以 $u_j$ 为首项的长为 $\\ell_j^+$ 的递增子序列之前，可得一个以 $u_i$ 为首项、长度为 $\\ell_j^+ + 1$ 的递增子序列，故 $\\ell_i^+ \\ge \\ell_j^+ + 1 > \\ell_j^+$，于是 $(\\ell_i^+, \\ell_i^-) \\neq (\\ell_j^+, \\ell_j^-)$，即 $\\varphi(u_i) \\neq \\varphi(u_j)$；\n- 如果 $u_i > u_j$，则将 $u_i$ 接在以 $u_j$ 为首项的长为 $\\ell_j^-$ 的递减子序列之前，可得一个以 $u_i$ 为首项、长度为 $\\ell_j^- + 1$ 的递减子序列，故 $\\ell_i^- \\ge \\ell_j^- + 1 > \\ell_j^-$，于是 $(\\ell_i^+, \\ell_i^-) \\neq (\\ell_j^+, \\ell_j^-)$，即 $\\varphi(u_i) \\neq \\varphi(u_j)$。\n\n因此，$\\varphi$ 是从集合 $A$（共有 $mn+1$ 个元素）到集合 $\\{1, \\cdots, n\\} \\times \\{1, \\cdots, m\\}$（共有 $mn$ 个元素）的单射。由抽屉原理，必有 $mn+1 \\le mn$，矛盾。故原命题成立。",
      "note": "即著名的 Erdős–Szekeres 定理，也是课堂高频重点与真题常考构造方法（将序列元素映到长度二元组 $(\\ell_i^+, \\ell_i^-)$）。"
    },
    {
      "id": "hw_ch02_02",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "hw_26fall",
      "source_detail": "26秋第2章作业第2题",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "双射",
        "合成映射",
        "像与原像"
      ],
      "question": "$X = \\{a, b, c\\}$，$Y = \\{1, 2, 3, 4\\}$，$Z = \\{\\alpha, \\beta, \\gamma\\}$，试构造映射 $f: X \\to Y$ 和 $g: Y \\to Z$，使得 $g \\circ f$ 是双射，而 $f$ 和 $g$ 均不是双射，而且 $\\exists A \\in 2^Y$ 使得 $f(f^{-1}(A)) \\neq A$ 且 $g^{-1}(g(A)) \\neq A$，请给出一个 $A$ 的实例。",
      "answer": "【参考解答】\n构造如下映射 $f: X \\to Y$ 和 $g: Y \\to Z$：\n- 令 $f(a) = 1,\\; f(b) = 2,\\; f(c) = 3$；\n- 令 $g(1) = \\alpha,\\; g(2) = \\beta,\\; g(3) = \\gamma,\\; g(4) = \\gamma$。\n\n验证各条件：\n1. **$f$ 和 $g$ 均不是双射**：\n   - $|X| = 3 < 4 = |Y|$，且 $4 \\notin f(X) = \\{1, 2, 3\\}$，故 $f$ 不是满射（从而不是双射）；\n   - $|Y| = 4 > 3 = |Z|$，且 $g(3) = g(4) = \\gamma$，故 $g$ 不是单射（从而不是双射）。\n2. **$g \\circ f$ 是双射**：\n   $$(g \\circ f)(a) = g(1) = \\alpha,\\quad (g \\circ f)(b) = g(2) = \\beta,\\quad (g \\circ f)(c) = g(3) = \\gamma.$$\n   可见 $g \\circ f: X \\to Z$ 是一一对应（双射）。\n3. **给出集合 $A \\in 2^Y$ 的实例**：取 $A = \\{4\\} \\in 2^Y$，则：\n   - $f^{-1}(A) = f^{-1}(\\{4\\}) = \\varnothing$，故 $f(f^{-1}(A)) = f(\\varnothing) = \\varnothing \\neq \\{4\\} = A$；\n   - $g(A) = g(\\{4\\}) = \\{\\gamma\\}$，故 $g^{-1}(g(A)) = g^{-1}(\\{\\gamma\\}) = \\{3, 4\\} \\neq \\{4\\} = A$。\n   （注：取 $A = \\{3, 4\\}$ 同样满足，此时 $f(f^{-1}(A)) = \\{3\\} \\neq A$，而 $g^{-1}(g(A)) = \\{3, 4\\} = A$ 则不满足后一个不等式，故应取 $A = \\{4\\}$ 或 $A = \\{1, 4\\}$ 等仅含 $4$ 而使某个像集不完整包含原像类的子集。）",
      "note": "要使 $f(f^{-1}(A)) \\neq A$，只需 $A$ 包含不在 $f$ 值域中的元素（如 $4$）；要使 $g^{-1}(g(A)) \\neq A$，只需 $A$ 仅包含 $g$ 某非单点原像的一部分（如含 $4$ 但不含 $3$）。"
    },
    {
      "id": "hw_ch02_03",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "hw_26fall",
      "source_detail": "26秋第2章作业第3题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "像与原像",
        "逆像",
        "集合相等"
      ],
      "question": "设 $f: X \\to Y$，$A \\subseteq X,\\; B \\subseteq Y$，证明：$f(f^{-1}(B) \\cap A) = B \\cap f(A)$。",
      "answer": "【证明】\n先证 $f(f^{-1}(B) \\cap A) \\subseteq B \\cap f(A)$：\n假设 $y \\in f(f^{-1}(B) \\cap A)$，则 $\\exists x \\in f^{-1}(B) \\cap A$，使得 $y = f(x)$。于是 $x \\in f^{-1}(B)$ 且 $x \\in A$，亦即 $f(x) \\in B$ 且 $f(x) \\in f(A)$，因此 $y = f(x) \\in B$ 且 $y \\in f(A)$，即 $y \\in B \\cap f(A)$。从而 $f(f^{-1}(B) \\cap A) \\subseteq B \\cap f(A)$。\n\n再证 $B \\cap f(A) \\subseteq f(f^{-1}(B) \\cap A)$：\n假设 $y \\in B \\cap f(A)$，则 $y \\in B$ 且 $y \\in f(A)$。于是 $\\exists x \\in A$，使得 $f(x) = y$。又因为 $f(x) = y \\in B$，所以 $x \\in f^{-1}(B)$，亦即 $\\exists x \\in f^{-1}(B) \\cap A$，使得 $f(x) = y$，从而 $y = f(x) \\in f(f^{-1}(B) \\cap A)$。因此 $B \\cap f(A) \\subseteq f(f^{-1}(B) \\cap A)$。\n\n综上，$f(f^{-1}(B) \\cap A) = B \\cap f(A)$。",
      "note": ""
    },
    {
      "id": "hw_ch02_04",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "hw_26fall",
      "source_detail": "26秋第2章作业第4题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "闭包运算",
        "集合族交",
        "不动点"
      ],
      "question": "设 $M$ 是一个非空集合，$\\varphi: M \\to M$，$N \\subseteq M$。\n$A = \\{P \\mid P \\subseteq M,\\; N \\subseteq P,\\; \\varphi(P) \\subseteq P\\}$，$G = \\bigcap_{P \\in A} P$。\n试证明：(1) $G \\in A$；(2) $N \\cup \\varphi(G) = G$。",
      "answer": "【参考解答】\n(1) 首先，$M \\subseteq M$、$N \\subseteq M$ 且 $\\varphi(M) \\subseteq M$，故 $M \\in A$，即 $A$ 非空，交集 $G = \\bigcap_{P \\in A} P$ 有意义，且显然 $G \\subseteq M$。\n- 对任意 $P \\in A$，都有 $N \\subseteq P$，因此 $N \\subseteq \\bigcap_{P \\in A} P = G$。\n- 对任意 $P \\in A$，由 $G = \\bigcap_{Q \\in A} Q \\subseteq P$ 可得 $\\varphi(G) \\subseteq \\varphi(P) \\subseteq P$（因为 $P \\in A$ 满足 $\\varphi(P) \\subseteq P$）。由此对所有 $P \\in A$ 均成立，故 $\\varphi(G) \\subseteq \\bigcap_{P \\in A} P = G$。\n\n综上，$G \\subseteq M$、$N \\subseteq G$ 且 $\\varphi(G) \\subseteq G$，因此 $G \\in A$。\n\n(2) 由第 (1) 问知 $G \\in A$，即 $N \\subseteq G$ 且 $\\varphi(G) \\subseteq G$，故\n$$N \\cup \\varphi(G) \\subseteq G.$$\n另一方面，令 $H = N \\cup \\varphi(G)$。因为 $N \\subseteq M$ 且 $G \\subseteq M$，有 $\\varphi(G) \\subseteq M$，故 $H \\subseteq M$；显然 $N \\subseteq H$。又由前面已证 $H \\subseteq G$，故 $\\varphi(H) \\subseteq \\varphi(G) \\subseteq N \\cup \\varphi(G) = H$。从而 $H$ 满足 $A$ 的全部定义条件，即 $H \\in A$。\n由 $G = \\bigcap_{P \\in A} P$ 知，对 $A$ 中任意元素 $H$ 都有 $G \\subseteq H$，即\n$$G \\subseteq N \\cup \\varphi(G).$$\n\n综合两个方向的包含关系，得 $N \\cup \\varphi(G) = G$。",
      "note": "第 (2) 问反向包含 $G \\subseteq N \\cup \\varphi(G)$ 的关键技巧是构造 $H = N \\cup \\varphi(G)$ 并证明 $H \\in A$。"
    },
    {
      "id": "hw_ch02_05",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "hw_26fall",
      "source_detail": "26秋第2章作业第5题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "抽屉原理",
        "构造映射",
        "差集"
      ],
      "question": "定义 $X - X = \\{x - x' \\mid x, x' \\in X\\}$，$A, B \\subseteq \\{1, 2, \\cdots, n\\}$，$|A| \\times |B| \\ge 2n - 1$，$n > 1$，通过构造一个 $A \\times B$ 到 $\\{2, 3, \\cdots, 2n\\}$ 的映射来证明：$(A - A) \\cap (B - B)$ 中有一个正整数。",
      "answer": "【参考解答】\n构造映射 $f: A \\times B \\to \\{2, 3, \\cdots, 2n\\}$，对任意 $(a, b) \\in A \\times B$，定义\n$$f(a, b) = a + b.$$\n由于 $a, b \\in \\{1, 2, \\cdots, n\\}$，必有 $2 \\le a + b \\le 2n$，故 $f$ 是良定义的映射。\n\n注意到 $|A \\times B| = |A| \\times |B| \\ge 2n - 1 = |\\{2, 3, \\cdots, 2n\\}|$，分两种情况讨论：\n1. **若 $f$ 不是单射**：则存在不同的二元组 $(a_1, b_1) \\neq (a_2, b_2) \\in A \\times B$，使得 $f(a_1, b_1) = f(a_2, b_2)$，即\n   $$a_1 + b_1 = a_2 + b_2.$$\n   由于 $(a_1, b_1) \\neq (a_2, b_2)$ 且 $a_1 + b_1 = a_2 + b_2$，必有 $a_1 \\neq a_2$ 且 $b_1 \\neq b_2$。不妨设 $a_1 > a_2$（否则交换两组下标），则\n   $$a_1 - a_2 = b_2 - b_1 > 0.$$\n   因为 $a_1 - a_2 \\in A - A$ 且 $b_2 - b_1 \\in B - B$，所以 $a_1 - a_2$ 是 $(A - A) \\cap (B - B)$ 中的一个正整数。\n2. **若 $f$ 是单射**：因为 $|A \\times B| \\ge 2n - 1 = |\\{2, 3, \\cdots, 2n\\}|$，单射的存在迫使 $|A \\times B| = 2n - 1$，从而 $f$ 必为双射（特别是满射）。\n   于是存在 $(a_1, b_1), (a_2, b_2) \\in A \\times B$，使得 $f(a_1, b_1) = 2$ 且 $f(a_2, b_2) = 2n$。\n   由 $a_1, b_1 \\ge 1$ 且 $a_1 + b_1 = 2$ 得 $a_1 = b_1 = 1$，即 $1 \\in A$ 且 $1 \\in B$；\n   由 $a_2, b_2 \\le n$ 且 $a_2 + b_2 = 2n$ 得 $a_2 = b_2 = n$，即 $n \\in A$ 且 $n \\in B$。\n   因此 $n - 1 \\in A - A$ 且 $n - 1 \\in B - B$，又因为 $n > 1$，所以 $n - 1$ 是 $(A - A) \\cap (B - B)$ 中的一个正整数。\n\n综上，无论哪种情况，$(A - A) \\cap (B - B)$ 中都必有一个正整数。",
      "note": "易漏细节：当 $|A|\\times|B| = 2n-1$ 恰好取等时，$f$ 有可能是双射（例如理论边界），必须利用满射推得 $1, n \\in A \\cap B$ 来补全情况 2。"
    },
    {
      "id": "tbex_ch02_01",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章例2.4（第43页）",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "满射计数",
        "映射计数",
        "容斥原理"
      ],
      "question": "安排 $5$ 个学生去 $4$ 个企业实习，每个学生去一个企业，每个企业至少去一个学生，共有多少种安排方法？",
      "answer": "令 $X$ 为 $5$ 个学生组成的集合，$Y$ 为 $4$ 个企业组成的集合，则 $|X|=5$，$|Y|=4$。每个学生去一个企业且每个企业至少去一个学生，等价于求从 $X$ 到 $Y$ 的满射个数，于是共有\n$$S_{5,4} = 4^5 - \\binom{4}{1} \\cdot 3^5 + \\binom{4}{2} \\cdot 2^5 - \\binom{4}{3} \\cdot 1^5 = 1024 - 4 \\times 243 + 6 \\times 32 - 4 = 240$$\n种安排方法。",
      "note": "直接套用满射计数公式 $S_{m,n} = \\sum_{k=0}^{n} (-1)^k \\binom{n}{k} (n-k)^m$，注意与“元素可分辨、盒子不可分辨”的第二类 Stirling 数 $S(m,n) = S_{m,n}/n!$ 区分。"
    },
    {
      "id": "tbex_ch02_02",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章例2.5（第43页）",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "满射计数",
        "古典概型",
        "映射计数"
      ],
      "question": "连续掷一个骰子 $7$ 次，试求 $1, 2, 3, 4, 5, 6$ 点都出现的概率。",
      "answer": "令 $X = \\{1, 2, 3, 4, 5, 6, 7\\}$ 表示掷骰子的次序，$Y = \\{1, 2, 3, 4, 5, 6\\}$ 表示掷骰子可能出现的点数，则样本空间是 $X$ 到 $Y$ 的所有映射组成的集合，一共有 $6^7$ 个映射。$1, 2, 3, 4, 5, 6$ 点都出现等价于 $X$ 到 $Y$ 的映射是满射，一共有 $S_{7,6}$ 个满射。于是所求概率为\n$$P = \\frac{S_{7,6}}{6^7} = \\frac{6^7 - \\binom{6}{1} \\cdot 5^7 + \\binom{6}{2} \\cdot 4^7 - \\binom{6}{3} \\cdot 3^7 + \\binom{6}{4} \\cdot 2^7 - \\binom{6}{5} \\cdot 1^7}{6^7} = \\frac{15120}{279936} = \\frac{35}{648} \\approx 0.054$$",
      "note": ""
    },
    {
      "id": "tbex_ch02_03",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章例2.6（第44页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "满射计数",
        "递推关系",
        "组合证明"
      ],
      "question": "设 $|X|=m$，$|Y|=n$，$\\mathrm{Sur}(X,Y) = \\{f \\mid f: X \\to Y,\\; f\\text{ 是满射}\\}$，$S_{m,n} = |\\mathrm{Sur}(X,Y)|$，试证明：$S_{m,n} = n(S_{m-1,n} + S_{m-1,n-1})$。",
      "answer": "令 $X = \\{x_1, x_2, \\cdots, x_m\\}$，设 $f \\in \\mathrm{Sur}(X,Y)$，令 $X' = X \\setminus \\{x_m\\}$，则 $|X'| = m-1$。考虑 $f$ 限制在 $X'$ 上的映射 $f|_{X'}: X' \\to Y$。因为 $f$ 是满射，所以 $f(X')$ 要么等于 $Y$，要么等于 $Y \\setminus \\{f(x_m)\\}$。\n1. 若 $f(X') = Y$，则 $f|_{X'}$ 是 $X'$ 到 $Y$ 的满射，有 $S_{m-1,n}$ 种可能；此时 $f(x_m)$ 可取 $Y$ 中任意元素，有 $n$ 种可能。由乘法法则，这样的满射 $f$ 共有 $n S_{m-1,n}$ 个。\n2. 若 $f(X') = Y \\setminus \\{f(x_m)\\}$，则 $f(x_m)$ 可取 $Y$ 中任意元素，有 $n$ 种可能；当 $f(x_m)$ 确定后，$f|_{X'}$ 是 $X'$ 到 $Y \\setminus \\{f(x_m)\\}$ 的满射，有 $S_{m-1,n-1}$ 种可能。由乘法法则，这样的满射 $f$ 共有 $n S_{m-1,n-1}$ 个。\n由加法法则，两类互斥情况相加即得\n$$S_{m,n} = n(S_{m-1,n} + S_{m-1,n-1})$$",
      "note": "该递推式对应第二类 Stirling 数的经典递推关系 $S(m,n) = n S(m-1,n) + S(m-1,n-1)$。"
    },
    {
      "id": "tbex_ch02_04",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章例2.7（第44页）",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "部分映射",
        "映射计数",
        "二项式定理"
      ],
      "question": "设 $X$ 是一个有穷集合（$|X|=n$），从 $X$ 到 $X$ 的部分映射有多少个？",
      "answer": "设 $|X|=n$。若 $f$ 是从 $X$ 到 $X$ 的部分映射，令 $A = \\mathrm{dom}(f) \\subseteq X$ 且 $|A|=k$（$0 \\le k \\le n$）。定义域 $A$ 共有 $\\binom{n}{k}$ 种取法；对于每个固定的 $A$，由 $A$ 到 $X$ 的映射共有 $n^k$ 个。由加法法则与二项式定理，从 $X$ 到 $X$ 的部分映射总数为\n$$\\sum_{k=0}^{n} \\binom{n}{k} n^k = (n+1)^n$$",
      "note": "也可为每个未定义元素引入一个虚拟像点，等价于求 $X$ 到 $X \\cup \\{\\bot\\}$ 的全映射个数 $(n+1)^n$。"
    },
    {
      "id": "tbex_ch02_05",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章例2.8（第44-45页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "同余",
        "数论应用"
      ],
      "question": "证明：任 $5$ 个整数中必有 $3$ 个整数，其和是 $3$ 的倍数。",
      "answer": "设这 $5$ 个整数除以 $3$ 所得的余数分别为 $r_1, r_2, r_3, r_4, r_5 \\in \\{0, 1, 2\\}$。分两种情况讨论：\n1. 若这 $5$ 个余数中 $0, 1, 2$ 全部出现，即 $\\{r_1, r_2, r_3, r_4, r_5\\} = \\{0, 1, 2\\}$，则取余数分别为 $0, 1, 2$ 的 $3$ 个整数，它们的和除以 $3$ 的余数与 $0 + 1 + 2 = 3$ 相同，即其和能被 $3$ 整除。\n2. 若这 $5$ 个余数中至多只出现 $0, 1, 2$ 中的两种，将 $5$ 个余数放入至多 $2$ 个抽屉（对应出现的余数类别）中，由抽屉原理（$\\lceil 5/2 \\rceil = 3$）可知，至少有 $3$ 个整数除以 $3$ 的余数相同（设为 $r \\in \\{0, 1, 2\\}$）。这 $3$ 个整数的和除以 $3$ 的余数与 $3r$ 相同，即其和能被 $3$ 整除。\n综上，任 $5$ 个整数中必有 $3$ 个整数，其和是 $3$ 的倍数。",
      "note": ""
    },
    {
      "id": "tbex_ch02_06",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章例2.9（第45页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "整点",
        "奇偶性"
      ],
      "question": "证明：平面上任意 $5$ 个整点（坐标均为整数）中，必有两个点，连接此两点的线段的中点也必为整点。",
      "answer": "设平面上 $5$ 个整点的坐标分别为 $(x_i, y_i)$（$i=1,2,3,4,5$），其中 $x_i, y_i \\in \\mathbb{Z}$。两点 $(x_i, y_i)$ 与 $(x_j, y_j)$ 所连线段的中点坐标为 $\\left(\\frac{x_i+x_j}{2}, \\frac{y_i+y_j}{2}\\right)$，它为整点当且仅当 $x_i$ 与 $x_j$ 奇偶性相同且 $y_i$ 与 $y_j$ 奇偶性相同。\n整数按奇偶性分为奇、偶两类，因此平面整点坐标 $(x, y)$ 的奇偶性共有 $2 \\times 2 = 4$ 种组合：（奇，奇）、（奇，偶）、（偶，奇）、（偶，偶）。将这 $4$ 种奇偶性组合作为 $4$ 个抽屉，把 $5$ 个整点放入其中，由抽屉原理可知，必有两个整点落入同一抽屉，即它们横坐标奇偶性相同且纵坐标奇偶性相同，从而其连线的中点也必为整点。",
      "note": ""
    },
    {
      "id": "tbex_ch02_07",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章例2.10（第45页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "几何分割"
      ],
      "question": "证明：将 $5$ 个点放在边长为 $1$ 的正方形中，必有两点间的距离小于或等于 $\\frac{\\sqrt{2}}{2}$（见原书图2.1：将边长为 $1$ 的正方形按对边中点连线十字均分为 $4$ 个边长为 $\\frac{1}{2}$ 的小正方形）。",
      "answer": "连接原正方形两双对边的中点，将其分割成 $4$ 个边长为 $\\frac{1}{2}$ 的小正方形（见原书图2.1）。每个小正方形内（含边界）任意两点之间的距离均不超过其对角线长 $\\sqrt{\\left(\\frac{1}{2}\\right)^2 + \\left(\\frac{1}{2}\\right)^2} = \\frac{\\sqrt{2}}{2}$。\n将这 $4$ 个小正方形看作 $4$ 个抽屉（边界归入相邻任一抽屉），$5$ 个点看作 $5$ 个物品。由抽屉原理，至少有一个小正方形内（含边界）含有至少 $2$ 个点，这两点间的距离必小于或等于 $\\frac{\\sqrt{2}}{2}$。",
      "note": ""
    },
    {
      "id": "tbex_ch02_08",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章例2.11（第45页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "整除性",
        "数论应用"
      ],
      "question": "证明：从 $1, 2, 3, \\cdots, 2n$ 中任取 $n+1$ 个数 $a_1, a_2, \\cdots, a_{n+1}$，则存在 $a_i$ 和 $a_j$（$i \\neq j$）使得 $a_i \\mid a_j$ 或 $a_j \\mid a_i$。",
      "answer": "对集合 $\\{1, 2, \\cdots, 2n\\}$ 中的任一整数 $m$，均可唯一写成 $m = 2^k q$ 的形式，其中 $k \\ge 0$ 为整数，$q$ 为奇数且 $1 \\le q \\le 2n-1$。而在 $1, 2, \\cdots, 2n$ 中共有 $n$ 个正奇数 $1, 3, 5, \\cdots, 2n-1$。\n将这 $n$ 个奇数看作 $n$ 个抽屉，把取出的 $n+1$ 个数 $a_t = 2^{k_t} q_t$（$t=1,2,\\cdots,n+1$）按其最大奇因子 $q_t$ 放入对应的抽屉中。由抽屉原理，必存在两个不同的数 $a_i, a_j$（$i \\neq j$）落入同一抽屉，即 $q_i = q_j = q$。于是 $a_i = 2^{k_i} q$，$a_j = 2^{k_j} q$：若 $k_i \\le k_j$，则 $a_i \\mid a_j$；若 $k_i > k_j$，则 $a_j \\mid a_i$。结论得证。",
      "note": "高频真题原型，关键构造是按奇因子分组（去掉所有因子 $2$）。"
    },
    {
      "id": "tbex_ch02_09",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章例2.12（第45页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "Ramsey定理",
        "图论原型"
      ],
      "question": "试证明：任何 $6$ 个人中，或有 $3$ 个人互相认识，或有 $3$ 个人互相不认识。",
      "answer": "在这 $6$ 个人中任取一人，记为 $A$。其余 $5$ 个人与 $A$ 的关系只有“认识 $A$”与“不认识 $A$”两种，将其视作 $2$ 个抽屉。由抽屉原理，至少有 $\\lceil 5/2 \\rceil = 3$ 个人同在一个抽屉中。\n1. 若至少有 $3$ 个人（不妨记为 $B, C, D$）都认识 $A$：如果 $B, C, D$ 中有两人互相认识（不妨设为 $B$ 与 $C$），则 $A, B, C$ 这 $3$ 个人互相认识；如果 $B, C, D$ 中任何两人都不互相认识，则 $B, C, D$ 这 $3$ 个人互相不认识。\n2. 若至少有 $3$ 个人（不妨记为 $B, C, D$）都不认识 $A$：如果 $B, C, D$ 中有两人互相不认识（不妨设为 $B$ 与 $C$），则 $A, B, C$ 这 $3$ 个人互相不认识；如果 $B, C, D$ 中任何两人都互相认识，则 $B, C, D$ 这 $3$ 个人互相认识。\n综上，任何 $6$ 个人中必有 $3$ 个人互相认识或有 $3$ 个人互相不认识。",
      "note": "即 Ramsey 数 $R(3,3)=6$ 的基本证明。"
    },
    {
      "id": "tbex_ch02_10",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章例2.13（第45-46页）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "黑白染色",
        "不变量",
        "棋盘覆盖"
      ],
      "question": "一个 $8 \\times 8$ 的网格去掉了右上角和左下角的方格，问能否用 $31$ 个 $1 \\times 2$ 形构件盖住剩下的方格？（见原书图2.2：$8 \\times 8$ 棋盘网格去掉第 $1$ 行第 $8$ 列与第 $8$ 行第 $1$ 列的方格）",
      "answer": "不能。\n将 $8 \\times 8$ 的网格按国际象棋棋盘方式黑白相间染色（见原书图2.2，第 $i$ 行第 $j$ 列方格按 $i+j$ 的奇偶性分别染成黑格或白格），则原棋盘共有 $32$ 个黑格和 $32$ 个白格。由于右上角方格 $(1,8)$ 与左下角方格 $(8,1)$ 均满足行号与列号之和为 $9$（同奇偶），故两者颜色相同（不妨设同为白格）。去掉这两个角格后，剩下的 $62$ 个方格中有 $32$ 个黑格和 $30$ 个白格。\n另一方面，每个 $1 \\times 2$ 形构件无论横放还是竖放，覆盖的都是相邻的两个方格，即必然恰好覆盖 $1$ 个黑格和 $1$ 个白格。因此 $31$ 个 $1 \\times 2$ 形构件只能覆盖 $31$ 个黑格和 $31$ 个白格，无法覆盖 $32$ 个黑格和 $30$ 个白格。故不可能盖住。",
      "note": ""
    },
    {
      "id": "tbex_ch02_11",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章例2.14（第47-48页）",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "导出映射",
        "集合族的交",
        "闭集生成"
      ],
      "question": "设 $M$ 是一个非空集合，$\\varphi: M \\to M$，$N \\subseteq M$。记\n$$\\mathscr{A} = \\{P \\mid P \\subseteq M,\\; N \\subseteq P,\\; \\varphi(P) \\subseteq P\\}, \\qquad G = \\bigcap_{P \\in \\mathscr{A}} P$$\n试证明：\n(1) $G \\in \\mathscr{A}$；\n(2) $N \\cup \\varphi(G) = G$。",
      "answer": "(1) 因为 $M \\subseteq M$，$N \\subseteq M$，且 $\\varphi(M) \\subseteq M$，所以 $M \\in \\mathscr{A}$，从而 $\\mathscr{A} \\neq \\varnothing$。\n对一切 $P \\in \\mathscr{A}$，均有 $P \\subseteq M$ 且 $N \\subseteq P$，故 $G = \\bigcap_{P \\in \\mathscr{A}} P \\subseteq M$ 且 $N \\subseteq \\bigcap_{P \\in \\mathscr{A}} P = G$。\n又对一切 $P \\in \\mathscr{A}$ 均有 $G \\subseteq P$，由导出映射的单调性及 $\\varphi(P) \\subseteq P$ 可得 $\\varphi(G) \\subseteq \\varphi(P) \\subseteq P$。由于上式对一切 $P \\in \\mathscr{A}$ 成立，故 $\\varphi(G) \\subseteq \\bigcap_{P \\in \\mathscr{A}} P = G$。\n综上，满足 $G \\subseteq M$、$N \\subseteq G$ 且 $\\varphi(G) \\subseteq G$，因此 $G \\in \\mathscr{A}$。\n(2) 由 (1) 知 $N \\subseteq G$ 且 $\\varphi(G) \\subseteq G$，所以 $N \\cup \\varphi(G) \\subseteq G$。\n反之，令 $G' = N \\cup \\varphi(G)$。显然 $G' \\subseteq M$ 且 $N \\subseteq G'$。由于 $G' \\subseteq G$，利用导出映射的单调性可得 $\\varphi(G') \\subseteq \\varphi(G) \\subseteq N \\cup \\varphi(G) = G'$，因此 $G' \\in \\mathscr{A}$。\n由 $G = \\bigcap_{P \\in \\mathscr{A}} P$ 知 $G \\subseteq G' = N \\cup \\varphi(G)$。\n结合两方面包含关系，得 $N \\cup \\varphi(G) = G$。",
      "note": "这是从下界集 $N$ 出发在映射 $\\varphi$ 下的最小封闭扩张（归纳闭包）构造。"
    },
    {
      "id": "tbex_ch02_12",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章例2.15（第48页）",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "导出映射",
        "补集",
        "满射条件"
      ],
      "question": "已知对任意映射 $f: X \\to Y$ 及子集 $A, B \\subseteq X$ 均有 $f(A \\setminus B) \\supseteq f(A) \\setminus f(B)$，则由 $f(X \\setminus A) \\supseteq f(X) \\setminus f(A)$ 能否推导出 $f(A^c) \\supseteq (f(A))^c$？（见原书图2.3：图示 $X$ 中含子集 $A$，映射 $f$ 将 $X$ 映入 $Y$，且像集 $f(X)$ 真包含于 $Y$，$Y \\setminus f(X)$ 非空）",
      "answer": "【参考解答】在一般情况下不能成立。\n由 $f(X \\setminus A) \\supseteq f(X) \\setminus f(A)$ 只能得到 $f(A^c) \\supseteq f(X) \\setminus f(A)$，而 $(f(A))^c$ 是在全集 $Y$ 下的补集，即 $(f(A))^c = Y \\setminus f(A)$。\n当 $f$ 不是满射时（如原书图2.3所示，$f(X) \\subsetneq Y$），存在元素 $y \\in Y \\setminus f(X)$。由于 $y \\notin f(X)$，必然 $y \\notin f(A)$ 且 $y \\notin f(A^c)$，于是 $y \\in Y \\setminus f(A) = (f(A))^c$，但 $y \\notin f(A^c)$，因此 $f(A^c) \\supseteq (f(A))^c$ 不成立。\n只有当 $f$ 是满射（即 $f(X) = Y$）时，才有 $f(A^c) \\supseteq Y \\setminus f(A) = (f(A))^c$。",
      "note": "易错点：将 $f(X) \\setminus f(A)$ 误等同于 $Y \\setminus f(A)$，忽略了补集依赖各自所在的全集 $X$ 与 $Y$。"
    },
    {
      "id": "tbex_ch02_13",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章例2.17（第50页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "映射的合成",
        "单射",
        "满射"
      ],
      "question": "设 $f: X \\to Y$，$g: Y \\to Z$，$g \\circ f$ 是满射。若 $g$ 是单射，试证：$f$ 是满射。",
      "answer": "对任意 $y \\in Y$，有 $g(y) \\in Z$。因为 $g \\circ f: X \\to Z$ 是满射，所以存在 $x \\in X$ 使得 $(g \\circ f)(x) = g(y)$，即 $g(f(x)) = g(y)$。\n又因为 $g$ 是单射，由 $g(f(x)) = g(y)$ 可得 $f(x) = y$。\n由 $y \\in Y$ 的任意性可知，$f$ 是满射。",
      "note": "经典高频考题。通常仅由 $g \\circ f$ 满只能推出 $g$ 满，加上 $g$ 单的条件后才可推出 $f$ 满。"
    },
    {
      "id": "tbex_ch02_14",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章例2.19（第55页）",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "置换",
        "循环置换分解"
      ],
      "question": "将置换 $\\sigma = \\begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 & 10 \\\\ 3 & 4 & 5 & 6 & 7 & 2 & 1 & 9 & 8 & 10 \\end{pmatrix}$ 分解成无共同数字的循环置换的乘积。",
      "answer": "从 $1$ 开始追踪像的轨迹：$1 \\mapsto 3 \\mapsto 5 \\mapsto 7 \\mapsto 1$，得循环 $(1357)$；\n从剩余最小元 $2$ 开始：$2 \\mapsto 4 \\mapsto 6 \\mapsto 2$，得循环 $(246)$；\n从剩余最小元 $8$ 开始：$8 \\mapsto 9 \\mapsto 8$，得循环 $(89)$；\n$10 \\mapsto 10$ 为 $1$-循环 $(10)$。\n因此\n$$\\sigma = (1357)(246)(89)(10)$$",
      "note": ""
    },
    {
      "id": "tbex_ch02_15",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章例2.20（第55页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "奇置换",
        "偶置换",
        "双射证明"
      ],
      "question": "证明：$n$ 次奇置换的个数等于 $n$ 次偶置换的个数，都等于 $n!/2$（$n \\ge 2$）。",
      "answer": "设 $S_n$ 中的奇置换之集为 $A$，偶置换之集为 $B$，则 $S_n = A \\cup B$ 且 $A \\cap B = \\varnothing$，所以 $|S_n| = |A \\cup B| = |A| + |B| = n!$。\n取任一奇置换 $\\sigma \\in A$（当 $n \\ge 2$ 时可取一个对换）。利用 $\\sigma$ 将 $A$ 变换为 $\\sigma A = \\{\\sigma \\tau \\mid \\tau \\in A\\}$。因为奇置换与奇置换的乘积是偶置换，所以 $\\sigma A \\subseteq B$；又若 $\\tau, \\tau' \\in A$ 且 $\\sigma \\tau = \\sigma \\tau'$，两边左乘 $\\sigma^{-1}$ 得 $\\tau = \\tau'$，说明 $\\sigma A$ 中不会出现重复元素，因此 $|A| = |\\sigma A| \\le |B|$。\n同理，利用 $\\sigma$ 将 $B$ 变换为 $\\sigma B = \\{\\sigma \\tau \\mid \\tau \\in B\\} \\subseteq A$，由消去律可得 $|B| = |\\sigma B| \\le |A|$。\n综上，$|A| = |B| = \\frac{n!}{2}$。",
      "note": ""
    },
    {
      "id": "tbex_ch02_16",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章例2.21（第55-56页）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "偶置换",
        "3-循环置换",
        "置换分解"
      ],
      "question": "试证明：任何偶置换均可分解为 $3$-循环置换的乘积。",
      "answer": "任何偶置换均可分解为偶数个对换的乘积。由于可以两两配对，只需证明任意两个对换的乘积均可表示为 $3$-循环置换的乘积即可。设 $a, b, c, d$ 为互不相同的元素，在置换从左向右复合的约定下，直接验证下列三式均成立：\n1. $(ab)(ac) = (abc)$；\n2. $(ab)(ab) = (abc)(cba)$；\n3. $(ab)(cd) = (ab)(bc)(bc)(cd) = (acb)(bdc)$。\n由此可见，任意两个对换的乘积都可化为 $1$ 个或 $2$ 个 $3$-循环置换的乘积，故任何偶置换均可分解为 $3$-循环置换的乘积。",
      "note": "本教材置换乘积采用从左向右复合（即 $(\\alpha\\beta)(i) = \\beta(\\alpha(i))$），故 $(ab)(ac) = (abc)$；若采用从右向左复合，则 $(ab)(ac) = (acb)$，结论同样成立。"
    },
    {
      "id": "tbex_ch02_17",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章2.9习题选解例2.24（第61页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "导出映射",
        "像与逆像",
        "集合相等证明"
      ],
      "question": "设 $f: X \\to Y$，$A \\subseteq X$，$B \\subseteq Y$。证明：$f(f^{-1}(B) \\cap A) = B \\cap f(A)$。",
      "answer": "按集合相等的定义证明互相包含。\n1. 设 $y \\in f(f^{-1}(B) \\cap A)$，则存在 $x \\in f^{-1}(B) \\cap A$ 使得 $f(x) = y$。于是 $x \\in A$ 且 $x \\in f^{-1}(B)$，故 $y = f(x) \\in f(A)$ 且 $y = f(x) \\in B$，即 $y \\in B \\cap f(A)$。所以 $f(f^{-1}(B) \\cap A) \\subseteq B \\cap f(A)$。\n2. 反之，设 $y \\in B \\cap f(A)$，则 $y \\in B$ 且 $y \\in f(A)$。于是存在 $x \\in A$ 使得 $f(x) = y$，又由 $f(x) = y \\in B$ 知 $x \\in f^{-1}(B)$，从而 $x \\in f^{-1}(B) \\cap A$。因此 $y = f(x) \\in f(f^{-1}(B) \\cap A)$。所以 $B \\cap f(A) \\subseteq f(f^{-1}(B) \\cap A)$。\n综上，$f(f^{-1}(B) \\cap A) = B \\cap f(A)$。",
      "note": ""
    },
    {
      "id": "tbex_ch02_18",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章2.9习题选解例2.25（第64页）",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "有穷自动机",
        "状态转移函数",
        "映射建模"
      ],
      "question": "令 $\\Sigma = \\{0, 1\\}$，$L = \\{x \\mid x \\in \\Sigma^*,\\; x \\text{ 中 } 0 \\text{ 的个数为偶数},\\; 1 \\text{ 的个数也为偶数}\\}$。试构造一个有穷自动机 $M$，使 $L(M) = L$。",
      "answer": "引入 $4$ 个状态组成状态集合 $Q = \\{q_{00}, q_{01}, q_{10}, q_{11}\\}$，其含义如下：\n- $q_{00}$：$M$ 读入了偶数个 $0$ 和偶数个 $1$（既是初始状态 $q_0 = q_{00}$，也是唯一的终止状态，即 $F = \\{q_{00}\\}$）；\n- $q_{01}$：$M$ 读入了偶数个 $0$ 和奇数个 $1$；\n- $q_{10}$：$M$ 读入了奇数个 $0$ 和偶数个 $1$；\n- $q_{11}$：$M$ 读入了奇数个 $0$ 和奇数个 $1$。\n状态转移函数 $\\delta: Q \\times \\Sigma \\to Q$ 定义为（见原书图2.9的四状态转移图）：\n- $\\delta(q_{00}, 0) = q_{10},\\; \\delta(q_{00}, 1) = q_{01}$；\n- $\\delta(q_{01}, 0) = q_{11},\\; \\delta(q_{01}, 1) = q_{00}$；\n- $\\delta(q_{10}, 0) = q_{00},\\; \\delta(q_{10}, 1) = q_{11}$；\n- $\\delta(q_{11}, 0) = q_{01},\\; \\delta(q_{11}, 1) = q_{10}$。\n由此构造的有穷自动机 $M = (Q, \\{0, 1\\}, \\delta, q_{00}, \\{q_{00}\\})$ 所接受的语言正好是 $L$。",
      "note": ""
    },
    {
      "id": "tbex_ch02_19",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章2.9习题选解例2.26（第64页）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "极值原理",
        "集合划分",
        "映射建模"
      ],
      "question": "若有一些人组成的团体 $S$（$|S| < \\infty$），试证：可以把 $S$ 分为两组，使得每个人在其所在的组中的朋友数至多是他在团体 $S$ 中的朋友数的一半。",
      "answer": "对 $S$ 的任一 $2$-划分 $\\{A, A^c\\}$，令映射 $f$ 定义为\n$$f(A, A^c) = |\\{(a, b) \\mid (a, b) \\in A \\times A^c \\text{ 且 } a \\text{ 与 } b \\text{ 互为朋友}\\}|$$\n由于 $|S| < \\infty$，所以 $S$ 的 $2$-划分的数目是有穷的，于是存在 $S$ 的一个 $2$-划分 $(B, B^c)$ 使 $f(B, B^c)$ 取得最大值。我们断言 $\\{B, B^c\\}$ 即为所求。\n实际上，对任意 $a \\in S$，若 $a \\in B$（$a \\in B^c$ 时同理），设 $a$ 在 $B$ 中的朋友数 $d$ 大于 $a$ 在 $B^c$ 中的朋友数 $d'$，则把 $a$ 调到 $B^c$ 中得分组 $B \\setminus \\{a\\}$ 与 $B^c \\cup \\{a\\}$，分别记为 $B'$ 和 $B'^c$。于是\n$$f(B', B'^c) = f(B, B^c) + (d - d') > f(B, B^c)$$\n这与 $f(B, B^c)$ 为最大值的假设相矛盾。故对每个人均有 $d \\le d'$，即 $d \\le \\frac{d + d'}{2}$，证毕。",
      "note": "对应第1章例1.32的映射与极端原理重证（即图论中的最大割构造）。"
    },
    {
      "id": "tbex_ch02_20",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章2.9习题选解例2.27（第64-65页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "前缀和",
        "整除性"
      ],
      "question": "有 $m$ 个整数 $a_1, a_2, \\cdots, a_m$，试证：存在整数 $k, l$（$0 \\le k < l \\le m$），使得 $m \\mid (a_{k+1} + \\cdots + a_l)$。",
      "answer": "考虑 $m$ 个前缀和 $s_i = a_1 + a_2 + \\cdots + a_i$（$i = 1, 2, \\cdots, m$）。\n若存在某个 $i \\in \\{1, 2, \\cdots, m\\}$ 使 $m \\mid s_i$，则令 $k = 0, l = i$，结论即成立。\n否则，对任意 $i \\in \\{1, 2, \\cdots, m\\}$ 均有 $m \\nmid s_i$，于是可令 $s_i = m q_i + r_i$，其中 $1 \\le r_i \\le m-1$。\n这样我们得到了 $m$ 个余数 $r_1, r_2, \\cdots, r_m$，而 $1$ 至 $m-1$ 只有 $m-1$ 个整数。根据抽屉原理，必存在两个余数相等，不妨设 $r_i = r_j$（$1 \\le i < j \\le m$）。则 $s_i = m q_i + r_i$ 且 $s_j = m q_j + r_j$，两式相减可得\n$$a_{i+1} + \\cdots + a_j = s_j - s_i = m(q_j - q_i)$$\n因此 $m \\mid (a_{i+1} + \\cdots + a_j)$，令 $k = i, l = j$，结论即成立。",
      "note": "极经典的高频证明题，核心技巧是构造前缀和并对 $m$ 取余。"
    },
    {
      "id": "tbex_ch02_21",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章2.9习题选解例2.28（第65页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "奇偶性",
        "反证法"
      ],
      "question": "设 $a_1, a_2, \\cdots, a_n$ 为 $1, 2, \\cdots, n$ 的一个排列。如果 $n$ 是奇数且 $(a_1 - 1)(a_2 - 2)\\cdots(a_n - n) \\neq 0$，试证：$(a_1 - 1)(a_2 - 2)\\cdots(a_n - n)$ 为偶数。",
      "answer": "【证明方法一（抽屉原理）】当 $n$ 为奇数时，$1, 2, \\cdots, n$ 中有 $\\frac{n-1}{2}$ 个偶数和 $\\frac{n+1}{2}$ 个奇数，奇数的个数比偶数的个数多一个。于是，$a_1, a_2, \\cdots, a_n, 1, 2, \\cdots, n$ 这 $2n$ 个数中恰有 $n+1$ 个奇数。然而乘积中只有 $n$ 个因子（$n$ 个盒子），先把 $a_1, a_2, \\cdots, a_n$ 依次放入 $n$ 个盒子中，然后把 $1, 2, \\cdots, n$ 依次放入这 $n$ 个盒子中，这就把 $n+1$ 个奇数放入了 $n$ 个盒子中。由抽屉原理，必有一个盒子中的两个数均为奇数，对应的因子 $a_i - i$ 就是偶数，故乘积为偶数。\n\n【证明方法二（反证法）】假设 $(a_1 - 1)(a_2 - 2)\\cdots(a_n - n)$ 为奇数，则对于任意 $i \\in \\{1, 2, \\cdots, n\\}$，$(a_i - i)$ 中的 $a_i$ 与 $i$ 必为一个奇数、一个偶数，这要求 $a_1, \\cdots, a_n$ 与 $1, \\cdots, n$ 中的奇数总个数等于偶数总个数（均为 $n$）。但因为 $n$ 为奇数，$1, 2, \\cdots, n$ 中的奇数个数为 $\\lfloor n/2 \\rfloor + 1$，比偶数个数 $\\lfloor n/2 \\rfloor$ 多一个，矛盾。故乘积为偶数。",
      "note": "注：本题实际上无需 $(a_1 - 1)(a_2 - 2)\\cdots(a_n - n) \\neq 0$ 这一条件（若乘积为 $0$ 则 $0$ 也是偶数）。"
    },
    {
      "id": "tbex_ch02_22",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章2.9习题选解例2.29（第65页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "互补分组",
        "同余"
      ],
      "question": "证明：在 $52$ 个整数中，必有两个整数其和或差能被 $100$ 整除。",
      "answer": "设这 $52$ 个整数为 $a_1, a_2, \\cdots, a_{52}$，它们被 $100$ 除后的余数分别为 $r_1, r_2, \\cdots, r_{52}$，满足 $0 \\le r_i \\le 99$。将这 $100$ 种余数分为如下 $51$ 组（每组是一个抽屉）：\n$$\\{0\\},\\; \\{1, 99\\},\\; \\{2, 98\\},\\; \\cdots,\\; \\{49, 51\\},\\; \\{50\\}$$\n将 $r_1, r_2, \\cdots, r_{52}$ 按各自所属组别装入这些抽屉中。由抽屉原理，$r_1, r_2, \\cdots, r_{52}$ 中至少有两个余数 $r_i$ 和 $r_j$（$i \\neq j$）落入同一个抽屉中：\n- 如果 $r_i = r_j$，则 $100 \\mid (a_i - a_j)$；\n- 如果 $r_i \\neq r_j$，则必有 $r_i + r_j = 100$，故 $100 \\mid (a_i + a_j)$。\n综上，必有两个整数其和或差能被 $100$ 整除。",
      "note": ""
    },
    {
      "id": "tbex_ch02_23",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章2.9习题选解例2.30（第65-66页）",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "抽屉原理",
        "面积法",
        "圆环覆盖"
      ],
      "question": "在一个半径为 $16$ 的圆内任意放入 $650$ 个点。给你一个形似垫圈的圆环，此圆环的外半径为 $3$，内半径为 $2$（见原书图2.10）。现在要求用这个垫圈盖住这 $650$ 个点中的至少 $10$ 点，这可能做到吗？证明你的结论。",
      "answer": "可能。\n如原书图2.11所示，设想在给定的 $650$ 个点上各放置一个该规格的垫圈，使垫圈的中心与该点重合。因为所有点都在半径为 $16$ 的圆内，且垫圈外半径为 $3$，所以全部 $650$ 个垫圈都落在同心且半径为 $16 + 3 = 19$ 的大圆内。\n每个垫圈的面积为 $(3^2 - 2^2)\\pi = 5\\pi$，故这 $650$ 个垫圈所覆盖的总面积之和为 $5\\pi \\times 650 = 3250\\pi$。\n由于半径为 $19$ 的大圆面积的 $9$ 倍为 $19^2\\pi \\times 9 = 3249\\pi < 3250\\pi$，因此由面积形式的抽屉原理可知，大圆中必存在某个点 $p$ 被至少 $10$ 个垫圈同时盖住（即 $p$ 到这至少 $10$ 个垫圈中心的距离均在 $[2, 3]$ 之间）。\n于是，以 $p$ 为中心放上一个垫圈，就能盖住原来的至少 $10$ 个点（即上述至少 $10$ 个垫圈的中心）。",
      "note": ""
    },
    {
      "id": "tbex_ch02_24",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章2.9习题选解例2.31（第66-67页）",
      "q_type": "构造题",
      "importance": 1,
      "tags": [
        "称量问题",
        "奇偶性",
        "线性方程组"
      ],
      "question": "若有珍珠 $4$ 颗，其中有真有假。真珍珠重量相同且为 $p$，假珍珠重量相同且为 $q$（$p > q$）。用秤（而不是天平）仅称量 $3$ 次查出真假，应该怎么做？",
      "answer": "先用 ①, ②, ③, ④ 为 $4$ 颗珍珠编号（亦代表其重量），依次进行如下 $3$ 次称量，记录测得的总重 $a_1, b_1, c_1$：\n$$\\text{①} + \\text{②} = a_1, \\qquad \\text{①} + \\text{③} = b_1, \\qquad \\text{②} + \\text{③} + \\text{④} = c_1$$\n将每颗珍珠的真假转换为 $0$-$1$ 变量（以真假珍珠重量之差作参照）：令\n$$x = \\frac{\\text{①}-q}{p-q},\\quad y = \\frac{\\text{②}-q}{p-q},\\quad z = \\frac{\\text{③}-q}{p-q},\\quad w = \\frac{\\text{④}-q}{p-q} \\in \\{0, 1\\}$$\n其中 $1$ 表示真珍珠，$0$ 表示假珍珠；并记已知整数为\n$$a = \\frac{a_1 - 2q}{p-q},\\quad b = \\frac{b_1 - 2q}{p-q},\\quad c = \\frac{c_1 - 3q}{p-q}$$\n（其中 $a, b \\in \\{0,1,2\\}$，$c \\in \\{0,1,2,3\\}$）。于是有方程组\n$$x + y = a, \\qquad x + z = b, \\qquad y + z + w = c$$\n三式相加得\n$$2(x + y + z) + w = a + b + c$$\n因为 $2(x + y + z)$ 为偶数且 $w \\in \\{0, 1\\}$，所以若 $a + b + c$ 为偶数，则 $w = 0$；若 $a + b + c$ 为奇数，则 $w = 1$。\n确定 $w$ 后，由 $y + z = c - w$、$x + y = a$、$x + z = b$ 可依次唯一解出 $x = \\frac{a + b - (c - w)}{2}$，$y = a - x$，$z = b - x$。最后在 $x, y, z, w$ 中值为 $1$ 的对应真珍珠，为 $0$ 的对应假珍珠。",
      "note": ""
    },
    {
      "id": "tbex_ch02_25",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章2.9习题选解例2.32（第67页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "左逆映射",
        "右逆映射",
        "可逆映射"
      ],
      "question": "设 $f: X \\to Y$，回答下面的问题并证明你的结论：\n(1) 如果存在唯一的 $g: Y \\to X$ 使 $g \\circ f = I_X$，那么 $f$ 是否可逆？\n(2) 如果存在唯一的 $g: Y \\to X$ 使 $f \\circ g = I_Y$，那么 $f$ 是否可逆？",
      "answer": "(1) $f$ 不一定可逆。\n当 $|X| = 1$ 时，$f$ 不一定可逆：例如 $X = \\{x_1\\},\\; Y = \\{y_1, y_2\\},\\; f(x_1) = y_1$ 时，只能存在唯一的 $g: Y \\to X$（即 $g(y_1) = g(y_2) = x_1$）使 $g \\circ f = I_X$，但此时 $f$ 不可逆；而当 $X = \\{x_1\\},\\; Y = \\{y_1\\},\\; f(x_1) = y_1$ 时，同样只有唯一的 $g$ 使 $g \\circ f = I_X$，但此时 $f$ 可逆。\n当 $|X| \\ge 2$ 时，$f$ 一定可逆，证明如下：因为 $g \\circ f = I_X$ 是双射，所以 $f$ 是单射。如果 $f$ 不可逆，则 $f$ 不是满射，故存在 $y_0 \\in Y$ 使对任意 $x \\in X$ 有 $f(x) \\neq y_0$，于是 $Y \\setminus f(X) \\neq \\varnothing$。因为 $|X| \\ge 2$，对任意 $z \\in Y \\setminus f(X)$ 可构造不同于 $g(z)$ 的像，令 $h: Y \\to X$ 满足：对所有 $y \\in f(X)$ 取 $h(y) = g(y)$，对所有 $z \\in Y \\setminus f(X)$ 取 $h(z) \\neq g(z)$。则 $h \\neq g$，且对任意 $x \\in X$ 有 $h(f(x)) = g(f(x)) = x$（即 $h \\circ f = I_X$），这与存在唯一的 $g: Y \\to X$ 使 $g \\circ f = I_X$ 相矛盾。因此 $f$ 是满射从而是双射，故 $f$ 可逆。\n\n(2) $f$ 一定可逆，证明如下：\n因为 $f \\circ g = I_Y$ 是双射，所以 $f$ 是满射。如果 $f$ 不是单射，则存在 $x_1, x_2 \\in X$（$x_1 \\neq x_2$）使得 $f(x_1) = f(x_2) = y_0$。令 $h: Y \\to X$ 满足：对所有 $y \\in Y \\setminus \\{y_0\\}$ 取 $h(y) = g(y)$；对于 $y_0$，若 $g(y_0) = x_1$ 则令 $h(y_0) = x_2$，否则令 $h(y_0) = x_1$。则 $h \\neq g$，且对任意 $y \\in Y$ 均有 $f(h(y)) = y$，即 $f \\circ h = I_Y$，这与存在唯一的 $g: Y \\to X$ 使 $f \\circ g = I_Y$ 相矛盾。因此 $f$ 是单射从而是双射，故 $f$ 可逆。",
      "note": "高频考题，特别注意第(1)问中 $|X|=1$ 的边界反例！"
    },
    {
      "id": "tbex_ch02_26",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章2.9习题选解例2.33（第67-68页）",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "左逆映射",
        "右逆映射",
        "映射计数"
      ],
      "question": "设 $f: X \\to Y$，$|X| = m$，$|Y| = n$。\n(1) 如果 $f$ 是左可逆的，那么 $f$ 有多少个左逆映射？\n(2) 如果 $f$ 是右可逆的，那么 $f$ 有多少个右逆映射？",
      "answer": "(1) 设 $f$ 是左可逆的，则 $f$ 是单射，$f$ 是 $X$ 到 $f(X)$ 的一一对应。因为 $|X| = m$，$|Y| = n$，所以 $m \\le n$ 且 $|f(X)| = m$。\n- 当 $m = n$ 时，$f$ 是双射，只有一个左逆映射 $f^{-1}$；\n- 当 $m < n$ 时，设 $h: Y \\to X$ 为左逆映射。对任意 $y \\in f(X)$，必有 $h(y) = x \\iff f(x) = y$，取值唯一确定；对每个 $y \\in Y \\setminus f(X)$，$h(y)$ 可定义为 $X$ 中的任意一个元素，共有 $|X| = m$ 种取法。由于 $|Y \\setminus f(X)| = n - m$，因此左逆映射 $h$ 共有\n$$|X|^{|Y \\setminus f(X)|} = m^{n-m}$$\n个（当 $m=n$ 时 $m^{n-m} = m^0 = 1$，统一成立）。（附：满足 $g \\circ f = I_X$ 的映射对 $(g, f)$ 共有 $P_n^m \\cdot m^{n-m}$ 个。）\n\n(2) 设 $f$ 是右可逆的，则 $f$ 是满射，即对任意 $y \\in Y$，$f^{-1}(y) \\neq \\varnothing$。要构造右逆映射 $g: Y \\to X$（满足 $f(g(y)) = y$），对每个 $y \\in Y$，必须且只需从 $f^{-1}(y)$ 中任取一个元素作为 $g(y)$，共有 $|f^{-1}(y)|$ 种取法。由乘法法则，这样的右逆映射 $g$ 共有\n$$\\prod_{y \\in Y} |f^{-1}(y)|$$\n个。",
      "note": ""
    },
    {
      "id": "tbex_ch02_27",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章2.9习题选解例2.34（第68页）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "抽屉原理",
        "单射",
        "Erdos-Szekeres定理"
      ],
      "question": "设 $u_1, u_2, \\cdots, u_{mn+1}$ 是一个由两两不相等（原文作“两两不相交”）的整数构成的数列，则必有长至少为 $n+1$ 的递增子序列或长至少为 $m+1$ 的递减子序列。",
      "answer": "令 $A = \\{u_1, u_2, \\cdots, u_{mn+1}\\}$，则 $|A| = mn + 1$。\n对每个 $i = 1, 2, \\cdots, mn+1$，设以 $u_i$ 为首项的最长递增子序列的长度为 $l_i^+$，以 $u_i$ 为首项的最长递减子序列的长度为 $l_i^-$。\n采用反证法。假设题中结论不成立，则对一切 $i = 1, 2, \\cdots, mn+1$ 均有 $1 \\le l_i^+ \\le n$ 且 $1 \\le l_i^- \\le m$。\n定义映射 $\\varphi: A \\to \\{1, 2, \\cdots, n\\} \\times \\{1, 2, \\cdots, m\\}$，使得对任意 $u_i \\in A$ 有 $\\varphi(u_i) = (l_i^+, l_i^-)$。\n下证 $\\varphi$ 是单射：对任意 $u_i, u_j \\in A$ 且 $i < j$（因各元素两两不等，故 $u_i \\neq u_j$）：\n- 如果 $u_i < u_j$，则将 $u_i$ 接在以 $u_j$ 为首项的最长递增子序列之前可得更长的递增子序列，故 $l_i^+ > l_j^+$，于是 $(l_i^+, l_i^-) \\neq (l_j^+, l_j^-)$，即 $\\varphi(u_i) \\neq \\varphi(u_j)$；\n- 如果 $u_i > u_j$，同理有 $l_i^- > l_j^-$，于是 $(l_i^+, l_i^-) \\neq (l_j^+, l_j^-)$，即 $\\varphi(u_i) \\neq \\varphi(u_j)$。\n因此 $\\varphi$ 是单射，从而必有 $|A| \\le |\\{1, \\cdots, n\\} \\times \\{1, \\cdots, m\\}|$，即 $mn + 1 \\le mn$，矛盾。故原命题成立。",
      "note": "经典的 Erdős–Szekeres 定理，这里用映射单射与抽屉原理给出了极简构造性证明。"
    },
    {
      "id": "tbex_ch02_28",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章2.9习题选解例2.35（第68页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "满射",
        "导出映射",
        "充要条件"
      ],
      "question": "设 $f: X \\to Y$。证明：$f$ 是满射当且仅当对任意 $E \\in 2^Y$ 有 $f(f^{-1}(E)) = E$。",
      "answer": "【充分性 $\\Leftarrow$】如果对任意 $E \\in 2^Y$ 有 $f(f^{-1}(E)) = E$，往证 $f$ 是满射。假设 $f$ 不是满射，则存在 $y_0 \\in Y$ 使对任意 $x \\in X$ 均有 $f(x) \\neq y_0$。令 $E = \\{y_0\\}$，则 $f^{-1}(E) = \\varnothing$，从而有 $\\varnothing = f(f^{-1}(E)) = E = \\{y_0\\}$，矛盾。所以 $f$ 是满射。\n\n【必要性 $\\Rightarrow$】对任意 $E \\subseteq Y$，显然有 $f(f^{-1}(E)) \\subseteq E$。反之，设 $y \\in E$，由于 $f$ 是满射，所以存在 $x \\in X$ 使得 $f(x) = y$，从而 $x \\in f^{-1}(E)$ 且 $y = f(x) \\in f(f^{-1}(E))$。因此 $E \\subseteq f(f^{-1}(E))$，故 $f(f^{-1}(E)) = E$。",
      "note": "映射基本性质必考充要条件之一，注意与例2.36成对记忆。"
    },
    {
      "id": "tbex_ch02_29",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章2.9习题选解例2.36（第68页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "单射",
        "导出映射",
        "充要条件"
      ],
      "question": "设 $f: X \\to Y$。证明：$f$ 是单射当且仅当对任意 $F \\in 2^X$ 有 $f^{-1}(f(F)) = F$。",
      "answer": "【充分性 $\\Leftarrow$】采用反证法。假若 $f$ 不是单射，则存在 $x_1, x_2 \\in X$ 且 $x_1 \\neq x_2$ 使得 $f(x_1) = f(x_2)$。令 $F = \\{x_1\\}$，则 $f(F) = f(\\{x_1\\}) = \\{f(x_1)\\}$，于是 $\\{x_1, x_2\\} \\subseteq f^{-1}(f(F))$，因此 $f^{-1}(f(F)) \\neq F$，这与已知对任意 $F \\in 2^X$ 有 $f^{-1}(f(F)) = F$ 矛盾。故 $f$ 是单射。\n\n【必要性 $\\Rightarrow$】对任意 $F \\subseteq X$，显然有 $F \\subseteq f^{-1}(f(F))$。反之，若 $x \\in f^{-1}(f(F))$，则 $f(x) \\in f(F)$，故存在 $x' \\in F$ 使得 $f(x) = f(x')$；因为 $f$ 是单射，所以 $x = x' \\in F$，从而 $f^{-1}(f(F)) \\subseteq F$。综上，$f^{-1}(f(F)) = F$。",
      "note": ""
    },
    {
      "id": "tbex_ch02_30",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第2章2.9习题选解例2.37（第68页）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "双射",
        "可逆映射",
        "反证法",
        "恒等映射"
      ],
      "question": "设 $a_1 < a_2 < \\cdots < a_n$ 是 $n$ 个实数，$A = \\{a_1, \\cdots, a_n\\}$，$\\varphi$ 是 $A$ 到 $A$ 的可逆映射。如果\n$$a_1 + \\varphi(a_1) < a_2 + \\varphi(a_2) < \\cdots < a_n + \\varphi(a_n)$$\n试证：$\\varphi = I_A$。",
      "answer": "假设 $\\varphi(a_1) \\neq a_1$。因为 $\\varphi$ 是可逆的（即 $A$ 到 $A$ 的一一对应），所以必存在 $j > 1$ 使得 $\\varphi(a_j) = a_1$。\n于是，对任意正整数 $i < j$，由已知条件有 $a_i + \\varphi(a_i) < a_j + \\varphi(a_j)$。又因为 $a_i \\ge a_1$ 且 $\\varphi(a_j) = a_1$，所以\n$$a_1 + \\varphi(a_i) \\le a_i + \\varphi(a_i) < a_j + \\varphi(a_j) = a_j + a_1$$\n故 $\\varphi(a_i) < a_j$，从而 $\\varphi(a_i) = a_k$（其中 $k < j$）。这表明对任意 $i < j$ 均有 $\\varphi(a_i) \\in \\{a_1, a_2, \\cdots, a_{j-1}\\}$。\n（原书指出：此时 $\\varphi$ 限制在 $\\{a_1, \\cdots, a_{j-1}\\}$ 上也是一个一一对应，于是必有某个 $i < j$ 使 $\\varphi(a_i) = a_1$，与 $\\varphi(a_j) = a_1$ 且 $\\varphi$ 为单射矛盾；换言之，$\\{a_1, \\cdots, a_{j-1}\\}$ 中的 $j-1$ 个元素通过单射 $\\varphi$ 映入不包含 $a_1$ 的 $j-2$ 元集合 $\\{a_2, \\cdots, a_{j-1}\\}$ 中，由抽屉原理产生矛盾。）\n因此必有 $\\varphi(a_1) = a_1$。对剩余元素重复上述论证，类似可证 $\\varphi(a_2) = a_2, \\cdots, \\varphi(a_n) = a_n$，即 $\\varphi = I_A$。",
      "note": "原书附注：若 $A$ 为无穷集则命题不真，例如 $A = \\mathbb{Z}$ 且 $\\varphi(n) = n+1$ 时满足严格递增条件但 $\\varphi \\neq I_A$。"
    },
    {
      "id": "tb_ch02_01",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第1题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "可逆映射",
        "单调性",
        "恒等映射"
      ],
      "question": "设 $a_1 < \\cdots < a_n$，$A = \\{a_1, \\dots, a_n\\}$，$\\varphi : A \\to A$ 可逆。若 $a_i + \\varphi(a_i)$ 随 $i$ 严格递增，证明 $\\varphi = I_A$。",
      "answer": "记 $b_i = a_i + \\varphi(a_i)$。两组数 $a_i, b_i$ 都严格递增。乘积和 $\\sum_i b_i x_i$ 在 $x_i$ 为 $a_i$ 的排列时只在 $x_i = a_i$ 处最大，因为任何逆序 $i < j,\\ x_i > x_j$ 交换后都增加 $(b_j - b_i)(x_i - x_j) > 0$。另一方面，$\\sum_i b_i (a_i - \\varphi(a_i)) = \\sum_i (a_i^2 - \\varphi(a_i)^2) = 0$，说明 $\\varphi(a_i)$ 也达到最大值，所以只能等于 $a_i$。",
      "note": ""
    },
    {
      "id": "tb_ch02_02",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "单调子序列",
        "排列组合"
      ],
      "question": "证明由 $mn + 1$ 个互异整数组成的数列，有长至少 $n + 1$ 的严格递增子序列，或长至少 $m + 1$ 的严格递减子序列。",
      "answer": "给第 $i$ 项配对 $(L_i, D_i)$，分别是以该项结尾的最长递增、递减子序列长度。若两种长子序列都不存在，至多有 $nm$ 种配对。对任意 $i < j$，若 $u_i < u_j$ 则 $L_j > L_i$，否则 $D_j > D_i$。所有配对互异，矛盾。",
      "note": ""
    },
    {
      "id": "tb_ch02_03",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第3题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "映射编码",
        "极值原理",
        "二部划分"
      ],
      "question": "用映射证明有限团体可分两组，使每人的组内朋友数至多是其朋友总数的一半，并与例 1.32 的方法对照。",
      "answer": "对每个映射 $f : S \\to \\{0, 1\\}$，把 $f(x)$ 当成组号，将 $f$ 映到跨组友谊对数 $C(f)$。映射的集合有限，选使 $C(f)$ 最大的 $f$。若某人组内朋友更多，改变该人的函数值就增大 $C(f)$，矛盾。映射把分组编码成函数，极值思路也可直接作用在二组划分上。第 1 章第 9 题给出了逐次翻组的过程。",
      "note": ""
    },
    {
      "id": "tb_ch02_04",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "几何划分",
        "等边三角形"
      ],
      "question": "在边长为 $1$ 的等边三角形中，证明任取 $5$ 点有一对距离至多 $1/2$，任取 $10$ 点有一对距离至多 $1/3$。",
      "answer": "把每边分别二等分或三等分，沿平行于各边的线分成 $4$ 个或 $9$ 个小等边三角形。边界上的点任选一个所属小三角形。由抽屉原理，两点必落在同一小三角形内，距离至多为其边长。",
      "note": ""
    },
    {
      "id": "tb_ch02_05",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "前缀和",
        "整除性"
      ],
      "question": "给定 $m$ 个整数 $a_1, \\dots, a_m$，证明存在 $0 \\le k < l \\le m$，使 $a_{k+1} + \\cdots + a_l$ 可被 $m$ 整除。",
      "answer": "令 $s_0 = 0$，$s_j = a_1 + \\cdots + a_j$。$m + 1$ 个前缀和只有 $m$ 种模 $m$ 余数，某两个 $s_k, s_l$ 同余，于是 $m \\mid (s_l - s_k)$。",
      "note": ""
    },
    {
      "id": "tb_ch02_06",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第6题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "同余分类",
        "整除性"
      ],
      "question": "证明 $52$ 个整数中必有两个，其和或差可被 $100$ 整除。",
      "answer": "将余数分成 $\\{0\\}, \\{50\\}, \\{1, 99\\}, \\dots, \\{49, 51\\}$ 共 $51$ 类。同类的两个数，余数相同则差可整除，余数互补则和可整除。",
      "note": ""
    },
    {
      "id": "tb_ch02_07",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第7题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "抽屉原理",
        "奇偶分析",
        "排列"
      ],
      "question": "设 $a_1, \\dots, a_n$ 是 $1, \\dots, n$ 的一个排列，$n$ 为奇数且 $\\prod_{i=1}^n (a_i - i) \\neq 0$。证明该乘积是偶数。",
      "answer": "若所有差值都是奇数，每个奇数位置都要放偶数。奇数位置有 $(n + 1)/2$ 个，偶数只有 $(n - 1)/2$ 个，无法做到。所以至少一个差值是偶数。",
      "note": ""
    },
    {
      "id": "tb_ch02_08",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第8题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "原像",
        "集合差",
        "映射性质"
      ],
      "question": "设 $f : X \\to Y$，$C, D \\subseteq Y$。证明 $f^{-1}(C \\setminus D) = f^{-1}(C) \\setminus f^{-1}(D)$。",
      "answer": "两边都由满足 $f(x) \\in C$ 且 $f(x) \\notin D$ 的 $x \\in X$ 组成。这里 $f^{-1}$ 表示原像，$f$ 无须可逆。",
      "note": ""
    },
    {
      "id": "tb_ch02_09",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第9题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "像集",
        "集合运算",
        "映射性质"
      ],
      "question": "设 $f : X \\to Y$，$A, B \\subseteq X$。证明：（1）$f(A \\cup B) = f(A) \\cup f(B)$；（2）$f(A \\cap B) \\subseteq f(A) \\cap f(B)$；（3）$f(A) \\setminus f(B) \\subseteq f(A \\setminus B)$。",
      "answer": "（1）在 $A \\cup B$ 中有原像，等价于在 $A$ 或 $B$ 中有原像。（2）若一个原像同时在 $A$ 和 $B$，其像当然在两边像集中。（3）若 $y \\in f(A) \\setminus f(B)$，可在 $A$ 中取 $x$ 使 $f(x) = y$。此 $x$ 不可能在 $B$，故 $y \\in f(A \\setminus B)$。",
      "note": ""
    },
    {
      "id": "tb_ch02_10",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第10题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "像与原像",
        "映射性质",
        "集合交"
      ],
      "question": "设 $f : X \\to Y$，$A \\subseteq X, B \\subseteq Y$。证明 $f(f^{-1}(B) \\cap A) = B \\cap f(A)$。",
      "answer": "左边包含的正是能写成 $f(x)$ 且满足 $x \\in A,\\ f(x) \\in B$ 的元素。这等价于同时属于 $f(A)$ 和 $B$。",
      "note": ""
    },
    {
      "id": "tb_ch02_11",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第11题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "满射",
        "像与原像",
        "充要条件"
      ],
      "question": "证明 $f : X \\to Y$ 为满射，当且仅当每个 $E \\subseteq Y$ 都满足 $f(f^{-1}(E)) = E$。",
      "answer": "第 10 题取 $A = X$，得 $f(f^{-1}(E)) = E \\cap f(X)$。满射时即为 $E$。反之取 $E = Y$，便有 $f(X) = Y$。",
      "note": ""
    },
    {
      "id": "tb_ch02_12",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第12题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "单射",
        "像与原像",
        "充要条件"
      ],
      "question": "证明 $f : X \\to Y$ 为单射，当且仅当每个 $F \\subseteq X$ 都满足 $f^{-1}(f(F)) = F$。",
      "answer": "总有 $F \\subseteq f^{-1}(f(F))$。若 $f$ 单射，$f(x) = f(u)$ 且 $u \\in F$ 强制 $x = u \\in F$。反过来，若 $f(x) = f(u)$，在所给等式中取 $F = \\{u\\}$，就有 $x = u$。",
      "note": ""
    },
    {
      "id": "tb_ch02_13",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第13题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "像与原像",
        "映射性质",
        "集合交"
      ],
      "question": "设 $f : A \\to B$。证明对所有 $T \\subseteq B$，$f(f^{-1}(T)) = T \\cap f(A)$。",
      "answer": "$y$ 在左边，等价于存在 $x \\in A$ 使 $f(x) = y \\in T$，这恰好描述右边。",
      "note": ""
    },
    {
      "id": "tb_ch02_14",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第14题",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "映射",
        "真子集",
        "空集"
      ],
      "question": "设 $X$ 无穷，$f : X \\to Y$。证明存在真子集 $E \\subsetneq X$，使 $f(E) \\subseteq E$。",
      "answer": "按原题可取 $E = \\varnothing$。它是 $X$ 的真子集，且 $f(\\varnothing) = \\varnothing$。题目未要求 $E$ 非空，按给定的值域也不能保证非空解，例如取 $X, Y$ 不交且 $Y$ 非空。",
      "note": ""
    },
    {
      "id": "tb_ch02_15",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第15题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "满射",
        "映射合成",
        "右消去律"
      ],
      "question": "设 $X, Y, Z$ 非空，$|Z| \\ge 2$。证明 $f : X \\to Y$ 满射，当且仅当没有两个不同的 $g_1, g_2 : Y \\to Z$ 满足 $g_1 \\circ f = g_2 \\circ f$。",
      "answer": "若 $f$ 满射，可把任意 $y$ 写成 $f(x)$，合成映射相等便推出 $g_1(y) = g_2(y)$。若漏掉 $y_0$，取两个映射在 $y_0$ 取不同值、在其他点一致，则二者与 $f$ 合成后相等。",
      "note": ""
    },
    {
      "id": "tb_ch02_16",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第16题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "单射",
        "映射合成",
        "左消去律"
      ],
      "question": "设 $X, Y, Z$ 非空，$|X| \\ge 2$。证明 $f : X \\to Y$ 单射，当且仅当没有两个不同的 $g_1, g_2 : Z \\to X$ 满足 $f \\circ g_1 = f \\circ g_2$。",
      "answer": "单射时，$f(g_1(z)) = f(g_2(z))$ 逐点推出 $g_1(z) = g_2(z)$。若 $x_1 \\neq x_2$ 同像，让 $g_i$ 恒取 $x_i$。$Z$ 非空，所以两常值映射互异，合成后却相等。",
      "note": ""
    },
    {
      "id": "tb_ch02_17",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第17题",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "左右逆",
        "映射合成",
        "自然数集"
      ],
      "question": "取 $\\mathbb{N} = \\{1, 2, \\dots\\}$。（1）构造 $f \\circ g = I_{\\mathbb{N}}$ 但 $g \\circ f \\neq I_{\\mathbb{N}}$ 的 $f, g : \\mathbb{N} \\to \\mathbb{N}$。（2）交换两个合成式的要求再构造。",
      "answer": "令 $s(n) = n + 1$，$t(n) = \\max(1, n - 1)$。有 $t(s(n)) = n$，而 $s(t(1)) = 2$。（1）取 $(f, g) = (t, s)$。（2）取 $(f, g) = (s, t)$。",
      "note": ""
    },
    {
      "id": "tb_ch02_18",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第18题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "左逆",
        "右逆",
        "可逆映射"
      ],
      "question": "若 $f : X \\to Y$（1）有唯一左逆，（2）有唯一右逆，分别问 $f$ 是否可逆。",
      "answer": "（1）未必。取 $X = \\{0\\},\\ Y = \\{0, 1\\},\\ f(0) = 0$，唯一的 $Y \\to X$ 映射是左逆，但 $f$ 不满射。（2）是。右逆存在说明 $f$ 满射。若某个 $y$ 有两个原像，把右逆在这一个 $y$ 上改取另一个原像，即得第二个右逆。所以 $f$ 也单射。",
      "note": "注意区分有限与一般集合，唯一右逆在一般集合下即可推出可逆。"
    },
    {
      "id": "tb_ch02_19",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第19题",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "左逆计数",
        "右逆计数",
        "有限集映射"
      ],
      "question": "设 $|X| = m,\\ |Y| = n$。若 $f : X \\to Y$ 左可逆或右可逆，分别求左逆或右逆映射数。",
      "answer": "左可逆时，$f(X)$ 上的左逆值由 $g(f(x)) = x$ 唯一决定，余下 $n - m$ 点各有 $m$ 种取值，共 $m^{n-m}$ 个。右可逆时，每个 $y$ 可独立选任一原像，共 $\\prod_{y \\in Y} |f^{-1}(\\{y\\})|$ 个，通常与各原像集的大小有关。空乘积及 $0^0$ 在这里按 $1$ 计。",
      "note": ""
    },
    {
      "id": "tb_ch02_20",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第20题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "置换",
        "共轭置换",
        "循环置换"
      ],
      "question": "设 $\\sigma$ 是置换。按书中的右作用记法，证明 $\\sigma^{-1}(i_1 \\cdots i_r)\\sigma = (i_1\\sigma \\cdots i_r\\sigma)$。",
      "answer": "从左往右作用时，$i_j\\sigma$ 先被 $\\sigma^{-1}$ 送回 $i_j$，再被循环送到 $i_{j+1}$，最后到 $i_{j+1}\\sigma$，下标按模 $r$ 循环。其他元素在这一合成下不动。",
      "note": ""
    },
    {
      "id": "tb_ch02_21",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第2章习题第21题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "第一类斯特林数",
        "置换循环分解",
        "生成多项式"
      ],
      "question": "令 $S(n, k)$ 为 $n$ 个元素的排列中恰有 $k$ 个循环（含单点循环）的置换数。证明 $\\sum_{k=1}^n S(n, k) x^k = x(x + 1)\\cdots(x + n - 1)$。",
      "answer": "加入元素 $n$ 时，它要么单独成环，要么插到原来 $n - 1$ 个元素中的某一个之后。第一种令循环数加 $1$，第二种有 $n - 1$ 个位置且循环数不变。生成多项式每次乘 $(x + n - 1)$，从 $n = 1$ 时的 $x$ 开始即得。",
      "note": ""
    },
    {
      "id": "ppt_ch02_01",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT例2.8",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "同余",
        "整除"
      ],
      "question": "证明：任意 $5$ 个不同的整数中必有 $3$ 个整数，其和是 $3$ 的倍数。（PPT提示：设 $x_i = 3q_i + r_i$，$r_i = k$ 时令 $x_i \\in A_k$，$k = 0, 1, 2$。）",
      "answer": "【参考解答】\n设这 $5$ 个整数为 $x_1, x_2, x_3, x_4, x_5$。由带余除法，每个 $x_i$ 可唯一表为 $x_i = 3q_i + r_i$，其中 $r_i \\in \\{0, 1, 2\\}$。按余数 $k = 0, 1, 2$ 将这 $5$ 个整数放入 $3$ 个抽屉 $A_0, A_1, A_2$ 中（$r_i = k$ 时令 $x_i \\in A_k$）。\n\n分两种情况讨论：\n1. 若 $A_0, A_1, A_2$ 均非空，即每个抽屉至少有 $1$ 个数，则从 $A_0, A_1, A_2$ 中各取 $1$ 个数（余数分别为 $0, 1, 2$），其和除以 $3$ 的余数为 $0 + 1 + 2 = 3 \\equiv 0 \\pmod 3$，即和为 $3$ 的倍数；\n2. 若 $A_0, A_1, A_2$ 中至少有一个为空集，则 $5$ 个数全部落入至多 $2$ 个非空抽屉中。由抽屉原理，至少有一个抽屉 $A_k$ 包含 $\\lceil 5/2 \\rceil = 3$ 个数。从该抽屉中任取 $3$ 个数，它们模 $3$ 余数相同，其和为 $3k \\equiv 0 \\pmod 3$，也是 $3$ 的倍数。\n\n综上，必有 $3$ 个整数之和是 $3$ 的倍数。",
      "note": "即使不要求 $5$ 个整数互不相同，结论也成立。"
    },
    {
      "id": "ppt_ch02_02",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT例2.9",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "整点",
        "奇偶性"
      ],
      "question": "证明：平面上任意 $5$ 个整点（横、纵坐标均为整数的点）中，必有两个点，连接此二点的线段的中点也必为整点。",
      "answer": "【参考解答】\n任一整点 $P = (x, y)$ 的两个坐标的奇偶性只有 $4$ 种可能组合：\n$$(\\text{奇}, \\text{奇}),\\quad (\\text{奇}, \\text{偶}),\\quad (\\text{偶}, \\text{奇}),\\quad (\\text{偶}, \\text{偶}).$$\n将这 $4$ 种奇偶性组合看作 $4$ 个抽屉。今有 $5$ 个整点放入这 $4$ 个抽屉，由抽屉原理，必有至少 $2$ 个整点 $P_1(x_1, y_1)$ 和 $P_2(x_2, y_2)$ 落入同一个抽屉，即 $x_1$ 与 $x_2$ 同奇偶，且 $y_1$ 与 $y_2$ 同奇偶。\n\n因此 $x_1 + x_2$ 与 $y_1 + y_2$ 均为偶数，从而线段 $P_1P_2$ 的中点\n$$M\\left(\\frac{x_1 + x_2}{2},\\; \\frac{y_1 + y_2}{2}\\right)$$\n的横、纵坐标均为整数，即中点 $M$ 必为整点。",
      "note": "拓展：在三维空间中，需任取 $2^3 + 1 = 9$ 个整点才能保证必有两点中点为整点。"
    },
    {
      "id": "ppt_ch02_03",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT例2.10",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "几何分割",
        "距离上界"
      ],
      "question": "证明：将 $5$ 个点放在边长为 $1$ 的正方形中（含边界），必有两点间的距离小于等于 $\\frac{\\sqrt{2}}{2}$。",
      "answer": "【参考解答】\n将边长为 $1$ 的正方形用两条中位线等分成 $4$ 个边长为 $\\frac{1}{2}$ 的小正方形（含边界，或将公共边界归入其中之一即可），把这 $4$ 个小正方形作为 $4$ 个抽屉。\n\n将 $5$ 个点放入这 $4$ 个抽屉中，由抽屉原理，必有至少 $2$ 个点落入同一个边长为 $\\frac{1}{2}$ 的小正方形中（含边界）。\n\n在边长为 $\\frac{1}{2}$ 的正方形内（含边界）任意两点之间的最大距离不超过其对角线长度：\n$$d_{\\max} = \\sqrt{\\left(\\frac{1}{2}\\right)^2 + \\left(\\frac{1}{2}\\right)^2} = \\frac{\\sqrt{2}}{2}.$$\n因此，必有两点间的距离小于等于 $\\frac{\\sqrt{2}}{2}$。",
      "note": ""
    },
    {
      "id": "ppt_ch02_04",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT例2.11",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "整除",
        "奇数部分分解"
      ],
      "question": "证明：从 $1, 2, \\dots, 2n$ 中任取 $n+1$ 个数 $a_1, a_2, \\dots, a_{n+1}$，则存在 $a_i, a_j$（$i \\neq j$）使得 $a_i \\mid a_j$ 或 $a_j \\mid a_i$。",
      "answer": "【参考解答】\n对任意正整数 $m \\in \\{1, 2, \\dots, 2n\\}$，均可唯一分解为 $2$ 的幂与一个奇数的乘积：\n$$m = 2^{k} \\cdot q,$$\n其中 $k \\ge 0$ 为整数，$q$ 为奇数且 $1 \\le q \\le 2n - 1$。\n\n由于在 $1, 2, \\dots, 2n$ 范围内共有 $n$ 个正奇数（即 $1, 3, 5, \\dots, 2n-1$），将这 $n$ 个奇数看作 $n$ 个抽屉。对取出的 $n+1$ 个数，按其分解式中的奇数因子 $q$ 放入对应的抽屉。\n\n由抽屉原理，必有某两个不同的数 $a_i, a_j$ 落入同一个抽屉，即它们具有相同的奇数因子 $q$，可写为：\n$$a_i = 2^{k_1} q, \\quad a_j = 2^{k_2} q \\quad (k_1 \\neq k_2).$$\n若 $k_1 < k_2$，则 $a_i \\mid a_j$；若 $k_1 > k_2$，则 $a_j \\mid a_i$。",
      "note": "非常经典的“提出 $2$ 的最高次幂构造抽屉”技巧；若只取 $n$ 个数，例如取 $\\{n+1, n+2, \\dots, 2n\\}$，则不存在整除关系。"
    },
    {
      "id": "ppt_ch02_05",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT例2.12",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "Ramsey理论",
        "图论原型"
      ],
      "question": "试证明：任何 $6$ 个人中，或有 $3$ 个人互相认识，或有 $3$ 个人互相不认识。（假定“认识”是相互的。）",
      "answer": "【参考解答】\n任选这 $6$ 个人中的某一人记为 $A$。其余 $5$ 个人关于 $A$ 的关系只有两种：“与 $A$ 认识”或“与 $A$ 不认识”，将其看作 $2$ 个抽屉。\n\n由抽屉原理，$5$ 个人放入 $2$ 个抽屉中，必有至少 $\\lceil 5/2 \\rceil = 3$ 个人落入同一个抽屉。不妨设为 $B, C, D$ 三人，分两种情况：\n1. **情况 1：$B, C, D$ 都与 $A$ 认识。**\n   - 若 $B, C, D$ 中有某两人互相认识（不妨设为 $B$ 与 $C$），则 $A, B, C$ 这 $3$ 个人互相认识；\n   - 若 $B, C, D$ 中任意两人都不认识，则 $B, C, D$ 这 $3$ 个人互相不认识。\n2. **情况 2：$B, C, D$ 都与 $A$ 不认识。**\n   - 若 $B, C, D$ 中有某两人互相不认识（不妨设为 $B$ 与 $C$），则 $A, B, C$ 这 $3$ 个人互相不认识；\n   - 若 $B, C, D$ 中任意两人都认识，则 $B, C, D$ 这 $3$ 个人互相认识。\n\n综上，无论哪种情况，都必有 $3$ 个人互相认识或 $3$ 个人互相不认识。",
      "note": "这是组合数学 Ramsey 定理的最小非平凡特例 $R(3, 3) = 6$，第 6 章图论中还将再次遇到（对 $K_6$ 的边红蓝二染色必出现同色三角形）。"
    },
    {
      "id": "ppt_ch02_06",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT例2.13",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "棋盘染色",
        "不变量"
      ],
      "question": "一个 $8 \\times 8$ 的网格去掉了右上角和左下角的方格，问能否用 $31$ 个 $1 \\times 2$ 的骨牌盖住？（原PPT第15页附图：对 $8 \\times 8$ 棋盘按行、列奇偶交替标为 $1$ 和 $0$，其中左上角为 $1$，右上角与左下角均为 $0$。）",
      "answer": "【参考解答】\n**不能**。\n\n证明：将 $8 \\times 8$ 棋盘黑白相间染色（如第 $i$ 行第 $j$ 列格子的颜色标号为 $(i + j + 1) \\bmod 2$，即原图中交替标为 $1$ 与 $0$）。\n- 完整 $8 \\times 8$ 棋盘共有 $32$ 个 $1$-格与 $32$ 个 $0$-格；\n- 右上角（第 $1$ 行第 $8$ 列）和左下角（第 $8$ 行第 $1$ 列）均标为 $0$，去掉这两个方格后，剩余 $62$ 个方格中共有 $32$ 个 $1$-格与 $30$ 个 $0$-格；\n- 另一方面，每个 $1 \\times 2$ 的骨牌放置到棋盘上时，必然恰好覆盖 $1$ 个 $1$-格和 $1$ 个 $0$-格。因此，$31$ 个骨牌覆盖的区域必须包含恰好 $31$ 个 $1$-格和 $31$ 个 $0$-格，与剩余格子数（$32$ 个 $1$-格、$30$ 个 $0$-格）矛盾（亦可看作把 $32$ 个 $1$-格对应的骨牌位置作为抽屉或直接比对奇偶染色数量）。\n\n故无法用 $31$ 个 $1 \\times 2$ 的骨牌盖住。",
      "note": "经典棋盘染色不变量问题。"
    },
    {
      "id": "ppt_ch02_07",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT例2.16",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "映射合成",
        "复合函数"
      ],
      "question": "设集合 $X = \\{1, 2, 3\\}$，$Y = \\{a, b, c\\}$，$Z = \\{x, y, z\\}$。已知映射 $f: X \\to Y$ 与 $g: Y \\to Z$ 的对应关系如下（见原PPT第22页箭头图）：\n- $f(1) = a,\\; f(2) = a,\\; f(3) = c$；\n- $g(a) = y,\\; g(b) = x,\\; g(c) = z$。\n求合成映射 $g \\circ f$。",
      "answer": "【参考解答】\n由合成映射定义 $(g \\circ f)(u) = g(f(u))$（$u \\in X$），逐点计算：\n- $(g \\circ f)(1) = g(f(1)) = g(a) = y$；\n- $(g \\circ f)(2) = g(f(2)) = g(a) = y$；\n- $(g \\circ f)(3) = g(f(3)) = g(c) = z$。\n\n即合成映射 $g \\circ f: X \\to Z$ 为 $\\{\\langle 1, y \\rangle, \\langle 2, y \\rangle, \\langle 3, z \\rangle\\}$。",
      "note": "注意区分左右记号：函数复合 $g \\circ f$ 先作用右边的 $f$ 再作用左边的 $g$；而下文置换乘积在本课程中按从左到右作用。"
    },
    {
      "id": "ppt_ch02_08",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT例2.18",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "置换",
        "置换乘积"
      ],
      "question": "设 $\\sigma, \\tau \\in S_3$：\n$$\\sigma = \\begin{pmatrix} 1 & 2 & 3 \\\\ 3 & 1 & 2 \\end{pmatrix}, \\quad \\tau = \\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & 3 & 1 \\end{pmatrix},$$\n按本课程约定 $(i)\\sigma\\tau = ((i)\\sigma)\\tau$，求置换乘积 $\\sigma\\tau$。",
      "answer": "【参考解答】\n按从左到右的置换乘积法则 $(i)\\sigma\\tau = ((i)\\sigma)\\tau$：\n- $(1)\\sigma\\tau = ((1)\\sigma)\\tau = (3)\\tau = 1$；\n- $(2)\\sigma\\tau = ((2)\\sigma)\\tau = (1)\\tau = 2$；\n- $(3)\\sigma\\tau = ((3)\\sigma)\\tau = (2)\\tau = 3$。\n\n故\n$$\\sigma\\tau = \\begin{pmatrix} 1 & 2 & 3 \\\\ 1 & 2 & 3 \\end{pmatrix} = I_S.$$",
      "note": "务必留意哈工大教材与姜老师PPT中的置换乘积采用从左到右作用：$(i)\\sigma\\tau = ((i)\\sigma)\\tau$。"
    },
    {
      "id": "ppt_ch02_09",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT例2.19",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "置换",
        "循环置换分解"
      ],
      "question": "将 $10$ 次置换\n$$\\sigma = \\begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 & 10 \\\\ 3 & 4 & 5 & 6 & 7 & 2 & 1 & 9 & 8 & 10 \\end{pmatrix}$$\n分解成若干个没有共同数字的循环置换的乘积。",
      "answer": "【参考解答】\n从 $1$ 开始追踪像元轨道：\n- $1 \\mapsto 3 \\mapsto 5 \\mapsto 7 \\mapsto 1$，得循环 $(1\\;3\\;5\\;7)$；\n- 取最小未出现数字 $2$：$2 \\mapsto 4 \\mapsto 6 \\mapsto 2$，得循环 $(2\\;4\\;6)$；\n- 取最小未出现数字 $8$：$8 \\mapsto 9 \\mapsto 8$，得循环 $(8\\;9)$；\n- 剩下数字 $10 \\mapsto 10$，得 $1$-循环 $(10)$。\n\n因此，不相交循环置换分解为：\n$$\\sigma = (1\\;3\\;5\\;7)(2\\;4\\;6)(8\\;9)(10)$$\n（若省略 $1$-循环，亦可简写为 $(1\\;3\\;5\\;7)(2\\;4\\;6)(8\\;9)$）。",
      "note": ""
    },
    {
      "id": "ppt_ch02_10",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT例2.20",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "奇置换",
        "偶置换",
        "双射证明"
      ],
      "question": "证明：$n$ 次奇置换的个数等于 $n$ 次偶置换的个数，都等于 $\\frac{n!}{2}$（$n \\ge 2$）。",
      "answer": "【参考解答】\n设 $S_n$ 中全体奇置换之集为 $A$，全体偶置换之集为 $B$。显然 $A \\cap B = \\varnothing$ 且 $A \\cup B = S_n$，故 $|A| + |B| = |S_n| = n!$。\n\n因 $n \\ge 2$，在 $S_n$ 中取定一个对换 $\\sigma = (1\\;2)$，并定义映射 $f: A \\to B$ 为 $f(\\tau) = \\sigma\\tau$（$\\forall \\tau \\in A$）。\n1. **良定义**：若 $\\tau \\in A$ 为奇置换（可表为奇数个对换之积），则 $\\sigma\\tau$ 可表为偶数个对换之积，故 $\\sigma\\tau \\in B$，即 $\\sigma A = \\{\\sigma\\tau \\mid \\tau \\in A\\} \\subseteq B$。\n2. **单射性**：若 $\\sigma\\tau_1 = \\sigma\\tau_2$（$\\tau_1, \\tau_2 \\in A$），两边左乘 $\\sigma^{-1} = \\sigma$，得 $\\tau_1 = \\tau_2$，故 $f$ 是单射。\n3. **满射性**：任取 $\\rho \\in B$（偶置换），令 $\\tau = \\sigma\\rho$，则 $\\tau$ 为奇置换，即 $\\tau \\in A$（相当于 $\\sigma B \\subseteq A$），且 $f(\\tau) = \\sigma(\\sigma\\rho) = \\rho$，故 $f$ 是满射。\n\n因此 $f$ 是 $A$ 到 $B$ 的双射，从而 $|A| = |B|$。结合 $|A| + |B| = n!$，即得 $|A| = |B| = \\frac{n!}{2}$。",
      "note": ""
    },
    {
      "id": "ppt_ch02_11",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT例2.23",
      "q_type": "计算题",
      "importance": 1,
      "tags": [
        "特征函数",
        "位向量",
        "计算机表示"
      ],
      "question": "设全集 $X = \\{1, 2, \\dots, 16\\}$，子集 $A = \\{1, 3, 9, 11\\}$，$B = \\{2, 4, 9, 11, 13\\}$。写出 $A$ 与 $B$ 的特征函数所对应的位向量表示，并利用位向量计算 $A \\cap B$、$A \\cup B$ 与 $A \\triangle B$。",
      "answer": "【参考解答】\n按元素 $1, 2, \\dots, 16$ 的顺序，子集 $S$ 的特征函数 $\\chi_S(i) = 1$（$i \\in S$）或 $0$（$i \\notin S$），得 $16$ 位向量：\n- $A$ 的位向量：$1010\\,0000\\,1010\\,0000$\n- $B$ 的位向量：$0101\\,0000\\,1010\\,1000$\n\n利用逐位布尔运算：\n- 按位与（$\\land$）得 $A \\cap B$ 的位向量：$0000\\,0000\\,1010\\,0000$，即 $A \\cap B = \\{9, 11\\}$；\n- 按位或（$\\lor$）得 $A \\cup B$ 的位向量：$1111\\,0000\\,1010\\,1000$，即 $A \\cup B = \\{1, 2, 3, 4, 9, 11, 13\\}$；\n- 按位异或（$\\oplus$）得 $A \\triangle B$ 的位向量：$1111\\,0000\\,0000\\,1000$，即 $A \\triangle B = \\{1, 2, 3, 4, 13\\}$。",
      "note": ""
    },
    {
      "id": "ppt_ch02_12",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT习题选解（P61例2.24）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "象与原象",
        "集合相等",
        "映射性质"
      ],
      "question": "设映射 $f: X \\to Y$，$A \\subseteq X$，$B \\subseteq Y$，证明：\n$$f\\bigl(f^{-1}(B) \\cap A\\bigr) = B \\cap f(A).$$",
      "answer": "【参考解答】\n用元素互包含法证明：\n1. **证明 $f(f^{-1}(B) \\cap A) \\subseteq B \\cap f(A)$**：\n   任取 $y \\in f(f^{-1}(B) \\cap A)$，则存在 $x \\in f^{-1}(B) \\cap A$ 使得 $y = f(x)$。\n   由 $x \\in f^{-1}(B)$ 得 $y = f(x) \\in B$；由 $x \\in A$ 得 $y = f(x) \\in f(A)$。故 $y \\in B \\cap f(A)$。\n2. **证明 $B \\cap f(A) \\subseteq f(f^{-1}(B) \\cap A)$**：\n   任取 $y \\in B \\cap f(A)$，则 $y \\in B$ 且 $y \\in f(A)$。由 $y \\in f(A)$ 知存在 $x \\in A$ 使得 $f(x) = y$。又因 $f(x) = y \\in B$，故 $x \\in f^{-1}(B)$，从而 $x \\in f^{-1}(B) \\cap A$，于是 $y = f(x) \\in f(f^{-1}(B) \\cap A)$。\n\n综上，$f(f^{-1}(B) \\cap A) = B \\cap f(A)$。",
      "note": "非常经典的一道“再论集合相等”习题。"
    },
    {
      "id": "ppt_ch02_13",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT习题选解（P70第13题）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "象与原象",
        "映射性质"
      ],
      "question": "设 $f: A \\to B$，证明：$\\forall T \\in 2^B$，$f(f^{-1}(T)) = T \\cap f(A)$。",
      "answer": "【参考解答】\n任取 $T \\subseteq B$（即 $T \\in 2^B$）：\n1. **证明 $f(f^{-1}(T)) \\subseteq T \\cap f(A)$**：\n   任取 $y \\in f(f^{-1}(T))$，则存在 $x \\in f^{-1}(T) \\subseteq A$ 使 $y = f(x)$。由 $x \\in f^{-1}(T)$ 得 $y = f(x) \\in T$；由 $x \\in A$ 得 $y = f(x) \\in f(A)$。故 $y \\in T \\cap f(A)$。\n2. **证明 $T \\cap f(A) \\subseteq f(f^{-1}(T))$**：\n   任取 $y \\in T \\cap f(A)$，由 $y \\in f(A)$ 知存在 $x \\in A$ 使 $f(x) = y$。又 $f(x) = y \\in T$，故 $x \\in f^{-1}(T)$，于是 $y = f(x) \\in f(f^{-1}(T))$。\n\n综上，$f(f^{-1}(T)) = T \\cap f(A)$。（注：此即例2.24取 $A$ 为定义域全集的特例。）",
      "note": ""
    },
    {
      "id": "ppt_ch02_14",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT习题选解（P70第11-12题）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "单射",
        "满射",
        "象与原象",
        "充要条件"
      ],
      "question": "设映射 $f: X \\to Y$，证明：\n（1）$f$ 是单射 $\\Leftrightarrow \\forall F \\in 2^X,\\; f^{-1}(f(F)) = F$；\n（2）$f$ 是满射 $\\Leftrightarrow \\forall E \\in 2^Y,\\; f(f^{-1}(E)) = E$。",
      "answer": "【参考解答】\n（1）\n- **($\\Rightarrow$) 必要性**：设 $f$ 是单射，任取 $F \\subseteq X$。总有 $F \\subseteq f^{-1}(f(F))$（因 $x \\in F \\Rightarrow f(x) \\in f(F) \\Rightarrow x \\in f^{-1}(f(F))$）。反之，若 $x \\in f^{-1}(f(F))$，则 $f(x) \\in f(F)$，故存在 $x' \\in F$ 使 $f(x) = f(x')$；由 $f$ 为单射得 $x = x' \\in F$。故 $f^{-1}(f(F)) = F$。\n- **($\\Leftarrow$) 充分性**：设 $\\forall F \\in 2^X, f^{-1}(f(F)) = F$。任取 $x_1, x_2 \\in X$ 使 $f(x_1) = f(x_2)$，取 $F = \\{x_1\\} \\in 2^X$。则 $f(x_2) = f(x_1) \\in f(\\{x_1\\})$，故 $x_2 \\in f^{-1}(f(\\{x_1\\})) = \\{x_1\\}$，即 $x_2 = x_1$，所以 $f$ 是单射。\n\n（2）\n- **($\\Rightarrow$) 必要性**：设 $f$ 是满射，则 $f(X) = Y$。任取 $E \\in 2^Y$（即 $E \\subseteq Y$），由第 2 题结论得 $f(f^{-1}(E)) = E \\cap f(X) = E \\cap Y = E$。\n- **($\\Leftarrow$) 充分性**：设 $\\forall E \\in 2^Y, f(f^{-1}(E)) = E$。特别取 $E = Y \\in 2^Y$，有 $f(X) = f(f^{-1}(Y)) = Y$，故 $f$ 是满射。",
      "note": "高频考点！一般映射只满足 $F \\subseteq f^{-1}(f(F))$ 和 $f(f^{-1}(E)) \\subseteq E$，等号分别刻画了单射与满射。"
    },
    {
      "id": "ppt_ch02_15",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT习题选解第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "单射",
        "满射",
        "补集",
        "象集"
      ],
      "question": "设 $f: A \\to B$，$H \\subseteq A$，证明：\n（1）如果 $f$ 是单射，则 $f(H^c) \\subseteq (f(H))^c$；\n（2）如果 $f$ 是满射，则 $f(H^c) \\supseteq (f(H))^c$。",
      "answer": "【参考解答】\n注：$H^c = A \\setminus H$，$(f(H))^c = B \\setminus f(H)$。\n\n（1）设 $f$ 是单射。任取 $y \\in f(H^c)$，则存在 $x \\in H^c$ 使得 $f(x) = y$。反证：若 $y \\in f(H)$，则存在 $x' \\in H$ 使得 $f(x') = y = f(x)$。由 $f$ 为单射得 $x' = x$，这与 $x \\in H^c$ 且 $x' \\in H$ 矛盾。因此 $y \\notin f(H)$，即 $y \\in (f(H))^c$，故 $f(H^c) \\subseteq (f(H))^c$。\n\n（2）设 $f$ 是满射。任取 $y \\in (f(H))^c$，则 $y \\in B$ 且 $y \\notin f(H)$。因为 $f$ 是满射，故存在 $x \\in A$ 使得 $f(x) = y$。若 $x \\in H$，则 $y = f(x) \\in f(H)$，矛盾。因此必有 $x \\in H^c$，从而 $y = f(x) \\in f(H^c)$，故 $(f(H))^c \\subseteq f(H^c)$（即 $f(H^c) \\supseteq (f(H))^c$）。",
      "note": "推论：当 $f$ 为双射时，$f(H^c) = (f(H))^c$。"
    },
    {
      "id": "ppt_ch02_16",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT例2.25",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "有穷自动机",
        "DFA",
        "状态转移映射"
      ],
      "question": "设 $\\Sigma = \\{0, 1\\}$，$L = \\{x \\mid x \\in \\Sigma^*,\\; x\\text{ 中 }0\\text{ 的个数为偶数，}1\\text{ 的个数也为偶数}\\}$。试构造一个确定性有穷自动机（DFA）$M$，使 $L(M) = L$。",
      "answer": "【参考解答】\n以状态分别记录当前已读入串中 $0$ 与 $1$ 个数的奇偶性，共有 $4$ 种组合。构造 DFA $M = (Q, \\Sigma, \\delta, q_0, F)$ 如下（见原PPT第56页状态转移图与转移表）：\n- 状态集 $Q = \\{0, 1, 2, 3\\}$，其中：\n  - 状态 $0$：$0$ 为偶数个、$1$ 为偶数个；\n  - 状态 $1$：$0$ 为偶数个、$1$ 为奇数个；\n  - 状态 $2$：$0$ 为奇数个、$1$ 为偶数个；\n  - 状态 $3$：$0$ 为奇数个、$1$ 为奇数个。\n- 字母表 $\\Sigma = \\{0, 1\\}$；\n- 初始状态 $q_0 = 0$；\n- 终止（接受）状态集 $F = \\{0\\}$；\n- 状态转移映射 $\\delta: Q \\times \\Sigma \\to Q$ 定义为：\n  - $\\delta(0, 0) = 2,\\; \\delta(0, 1) = 1$；\n  - $\\delta(1, 0) = 3,\\; \\delta(1, 1) = 0$；\n  - $\\delta(2, 0) = 0,\\; \\delta(2, 1) = 3$；\n  - $\\delta(3, 0) = 1,\\; \\delta(3, 1) = 2$。\n\n显然空串 $\\varepsilon$ 使自动机停在状态 $0 \\in F$，且任意串 $x$ 处理完毕后停在状态 $0$ 当且仅当 $x$ 中 $0$ 和 $1$ 的个数均为偶数，即 $L(M) = L$。",
      "note": ""
    },
    {
      "id": "ppt_ch02_17",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT习题选解（P64例2.26）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "数学建模",
        "2-划分",
        "极端原理"
      ],
      "question": "（依原PPT第57页解答与教材 P64 例2.26 还原题干）设 $S$ 是一个有穷人群，其中任意两人要么互为朋友，要么不是朋友（且朋友关系对称）。证明：可以将 $S$ 分成两组（即存在 $S$ 的一个 $2$-划分 $\\{B, B^c\\}$），使得每个人在自己所在组内的朋友数不超过他在另一组内的朋友数。",
      "answer": "【参考解答】\n对 $S$ 的任一 $2$-划分 $\\{A, A^c\\}$，定义跨越两组的朋友对集合：\n$$f(A, A^c) = \\{(a, b) \\mid (a, b) \\in A \\times A^c \\text{ 且 } a \\text{ 与 } b \\text{ 互为朋友}\\}.$$\n由于 $|S| < \\infty$，所以 $S$ 的 $2$-划分只有有穷个。因此，必存在 $S$ 的一个 $2$-划分 $\\{B, B^c\\}$，使得 $|f(B, B^c)|$ 达到最大值。我们证明 $\\{B, B^c\\}$ 即为所求。\n\n反证：假设存在某人 $a \\in S$（不妨设 $a \\in B$；若 $a \\in B^c$ 同理），使得 $a$ 在 $B$ 中的朋友数 $d$ 大于 $a$ 在 $B^c$ 中的朋友数 $d'$（即 $d > d'$）。\n将 $a$ 从 $B$ 调到 $B^c$ 中，得到新分组 $B' = B \\setminus \\{a\\}$ 与 $B'^c = B^c \\cup \\{a\\}$。这一调整使 $a$ 原来与 $B$ 中 $d$ 个朋友的连线变为跨组连线，同时原来与 $B^c$ 中 $d'$ 个朋友的跨组连线变为组内连线，其余人的跨组连线不变，于是：\n$$|f(B', B'^c)| = |f(B, B^c)| + (d - d') > |f(B, B^c)|,$$\n这与 $|f(B, B^c)|$ 为最大值的假设相矛盾。\n\n因此，每个人在自己所在组内的朋友数都不超过他在另一组内的朋友数。",
      "note": "极端原理建模经典题（等价于图论中的最大割问题：任一无向简单图存在一个割使其每个顶点至少有一半邻边跨越该割）。"
    },
    {
      "id": "ppt_ch02_18",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT习题选解（P68例2.27）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "可逆映射",
        "反证法",
        "限界法",
        "抽屉原理"
      ],
      "question": "设 $a_1 < a_2 < \\dots < a_n$ 是 $n$ 个实数，$A = \\{a_1, a_2, \\dots, a_n\\}$，$\\varphi$ 是 $A$ 到 $A$ 的可逆映射。如果\n$$a_1 + \\varphi(a_1) < a_2 + \\varphi(a_2) < \\dots < a_n + \\varphi(a_n),$$\n试证：$\\varphi = I_A$。",
      "answer": "【参考解答】\n（反证法 + 限界法）\n设 $\\varphi(a_k) = a_{\\pi(k)}$（$k = 1, 2, \\dots, n$），因 $\\varphi$ 是 $A$ 上的双射，$\\pi$ 为 $\\{1, 2, \\dots, n\\}$ 上的一个置换。\n\n假设 $\\varphi \\neq I_A$，即 $\\pi$ 不是恒等置换。由于 $\\sum_{k=1}^n \\pi(k) = \\sum_{k=1}^n k$ 且存在 $k$ 使 $\\pi(k) \\neq k$，集合 $\\{k \\mid \\pi(k) > k\\}$ 必非空。\n\n取该集合中的最大下标：\n$$i = \\max \\{k \\mid \\pi(k) > k\\},$$\n并记 $r = \\pi(i) > i$。考察下标子集 $T = \\{i+1, i+2, \\dots, r\\}$（共含 $r - i \\ge 1$ 个元素）。\n- 对任意 $x \\in T$，因为 $x > i$，由 $i$ 的极大性必有 $\\pi(x) \\le x \\le r$；\n- 又因为 $\\pi(i) = r$ 且 $i \\notin T$，由 $\\pi$ 的单射性知对一切 $x \\in T$ 均有 $\\pi(x) \\neq r$，即 $\\pi(x) \\in \\{1, 2, \\dots, r-1\\}$。\n\n注意 $|T| = r - i$，而 $T \\cap \\{1, 2, \\dots, r-1\\} = \\{i+1, \\dots, r-1\\}$ 仅有 $r - i - 1$ 个元素。由抽屉原理，必存在 $j \\in T$ 使得 $\\pi(j) \\notin \\{i+1, \\dots, r-1\\}$，结合 $\\pi(j) \\le r - 1$ 即得 $\\pi(j) \\le i$。\n\n于是我们找到了满足 $i < j \\le r = \\pi(i)$ 且 $\\pi(j) \\le i$ 的一对下标 $i, j$。由数列单调性：\n$$a_j \\le a_r = \\varphi(a_i), \\qquad \\varphi(a_j) = a_{\\pi(j)} \\le a_i.$$\n两式相加得：\n$$a_j + \\varphi(a_j) \\le \\varphi(a_i) + a_i = a_i + \\varphi(a_i),$$\n这与 $i < j$ 时已知的 $a_i + \\varphi(a_i) < a_j + \\varphi(a_j)$ 相矛盾！\n\n因此假设不成立，必有 $\\varphi = I_A$。",
      "note": "极值下标 $i = \\max\\{k \\mid \\pi(k) > k\\}$ 配合抽屉原理是限界法的核心。"
    },
    {
      "id": "ppt_ch02_19",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT习题选解（P66例2.31）",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "信息编码",
        "奇偶性",
        "称量问题"
      ],
      "question": "珍珠 $4$ 颗，有真有假。真珍珠重量相同且为 $p$，假珍珠重量相同且为 $q$，$p > q$。用秤（可读出精确重量，而不是天平）仅称量 $3$ 次查出每颗珍珠的真假，应该怎么做？",
      "answer": "【参考解答】\n将 $4$ 颗珍珠编号为 $1, 2, 3, 4$，设其实际重量分别为 $x_1, x_2, x_3, x_4 \\in \\{p, q\\}$。令指示变量 $y_i = \\frac{x_i - q}{p - q} \\in \\{0, 1\\}$（$y_i = 1$ 表示第 $i$ 颗为真珍珠，$y_i = 0$ 表示为假珍珠）。\n\n采用如下 $3$ 次称量方案：\n1. 第 $1$ 次称量珍珠 $1, 2$ 的总重 $W_1$；\n2. 第 $2$ 次称量珍珠 $1, 3$ 的总重 $W_2$；\n3. 第 $3$ 次称量珍珠 $2, 3, 4$ 的总重 $W_3$。\n\n由已知的 $p, q$（$p > q$），可算出每次称量中包含的真珍珠颗数：\n$$k_1 = \\frac{W_1 - 2q}{p - q} = y_1 + y_2,\\quad k_2 = \\frac{W_2 - 2q}{p - q} = y_1 + y_3,\\quad k_3 = \\frac{W_3 - 3q}{p - q} = y_2 + y_3 + y_4.$$\n将三式相加：\n$$k_1 + k_2 + k_3 = 2(y_1 + y_2 + y_3) + y_4.$$\n1. **由奇偶性定 $y_4$**：因为 $2(y_1 + y_2 + y_3)$ 为偶数且 $y_4 \\in \\{0, 1\\}$，若 $k_1 + k_2 + k_3$ 为奇数则 $y_4 = 1$（第 $4$ 颗为真）；若为偶数则 $y_4 = 0$（第 $4$ 颗为假）。\n2. **由差式定 $y_1, y_2, y_3$**：已知 $y_4$ 后，得 $y_2 + y_3 = k_3 - y_4$，从而\n   $$y_1 = \\frac{k_1 + k_2 - (k_3 - y_4)}{2}, \\qquad y_2 = k_1 - y_1, \\qquad y_3 = k_2 - y_1.$$\n\n由此唯一解出 $(y_1, y_2, y_3, y_4)$，即查明全部 $4$ 颗珍珠的真假。",
      "note": "PPT 标题提示“组合+差+奇偶性”，本非自适应方案一次即可覆盖所有 $2^4=16$ 种真假组合（包括“有真有假”的 $14$ 种情形）。"
    },
    {
      "id": "ppt_ch02_20",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT习题选解（P64例2.27）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "前缀和",
        "整除"
      ],
      "question": "给定 $m$ 个整数 $a_1, a_2, \\dots, a_m$，试证：存在整数 $k, l$（$0 \\le k < l \\le m$），使得 $m \\mid (a_{k+1} + a_{k+2} + \\dots + a_l)$。",
      "answer": "【参考解答】\n构造 $m+1$ 个前缀和：\n$$S_0 = 0, \\quad S_1 = a_1, \\quad S_2 = a_1 + a_2, \\quad \\dots, \\quad S_m = a_1 + a_2 + \\dots + a_m.$$\n将每个 $S_i$ 除以 $m$，所得余数只可能是 $0, 1, 2, \\dots, m-1$ 这 $m$ 个值之一（可视为 $m$ 个抽屉）。\n\n因为有 $m+1$ 个前缀和 $S_0, S_1, \\dots, S_m$ 放入 $m$ 个抽屉中，由抽屉原理，必存在两个下标 $k, l$（$0 \\le k < l \\le m$），使得 $S_k$ 与 $S_l$ 除以 $m$ 的余数相同，即 $S_l \\equiv S_k \\pmod m$。\n\n因此\n$$m \\mid (S_l - S_k) = a_{k+1} + a_{k+2} + \\dots + a_l.$$",
      "note": "注意必须包含 $S_0 = 0$ 才够 $m+1$ 个数放进 $m$ 个余数抽屉。"
    },
    {
      "id": "ppt_ch02_21",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT习题选解（P69例2.29）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "置换",
        "生成元",
        "对换分解"
      ],
      "question": "证明：每个 $n$ 次置换（$n \\ge 2$）都可分解成这样的一些置换的乘积：每个置换或为 $(1\\;2)$ 或为 $(2\\;3\\;\\dots\\;n)$。（PPT 提示：$(1\\;i) = \\alpha^{n+1-i} \\beta \\alpha^{i-2}$，其中 $\\alpha = (2\\;3\\;\\dots\\;n)$，$\\beta = (1\\;2)$，因为 $(i\\;j) = (1\\;i)(1\\;j)(1\\;i)$。）",
      "answer": "【参考解答】\n当 $n = 2$ 时，仅有置换 $I = (1\\;2)^2$ 与 $(1\\;2)$，结论显然成立。以下设 $n \\ge 3$，并采用本课程从左到右的置换乘积约定 $(x)\\sigma\\tau = ((x)\\sigma)\\tau$。\n\n记 $\\beta = (1\\;2)$，$\\alpha = (2\\;3\\;\\dots\\;n)$。注意 $\\alpha$ 是长为 $n-1$ 的循环置换，故 $\\alpha^{n-1} = I$，且 $\\alpha$ 保持 $1$ 不动。\n\n1. **证明对任意 $2 \\le i \\le n$，有 $(1\\;i) = \\alpha^{n+1-i} \\beta \\alpha^{i-2}$**：\n   - 对元素 $1$：$1 \\xrightarrow{\\alpha^{n+1-i}} 1 \\xrightarrow{\\beta} 2 \\xrightarrow{\\alpha^{i-2}} i$（因 $2$ 经 $\\alpha$ 移动 $i-2$ 步到达 $i$）；\n   - 对元素 $i$：沿循环 $(2\\;3\\;\\dots\\;n)$，从 $i$ 出发走 $n+1-i = (n-1)-(i-2)$ 步恰到达 $2$，再经 $\\beta$ 变为 $1$，经 $\\alpha^{i-2}$ 仍为 $1$，即 $i \\mapsto 1$；\n   - 对任意 $x \\in \\{2, \\dots, n\\} \\setminus \\{i\\}$：经 $\\alpha^{n+1-i}$ 后落在 $\\{2, \\dots, n\\} \\setminus \\{2\\}$（即不等于 $1$ 也不等于 $2$），故 $\\beta$ 使之保持不变，再经 $\\alpha^{i-2}$ 后总步数为 $(n+1-i)+(i-2) = n-1$，从而回到 $x$。\n   因此 $\\alpha^{n+1-i} \\beta \\alpha^{i-2} = (1\\;i)$。\n\n2. **表示任意对换 $(i\\;j)$（$i \\neq j$）**：\n   - 若 $i = 1$ 或 $j = 1$，已由第 1 步给出；\n   - 若 $2 \\le i, j \\le n$ 且 $i \\neq j$，易验证 $(i\\;j) = (1\\;i)(1\\;j)(1\\;i)$。\n\n3. **表示任意 $n$ 次置换**：\n   由定理 2.17，任一 $n$ 次置换均可分解为若干个对换的乘积（恒等置换可写为 $(1\\;2)^2$），而每个对换均可表为 $\\alpha$ 与 $\\beta$ 的乘积，故命题得证。",
      "note": "验证 $(1\\;i) = \\alpha^{n+1-i} \\beta \\alpha^{i-2}$ 时需特别留意 $\\alpha$ 的作用方向是从左到右还是从右到左：若按从右到左合成，则指数应互换为 $\\alpha^{i-2} \\beta \\alpha^{n+1-i}$。"
    },
    {
      "id": "ppt_ch02_22",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT习题选解（P68例2.34）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "抽屉原理",
        "构造法",
        "反证法",
        "单调子序列"
      ],
      "question": "（Erdős–Szekeres 定理）设 $u_1, u_2, \\dots, u_{mn+1}$ 是一个由两两互不相等的整数构成的数列，证明：必存在长度至少为 $n+1$ 的递增子序列，或存在长度至少为 $m+1$ 的递减子序列。",
      "answer": "【参考解答】\n（构造法 + 反证法）\n记集合 $A = \\{u_1, u_2, \\dots, u_{mn+1}\\}$（$|A| = mn + 1$）。\n对每个 $u_i \\in A$，记 $\\ell_i^+$ 为以 $u_i$ 为首项的最长递增子序列的长度，$\\ell_i^-$ 为以 $u_i$ 为首项的最长递减子序列的长度。\n\n假设结论不成立，即不存在长至少为 $n+1$ 的递增子序列，且不存在长至少为 $m+1$ 的递减子序列。那么对一切 $1 \\le i \\le mn+1$，均有：\n$$1 \\le \\ell_i^+ \\le n, \\qquad 1 \\le \\ell_i^- \\le m.$$\n由此构造映射 $\\varphi: A \\to \\{1, 2, \\dots, n\\} \\times \\{1, 2, \\dots, m\\}$：\n$$\\varphi(u_i) = (\\ell_i^+, \\ell_i^-).$$\n\n因为 $|A| = mn + 1$，而陪域 $\\{1, 2, \\dots, n\\} \\times \\{1, 2, \\dots, m\\}$ 仅有 $mn$ 个元素，由抽屉原理，必存在两个下标 $i < j$ 使得 $\\varphi(u_i) = \\varphi(u_j)$，即\n$$\\ell_i^+ = \\ell_j^+ \\quad \\text{且} \\quad \\ell_i^- = \\ell_j^-.$$\n因为数列各项两两不等，所以 $u_i \\neq u_j$：\n- 若 $u_i < u_j$，则将 $u_i$ 添加到以 $u_j$ 为首项的长度为 $\\ell_j^+$ 的最长递增子序列前端，可构成以 $u_i$ 为首项、长度为 $\\ell_j^+ + 1$ 的递增子序列，于是 $\\ell_i^+ \\ge \\ell_j^+ + 1 > \\ell_j^+$，矛盾；\n- 若 $u_i > u_j$，同理将 $u_i$ 添加到以 $u_j$ 为首项的长度为 $\\ell_j^-$ 的最长递减子序列前端，可得 $\\ell_i^- \\ge \\ell_j^- + 1 > \\ell_j^-$，矛盾。\n\n故假设不成立，原命题得证。",
      "note": ""
    },
    {
      "id": "ppt_ch02_23",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT习题选解（定理2.17）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "置换",
        "对换分解",
        "循环置换"
      ],
      "question": "（定理 2.17）证明：任一置换均可分解为若干个对换的乘积。",
      "answer": "【参考解答】\n由定理 2.16，任一置换均可分解为若干个不相交循环置换的乘积，因此只需证明每个 $k$ 阶循环置换 $(i_1\\;i_2\\;\\dots\\;i_k)$ 都能分解为对换的乘积：\n- 当 $k = 1$ 时，$1$-循环即恒等置换 $I$，若 $n \\ge 2$ 可表为 $(1\\;2)(1\\;2)$；\n- 当 $k \\ge 2$ 时，按从左到右的置换乘积约定，有恒等式：\n  $$(i_1\\;i_2\\;\\dots\\;i_k) = (i_1\\;i_2)(i_1\\;i_3)\\cdots(i_1\\;i_k).$$\n  验证如下：\n  - $i_1$ 经 $(i_1\\;i_2)$ 变为 $i_2$，后续对换不再含 $i_2$，故 $i_1 \\mapsto i_2$；\n  - 对 $2 \\le r \\le k-1$，$i_r$ 在前 $r-2$ 个对换中不动，经 $(i_1\\;i_r)$ 变为 $i_1$，紧接着经 $(i_1\\;i_{r+1})$ 变为 $i_{r+1}$，此后不再含 $i_{r+1}$，故 $i_r \\mapsto i_{r+1}$；\n  - $i_k$ 在前 $k-2$ 个对换中不动，经 $(i_1\\;i_k)$ 变为 $i_1$，故 $i_k \\mapsto i_1$；\n  - 其余数字均保持不动。\n\n综上，每个循环置换都可分解为对换的乘积，从而任一置换均可分解为若干对换的乘积。",
      "note": "注：虽然分解不唯一，但对换个数的奇偶性保持不变。"
    },
    {
      "id": "ppt_ch02_24",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT习题选解（P70第17题）",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "左逆与右逆",
        "无穷集合",
        "构造法"
      ],
      "question": "构造自然数集 $\\mathbb{N}$ 到 $\\mathbb{N}$ 的映射 $f, g$，使得 $f \\circ g = I_{\\mathbb{N}}$，但 $g \\circ f \\neq I_{\\mathbb{N}}$。",
      "answer": "【参考解答】\n记自然数集 $\\mathbb{N} = \\{0, 1, 2, \\dots\\}$（若记 $\\mathbb{N} = \\{1, 2, \\dots\\}$，将 $0$ 换为 $1$ 即可），定义 $f, g: \\mathbb{N} \\to \\mathbb{N}$ 为：\n$$g(n) = n + 1, \\qquad f(n) = \\begin{cases} n - 1, & n \\ge 1, \\\\ 0, & n = 0. \\end{cases}$$\n\n验证：\n1. 对任意 $n \\in \\mathbb{N}$，因为 $n + 1 \\ge 1$，故 $(f \\circ g)(n) = f(g(n)) = f(n+1) = (n+1) - 1 = n$，所以 $f \\circ g = I_{\\mathbb{N}}$；\n2. 取 $n = 0$，有 $(g \\circ f)(0) = g(f(0)) = g(0) = 1 \\neq 0$，所以 $g \\circ f \\neq I_{\\mathbb{N}}$。",
      "note": "有穷集上若 $f \\circ g = I_X$ 必有 $g \\circ f = I_X$（鸽巢原理）；该反例只在无穷集上存在，且由此可证 $\\mathbb{N}$ 为无穷集（第4章戴德金无穷定义）。"
    },
    {
      "id": "ppt_ch02_25",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "ppt_example",
      "source_detail": "26秋第2章PPT习题选解（P67例2.32）",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "左逆",
        "右逆",
        "可逆映射",
        "边界反例"
      ],
      "question": "设映射 $f: X \\to Y$，回答并证明：\n（1）若存在**唯一**的映射 $g: Y \\to X$ 使 $g \\circ f = I_X$，$f$ 可逆吗？\n（2）若存在**唯一**的映射 $g: Y \\to X$ 使 $f \\circ g = I_Y$，$f$ 可逆吗？",
      "answer": "【参考解答】\n（1）**不一定可逆**。\n- 若 $|X| = 1$（例如 $X = \\{a\\}$）且 $|Y| \\ge 2$（例如 $Y = \\{b_1, b_2\\}$），令 $f(a) = b_1$。此时 $Y$ 到 $X$ 的映射只有唯一一个常值映射 $g(b_1) = g(b_2) = a$，它满足 $g \\circ f = I_X$ 且唯一，但 $f$ 不是满射，故 $f$ **不可逆**。\n- 当 $|X| \\ge 2$（或 $X = \\varnothing$）时，$f$ **必定可逆**：由 $g \\circ f = I_X$ 知 $f$ 是单射。若 $f$ 不是满射，则存在 $y_0 \\in Y \\setminus f(X)$。因为 $|X| \\ge 2$，可任取两个不同元素 $x_1 \\neq x_2 \\in X$，分别令 $g_1(y_0) = x_1$、$g_2(y_0) = x_2$，并在 $f(X)$ 上均取 $g_i(f(x)) = x$（$Y \\setminus (f(X) \\cup \\{y_0\\})$ 上任取相同值），则 $g_1 \\neq g_2$ 均满足 $g_i \\circ f = I_X$，与 $g$ 唯一矛盾。故 $f$ 也是满射，从而可逆。\n\n（2）**一定可逆**（$X, Y$ 非空或均为空集）。\n由 $f \\circ g = I_Y$ 可知 $f$ 必为满射，因此对每个 $y \\in Y$，原象集 $f^{-1}(\\{y\\}) \\neq \\varnothing$。用反证法证明 $f$ 是单射：假设存在不同的 $x_1 \\neq x_2 \\in X$ 使得 $f(x_1) = f(x_2) = y_0$。由 $f \\circ g = I_Y$ 知 $g(y_0) \\in f^{-1}(\\{y_0\\})$，定义另一个映射 $g': Y \\to X$ 为：对 $y \\neq y_0$ 取 $g'(y) = g(y)$，对 $y = y_0$ 在 $x_1, x_2$ 中取不同于 $g(y_0)$ 的那一个（因 $x_1 \\neq x_2$，必存在其一不同于 $g(y_0)$）。显然 $g' \\neq g$ 且仍满足 $f \\circ g' = I_Y$，与 $g$ 的唯一性矛盾。故 $f$ 也是单射，从而 $f$ 为双射（可逆）。",
      "note": "高频概念辨析陷阱！（1）与（2）看似对称，但（1）在 $|X| = 1, |Y| \\ge 2$ 时存在反例，而（2）无此例外（若 $|Y|=1, |X|\\ge 2$ 时恰恰不满足 $g$ 的唯一性）。"
    },
    {
      "id": "old_2020gt_03",
      "chapter": 2,
      "chapter_name": "第2章 映射",
      "source_type": "exam_old",
      "source_detail": "2020春哈工大《集合论与图论》期末试题 第3题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "鸽巢原理",
        "抽屉原理",
        "模运算"
      ],
      "question": "给定任意 $5$ 个整数，试证明其中一定存在 $3$ 个整数，使得它们之和能被 $3$ 整除。（6分）",
      "answer": "【参考解答】\n将这 $5$ 个整数分别除以 $3$，其正余数只可能属于集合 $\\{0, 1, 2\\}$，即按模 $3$ 的同余类可分为 $3$ 个抽屉：$[0], [1], [2]$。\n分以下两种情况讨论：\n1. **三个余数 $0, 1, 2$ 均至少出现一次**：则从这三个同余类中各取一个整数（共 $3$ 个），其和模 $3$ 余 $0 + 1 + 2 = 3 \\equiv 0 \\pmod{3}$，能被 $3$ 整除。\n2. **三个余数中至少有一个余数未出现**：则这 $5$ 个整数全部落在至多 $2$ 个抽屉中。由抽屉原理（鸽巢原理），$\\lceil 5/2 \\rceil = 3$，必有某个抽屉中至少包含 $3$ 个整数（即余数相同，设为 $r$）。取这 $3$ 个整数相加，其和模 $3$ 余 $r + r + r = 3r \\equiv 0 \\pmod{3}$，能被 $3$ 整除。\n综上所述，任意 $5$ 个整数中必存在 $3$ 个整数其和能被 $3$ 整除。",
      "note": ""
    },
    {
      "id": "exam_2023a_c02",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》一、选择题第2题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "二元关系",
        "对称闭包"
      ],
      "question": "设集合 $X = \\{1, 2, 3, 4\\}$，$X$ 上的二元关系 $R = \\{(1,1), (2,2), (2,3), (4,4)\\}$，$S = \\{(1,1), (2,2), (2,3), (3,2), (4,4)\\}$，则 $S$ 是 $R$ 的什么闭包？\nA. 自反\nB. 对称\nC. 传递\nD. 以上都不是",
      "answer": "B。$S = R \\cup R^{-1}$，补入了 $(3,2)$ 使关系对称，故 $S$ 是 $R$ 的对称闭包。",
      "note": ""
    },
    {
      "id": "exam_2023a_c04",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》一、选择题第4题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "偏序集",
        "极大元素与最大元素"
      ],
      "question": "设集合 $X = \\{1, 2, \\dots, 10\\}$，$\\le$ 是 $X$ 上的整除关系，则元素 $10$ 是偏序集 $(X, \\le)$ 的什么元素？\nA. 不是极大元素，也不是最大元素\nB. 是最大元素但不是极大元素\nC. 是极大元素但不是最大元素\nD. 是最大元素，也是极大元素",
      "answer": "C。在 $X$ 中没有严格大于 $10$ 且能被 $10$ 整除的元素，故 $10$ 是极大元素；但如 $6, 7, 8, 9$ 等均不整除 $10$，故 $10$ 不是最大元素。",
      "note": ""
    },
    {
      "id": "exam_2023a_c09",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》一、选择题第9题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "反对称关系",
        "关系运算封闭性"
      ],
      "question": "设 $R$ 和 $S$ 为非空集合 $X$ 上的反对称关系，则下列____可能不是 $X$ 上的反对称关系？\nA. $R \\cup S$\nB. $R \\cap S$\nC. $R \\setminus S$\nD. 以上答案都不对",
      "answer": "A。若 $a \\ne b$ 且 $(a,b) \\in R, (b,a) \\in S$，则 $(a,b), (b,a) \\in R \\cup S$，故 $R \\cup S$ 不再反对称；而反对称关系的子集（如 $R \\cap S$、$R \\setminus S$）仍保持反对称性。",
      "note": ""
    },
    {
      "id": "exam_2023a_f01",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》二、填空题第1题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "集合划分",
        "等价关系"
      ],
      "question": "设划分 $A = \\{\\{1,3,5\\}, \\{2,4\\}, \\{6\\}\\}$，则 $A$ 对应的等价关系为________。",
      "answer": "$\\{(1,1),(1,3),(1,5),(3,5),(5,5),(5,3),(5,1),(3,1),(3,3),(2,2),(4,4),(2,4),(4,2),(6,6)\\}$。",
      "note": ""
    },
    {
      "id": "exam_2023a_s02",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》三、简答题第2题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "等价关系",
        "商集",
        "置换的型",
        "共轭关系"
      ],
      "question": "设 $S_n$ 是全体 $n$ 阶置换的集合，$\\forall \\sigma \\in S_n$，$b_i(\\sigma)$ 表示 $\\sigma$ 分解为循环置换的乘积时其中所包含的 $i$-循环置换的个数，则 $1^{b_1(\\sigma)} 2^{b_2(\\sigma)} \\cdots n^{b_n(\\sigma)}$ 称为 $\\sigma$ 的型，记为 $\\mathrm{Type}(\\sigma)$。例如，假设 $\\sigma = (1258)(367)(4)(9)$，则 $\\mathrm{Type}(\\sigma) = 1^2 3^1 4^1$。在 $S_n$ 上定义共轭关系 $R$：$\\forall \\sigma, \\tau \\in S_n$，$\\sigma R \\tau \\iff \\mathrm{Type}(\\sigma) = \\mathrm{Type}(\\tau)$。\n(1) 试证明：$R$ 是等价关系。\n(2) 求 $S_5$ 关于共轭关系 $R$ 的等价类。",
      "answer": "(1) 【证明】\n① $\\forall \\sigma \\in S_n$，显然 $\\mathrm{Type}(\\sigma) = \\mathrm{Type}(\\sigma)$，因此 $\\sigma R \\sigma$，所以 $R$ 是自反的；\n② $\\forall \\sigma, \\tau \\in S_n$，如果 $\\sigma R \\tau$，则 $\\mathrm{Type}(\\sigma) = \\mathrm{Type}(\\tau)$，亦即 $\\mathrm{Type}(\\tau) = \\mathrm{Type}(\\sigma)$，从而有 $\\tau R \\sigma$，所以 $R$ 是对称的；\n③ $\\forall \\sigma, \\tau, \\gamma \\in S_n$，如果 $\\sigma R \\tau$ 且 $\\tau R \\gamma$，则 $\\mathrm{Type}(\\sigma) = \\mathrm{Type}(\\tau)$ 且 $\\mathrm{Type}(\\tau) = \\mathrm{Type}(\\gamma)$，于是 $\\mathrm{Type}(\\sigma) = \\mathrm{Type}(\\gamma)$，从而有 $\\sigma R \\gamma$，所以 $R$ 是传递的。\n综上 ①–③ 可知，共轭关系 $R$ 是等价关系。\n\n(2) 【解】根据 $S_5$ 中置换分解为不相交循环置换乘积后所包含的 $1$-循环、$2$-循环、$3$-循环、$4$-循环、$5$-循环置换的个数（即整数 $5$ 的分拆），可得 $S_5$ 关于共轭关系 $R$ 的等价类（按型标示）为：\n$$S_5 / R = \\{[1^5], [1^3 2^1], [1^1 2^2], [1^2 3^1], [2^1 3^1], [1^1 4^1], [5^1]\\}$$\n共 $7$ 个等价类（注：原卷参考答案漏写了 $[1^3 2^1]$ 和 $[1^2 3^1]$，只写了 $5$ 个）。",
      "note": "重要勘误提示：原卷答案中写 $S_5/R = \\{[1^5], [1^1 2^2], [2^1 3^1], [1^1 4^1], [5^1]\\}$ 漏掉了如 $(12)(3)(4)(5)$（型 $1^3 2^1$）和 $(123)(4)(5)$（型 $1^2 3^1$），$5$ 的整数分拆实际有 $7$ 种，应补全。"
    },
    {
      "id": "exam_2024sim_c03",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》一、选择题第3题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "二元关系",
        "自反性"
      ],
      "question": "设集合 $X = \\{a, b, c\\}$，$X$ 上的二元关系 $R = \\{(a,a), (b,b), (c,c), (a,b)\\}$，则 $R$ 是 $X$ 上的什么关系？\nA. 自反\nB. 反自反\nC. 对称\nD. 全等",
      "answer": "A。对所有 $x \\in X$ 均有 $(x, x) \\in R$，故 $R$ 是自反关系；因 $(a,b) \\in R$ 而 $(b,a) \\notin R$，故不对称；因含 $(a,a)$，故非反自反。",
      "note": ""
    },
    {
      "id": "exam_2024sim_c07",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》一、选择题第7题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "偏序集",
        "上界"
      ],
      "question": "集合 $X = \\{1, 2, 3, 6, 12, 24\\}$，偏序关系为整除关系，子集 $A = \\{2, 3\\}$，则 $A$ 的上界为多少？\nA. $6$\nB. $12$\nC. $24$\nD. 以上均是",
      "answer": "D。在整除偏序下，$6, 12, 24$ 均可被 $2$ 和 $3$ 整除，因此都是子集 $A = \\{2, 3\\}$ 的上界（其中 $6$ 是最小上界/上确界）。",
      "note": ""
    },
    {
      "id": "exam_2024sim_c10",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》一、选择题第10题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "等价关系计数",
        "集合划分",
        "贝尔数"
      ],
      "question": "若集合 $A$ 的基数为 $4$，则其上的等价关系至多有_____个。\nA. $5$\nB. $8$\nC. $9$\nD. $15$",
      "answer": "D。等价关系与集合划分一一对应，$|A| = 4$ 时的划分数为第四个贝尔数 $B_4 = S(4,1)+S(4,2)+S(4,3)+S(4,4) = 1 + 7 + 6 + 1 = 15$。",
      "note": ""
    },
    {
      "id": "exam_2024sim_f01",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》二、填空题第1题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "传递闭包",
        "二元关系"
      ],
      "question": "设 $X = \\{a, b, c, d\\}$，$R = \\{(a,b), (b,c), (c,a)\\}$，则 $R$ 的传递闭包 $R^+ =$________。",
      "answer": "$\\{(a,b),(b,c),(c,a),(a,c),(b,a),(c,b),(a,a),(b,b),(c,c)\\}$。",
      "note": ""
    },
    {
      "id": "exam_2024sim_s02",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》三、简答题第2题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "等价关系",
        "商集",
        "偏序关系"
      ],
      "question": "设 $R$ 是 $X$ 的自反且传递的二元关系，在 $X$ 上定义二元关系 $\\sim$：$x \\sim y \\iff xRy \\land yRx$。\n(1) 证明：$\\sim$ 是 $X$ 上的等价关系。\n(2) 在商集 $X / \\sim$ 上定义二元关系 $\\le$：$[a] \\le [b] \\iff aRb$。证明：$\\le$ 是 $X / \\sim$ 上的偏序关系。",
      "answer": "(1) 【证明】对于任意的 $x \\in X$，因为 $R$ 自反故 $xRx$，所以 $x \\sim x$，因此 $\\sim$ 是自反的。\n假设 $x \\sim y$，则 $xRy$ 且 $yRx$，因此 $yRx$ 且 $xRy$，即 $y \\sim x$，故 $\\sim$ 是对称的。\n假设 $x \\sim y$ 且 $y \\sim z$，则 $xRy, yRx$ 且 $yRz, zRy$，因为 $R$ 是传递的，所以 $xRz$ 且 $zRx$，从而有 $x \\sim z$，故 $\\sim$ 是传递的。\n综上，$\\sim$ 是 $X$ 上的等价关系。\n\n(2) 【证明】（先验证良定义性：若 $a' \\sim a$ 且 $b' \\sim b$，由 $a'Ra, aRb, bRb'$ 及 $R$ 传递得 $a'Rb'$，反之亦然，故 $\\le$ 的定义不依赖于代表元的选取。）\n① 自反性：对于任意的 $[a] \\in X / \\sim$，因为 $R$ 是 $X$ 上的自反关系，所以 $aRa$，于是 $[a] \\le [a]$；\n② 反对称性：对于任意的 $[a], [b] \\in X / \\sim$，如果 $[a] \\le [b]$ 且 $[b] \\le [a]$，则 $aRb$ 且 $bRa$，即 $a \\sim b$（$a$ 与 $b$ 在同一个等价类中），故 $[a] = [b]$；\n③ 传递性：对于任意的 $[a], [b], [c] \\in X / \\sim$，如果 $[a] \\le [b]$ 且 $[b] \\le [c]$，则 $aRb$ 且 $bRc$，由 $R$ 的传递性知 $aRc$，于是 $[a] \\le [c]$。\n综上，$\\le$ 是 $X / \\sim$ 上的偏序关系。",
      "note": ""
    },
    {
      "id": "exam_2025a_03",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "exam_main",
      "source_detail": "《2025秋离散数学A卷回忆题》第3题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "自反传递关系",
        "等价关系",
        "商集",
        "偏序关系"
      ],
      "question": "设 $R$ 是 $X$ 上自反且传递的二元关系，定义 $x \\sim y$ 当且仅当 $xRy$ 且 $yRx$。先证 $\\sim$ 是 $X$ 上的等价关系，再证 $[a] \\le [b] \\iff aRb$ 在商集 $X / \\sim$ 上定义了一个偏序关系。",
      "answer": "【证明】\n1. 证明 $\\sim$ 是等价关系：\n- **自反性**：对任意 $x \\in X$，因 $R$ 自反故 $xRx$，从而 $x \\sim x$；\n- **对称性**：若 $x \\sim y$，则 $xRy$ 且 $yRx$，从而 $yRx$ 且 $xRy$，故 $y \\sim x$；\n- **传递性**：若 $x \\sim y$ 且 $y \\sim z$，则有 $xRy, yRz$ 及 $zRy, yRx$。由 $R$ 的传递性得 $xRz$ 且 $zRx$，从而 $x \\sim z$。\n故 $\\sim$ 是 $X$ 上的等价关系。\n\n2. 证明 $\\le$ 的良定义性及偏序性：\n- **良定义性**：若 $a' \\sim a$ 且 $b' \\sim b$，则由 $aRb$ 可沿 $a'Ra, aRb, bRb'$ 及 $R$ 的传递性推得 $a'Rb'$；对称地，由 $a'Rb'$ 可沿 $aRa', a'Rb', b'Rb$ 推得 $aRb$。故关系 $\\le$ 的定义不依赖于等价类代表元的选取。\n- **自反性**：对任意 $[a] \\in X / \\sim$，由 $aRa$ 得 $[a] \\le [a]$；\n- **反对称性**：若 $[a] \\le [b]$ 且 $[b] \\le [a]$，则 $aRb$ 且 $bRa$，即 $a \\sim b$，故 $[a] = [b]$；\n- **传递性**：若 $[a] \\le [b]$ 且 $[b] \\le [c]$，则 $aRb$ 且 $bRc$，由 $R$ 的传递性得 $aRc$，故 $[a] \\le [c]$。\n综上，$\\le$ 是商集 $X / \\sim$ 上的偏序关系。",
      "note": ""
    },
    {
      "id": "exam_2025wt_02",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "exam_main",
      "source_detail": "《2025秋问天讲师团模拟试题》一、解答题第2题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "二元关系",
        "偏序集",
        "极大元与最大元",
        "传递闭包"
      ],
      "question": "I. 如果 $X = \\{1, 2, 3, 4\\}$，那通常小于等于号 $\\le$ 这个二元关系的序对集合是什么？\nII. 在集合 $X = \\{1, 2, 4, 8, 16\\}$ 中，在“整除”这一偏序关系下，元素 $16$ 是这个集合的极大元素还是最大元素？或者两者都是？\nIII. 设 $R \\subseteq X \\times X$，证明：\n$$R^+ = \\bigcup_{n=1}^{+\\infty} R^n.$$",
      "answer": "【参考解答】\nI. 序对集合为：\n$$R_\\le = \\{(1,1), (1,2), (1,3), (1,4), (2,2), (2,3), (2,4), (3,3), (3,4), (4,4)\\}.$$\n\nII. 两者都是。因为 $X$ 中的每个元素 $1, 2, 4, 8, 16$ 都能整除 $16$，所以 $16$ 是最大元素；同时不存在 $X$ 中异于 $16$ 的元素能被 $16$ 整除，故 $16$ 也是极大元素（偏序集若有最大元素，则该元素必同时是唯一的极大元素）。\n\nIII. 【证明】设 $S = \\bigcup_{n=1}^{+\\infty} R^n$。由传递闭包的定义，$R^+$ 是包含 $R$ 的最小传递关系。只需证明：\n(1) $R \\subseteq S$：当 $n = 1$ 时 $R^1 = R \\subseteq S$。\n(2) $S$ 是传递关系：任取 $(x, y) \\in S$ 和 $(y, z) \\in S$，则存在正整数 $m, k \\ge 1$ 使得 $(x, y) \\in R^m$ 且 $(y, z) \\in R^k$。由复合关系的定义，$(x, z) \\in R^m \\circ R^k = R^{m+k} \\subseteq S$，故 $S$ 满足传递性。从而 $R^+ \\subseteq S$。\n(3) 最小性（$S \\subseteq R^+$）：设 $T$ 是任意包含 $R$ 的传递关系（特别可取 $T = R^+$），用数学归纳法证明对一切 $n \\ge 1$ 有 $R^n \\subseteq T$：\n- $n = 1$ 时，$R^1 = R \\subseteq T$；\n- 假设 $R^n \\subseteq T$，若 $(x, z) \\in R^{n+1} = R^n \\circ R$，则存在 $y \\in X$ 使得 $(x, y) \\in R^n \\subseteq T$ 且 $(y, z) \\in R \\subseteq T$，由 $T$ 的传递性得 $(x, z) \\in T$，即 $R^{n+1} \\subseteq T$。\n因此对所有 $n \\ge 1$ 均有 $R^n \\subseteq R^+$，故 $S = \\bigcup_{n=1}^{+\\infty} R^n \\subseteq R^+$。\n综上，$R^+ = \\bigcup_{n=1}^{+\\infty} R^n$。",
      "note": ""
    },
    {
      "id": "hw_ch03_01",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "hw_26fall",
      "source_detail": "26秋第3章作业第1题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "偏序集",
        "最大元素",
        "极大元素",
        "最长链"
      ],
      "question": "设 $X$ 是一个有穷集合，$(X, \\le)$ 是一个偏序集，试证明：如果 $(X, \\le)$ 有最大元素，则 $(X, \\le)$ 的最大元素一定是其最长链的最大元素。试构造一个偏序集 $(Y, \\le)$，使得 $(Y, \\le)$ 中有唯一的极大元素，但 $(Y, \\le)$ 中既没有最大元素也没有最小元素。",
      "answer": "【证明与参考解答】\n1. **证明**：采用反证法。设 $a$ 是 $(X, \\le)$ 的最大元素，即对任意 $x \\in X$ 均有 $x \\le a$。假设 $(X, \\le)$ 的某条最长链 $A$ 的最大元素不是 $a$（或者 $a \\notin A$），则对 $A$ 中所有元素 $x$ 均有 $x < a$，从而 $A \\cup \\{a\\}$ 构成 $(X, \\le)$ 的一条严格比 $A$ 更长的链，与 $A$ 是最长链矛盾。因此，$(X, \\le)$ 的最大元素 $a$ 一定是其最长链的最大元素。\n\n2. **构造【参考解答】**：\n   取 $Y = \\mathbb{Z} \\cup \\{a\\}$，其中 $a \\notin \\mathbb{Z}$。在 $Y$ 上定义二元关系 $\\le$ 为：\n   $$x \\le y \\iff (x, y \\in \\mathbb{Z} \\text{ 且 } x \\le_{\\mathbb{Z}} y) \\text{ 或 } (x = y = a),$$\n   其中 $\\le_{\\mathbb{Z}}$ 为整数集上的通常大小关系。\n   容易验证 $(Y, \\le)$ 满足自反性、反对称性与传递性，故 $(Y, \\le)$ 是偏序集。且：\n   - 对任意 $k \\in \\mathbb{Z}$，都有 $k < k + 1$，故没有整数是极大元素；而没有任何 $y \\neq a$ 满足 $a \\le y$，故 $a$ 是 $(Y, \\le)$ 中**唯一的极大元素**。\n   - 因为 $0$ 与 $a$ 不可比（$0 \\not\\le a$），$a$ 不是最大元素，且整数集中也无最大元素，故 $(Y, \\le)$ **没有最大元素**。\n   - 对任意 $k \\in \\mathbb{Z}$ 均有 $k - 1 < k$，且 $a$ 与 $0$ 不可比（$a \\not\\le 0$），故 $(Y, \\le)$ **没有最小元素**。",
      "note": "注意 26 秋作业在 23 级基础上增加了“也没有最小元素”的要求，因此不能直接取 $(\\mathbb{N}\\cup\\{i\\}, \\le)$（该集有最小元素），应将 $\\mathbb{N}$ 改为 $\\mathbb{Z}$ 或 $(-\\infty, 0)$。"
    },
    {
      "id": "hw_ch03_02",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "hw_26fall",
      "source_detail": "26秋第3章作业第2题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "等价关系",
        "划分",
        "等价类"
      ],
      "question": "设 $R_1, R_2$ 是 $X$ 上的等价关系，$C_1, C_2$ 是 $R_1, R_2$ 导出的划分，试证：$C_1$ 的每个划分块都包含在 $C_2$ 的某个划分块中 $\\Leftrightarrow R_1 \\subseteq R_2$。",
      "answer": "【参考解答】\n记 $x \\in X$ 关于 $R_1$、$R_2$ 的等价类分别为 $[x]_{R_1}$ 和 $[x]_{R_2}$，则 $C_1 = \\{[x]_{R_1} \\mid x \\in X\\}$，$C_2 = \\{[x]_{R_2} \\mid x \\in X\\}$。\n\n- **($\\Rightarrow$) 必要性**：假设 $C_1$ 的每个划分块都包含在 $C_2$ 的某个划分块中。\n  任取 $(x, y) \\in R_1$，则 $y \\in [x]_{R_1} \\in C_1$。由假设，存在某划分块 $[z]_{R_2} \\in C_2$ 使得 $[x]_{R_1} \\subseteq [z]_{R_2}$。\n  因为 $R_1$ 是等价关系（自反），有 $x \\in [x]_{R_1}$，故 $x \\in [z]_{R_2}$；又 $y \\in [x]_{R_1}$，故 $y \\in [z]_{R_2}$。\n  由 $x, y$ 同属于 $R_2$ 的等价类 $[z]_{R_2}$，知 $(x, y) \\in R_2$（因为 $x R_2 z$ 且 $z R_2 y \\implies x R_2 y$）。\n  因此 $R_1 \\subseteq R_2$。\n\n- **($\\Leftarrow$) 充分性**：假设 $R_1 \\subseteq R_2$。\n  任取 $C_1$ 中的一个划分块 $[x]_{R_1}$（其中 $x \\in X$）。对任意 $y \\in [x]_{R_1}$，有 $(x, y) \\in R_1 \\subseteq R_2$，从而 $y \\in [x]_{R_2}$。\n  因此 $[x]_{R_1} \\subseteq [x]_{R_2} \\in C_2$，即 $C_1$ 的每个划分块都包含在 $C_2$ 的某个划分块中。\n\n综上，命题得证。",
      "note": ""
    },
    {
      "id": "hw_ch03_03",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "hw_26fall",
      "source_detail": "26秋第3章作业第3题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "等价关系",
        "传递闭包",
        "偏序关系",
        "关系交"
      ],
      "question": "试证明：\n(1) 设 $R, S$ 是 $X$ 上的等价关系，则 $(R \\cup S)^+$ 是 $X$ 上的等价关系；\n(2) 设 $R$ 和 $S$ 是集合 $X$ 上的偏序关系，则 $R \\cap S$ 是 $X$ 上的偏序关系。",
      "answer": "【参考解答】\n(1) 记 $T = R \\cup S$，则 $(R \\cup S)^+ = T^+ = \\bigcup_{n=1}^{\\infty} T^n$。依次验证自反性、对称性与传递性：\n- **自反性**：对 $\\forall x \\in X$，因 $R$ 是等价关系，故 $(x, x) \\in R \\subseteq R \\cup S \\subseteq (R \\cup S)^+$，所以 $(R \\cup S)^+$ 是自反的。\n- **对称性**：首先，由 $R, S$ 均对称知 $T = R \\cup S$ 是对称的：若 $(x, y) \\in R \\cup S$，则 $(x, y) \\in R$ 或 $(x, y) \\in S$，从而 $(y, x) \\in R$ 或 $(y, x) \\in S$，即 $(y, x) \\in T$。\n  下面用数学归纳法证明对一切 $n \\ge 1$，$T^n$ 都是对称的：当 $n = 1$ 时已证；设 $T^k$ 对称，若 $(x, y) \\in T^{k+1} = T^k \\cdot T$，则 $\\exists z \\in X$ 使 $(x, z) \\in T^k$ 且 $(z, y) \\in T$，由归纳假设及 $T$ 的对称性有 $(y, z) \\in T$ 且 $(z, x) \\in T^k$，故 $(y, x) \\in T \\cdot T^k = T^{k+1}$。\n  因此对任意 $(x, y) \\in (R \\cup S)^+$，存在 $n \\ge 1$ 使 $(x, y) \\in T^n$，从而 $(y, x) \\in T^n \\subseteq (R \\cup S)^+$，即 $(R \\cup S)^+$ 是对称的。\n- **传递性**：由传递闭包的定义，任何关系 $T$ 的传递闭包 $T^+$ 必满足传递性（若 $(x, y) \\in T^m$ 且 $(y, z) \\in T^n$，则 $(x, z) \\in T^{m+n} \\subseteq T^+$）。\n综上，$(R \\cup S)^+$ 是 $X$ 上的等价关系。\n\n(2) 依次验证 $R \\cap S$ 的自反性、反对称性与传递性：\n- **自反性**：对 $\\forall x \\in X$，因 $R, S$ 均为偏序关系，故 $(x, x) \\in R$ 且 $(x, x) \\in S$，从而 $(x, x) \\in R \\cap S$。\n- **反对称性**：若 $(x, y) \\in R \\cap S$ 且 $(y, x) \\in R \\cap S$，则 $(x, y) \\in R$ 且 $(y, x) \\in R$，由 $R$ 的反对称性得 $x = y$。\n- **传递性**：若 $(x, y) \\in R \\cap S$ 且 $(y, z) \\in R \\cap S$，则 $(x, y), (y, z) \\in R$ 且 $(x, y), (y, z) \\in S$。由 $R, S$ 的传递性得 $(x, z) \\in R$ 且 $(x, z) \\in S$，从而 $(x, z) \\in R \\cap S$。\n综上，$R \\cap S$ 是 $X$ 上的偏序关系。",
      "note": "注意：$R \\cup S$ 本身一般不是等价关系（不满足传递性），其传递闭包 $(R \\cup S)^+$ 才是包含 $R$ 和 $S$ 的最小等价关系；而偏序关系对交封闭，但对并一般不封闭。"
    },
    {
      "id": "hw_ch03_04",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "hw_26fall",
      "source_detail": "26秋第3章作业第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "置换",
        "循环分解",
        "共轭等价类",
        "整数分拆"
      ],
      "question": "设 $S_n$ 是全体 $n$ 阶置换的集合，$\\forall \\sigma \\in S_n$，$b_i(\\sigma)$ 表示 $\\sigma$ 分解为不相交循环置换的乘积时其中所包含的 $i$-循环置换的个数，则 $1^{b_1(\\sigma)} 2^{b_2(\\sigma)} \\cdots n^{b_n(\\sigma)}$ 称为 $\\sigma$ 的型，记为 $\\mathrm{Type}(\\sigma)$。例如，假设 $\\sigma = (1258)(367)(4)(9)$，则 $\\mathrm{Type}(\\sigma) = 1^2 3^1 4^1$。在 $S_n$ 上定义共轭关系 $R$，$\\forall \\sigma, \\tau \\in S_n$，$\\sigma R \\tau \\Leftrightarrow \\mathrm{Type}(\\sigma) = \\mathrm{Type}(\\tau)$。\n(1) 试证明：$R$ 是等价关系。\n(2) 求 $S_5$ 关于共轭关系 $R$ 的等价类。",
      "answer": "【参考解答】\n(1) 依次验证自反性、对称性与传递性：\n- **自反性**：对 $\\forall \\sigma \\in S_n$，显然 $\\mathrm{Type}(\\sigma) = \\mathrm{Type}(\\sigma)$，故 $\\sigma R \\sigma$，即 $R$ 是自反的。\n- **对称性**：对 $\\forall \\sigma, \\tau \\in S_n$，若 $\\sigma R \\tau$，则 $\\mathrm{Type}(\\sigma) = \\mathrm{Type}(\\tau)$，从而 $\\mathrm{Type}(\\tau) = \\mathrm{Type}(\\sigma)$，即 $\\tau R \\sigma$，故 $R$ 是对称的。\n- **传递性**：对 $\\forall \\sigma, \\tau, \\rho \\in S_n$，若 $\\sigma R \\tau$ 且 $\\tau R \\rho$，则 $\\mathrm{Type}(\\sigma) = \\mathrm{Type}(\\tau)$ 且 $\\mathrm{Type}(\\tau) = \\mathrm{Type}(\\rho)$，从而 $\\mathrm{Type}(\\sigma) = \\mathrm{Type}(\\rho)$，即 $\\sigma R \\rho$，故 $R$ 是传递的。\n综上，$R$ 是 $S_n$ 上的等价关系。\n\n(2) $S_5$ 中每个置换 $\\sigma$ 的型 $1^{b_1} 2^{b_2} 3^{b_3} 4^{b_4} 5^{b_5}$ 满足 $\\sum_{i=1}^5 i\\,b_i = 5$（$b_i \\in \\mathbb{Z}_{\\ge 0}$），对应于整数 $5$ 的所有分拆，共有 $p(5) = 7$ 种不同的型，因此 $S_5 / R$ 共有 $7$ 个等价类（元素总数为 $1 + 10 + 15 + 20 + 20 + 30 + 24 = 120 = 5!$）：\n\n1. **型 $1^5$**（分拆 $5 = 1+1+1+1+1$，含 $1$ 个置换）：\n   $$C_1 = \\{I\\} = \\{(1)(2)(3)(4)(5)\\}$$\n2. **型 $1^3 2^1$**（分拆 $5 = 2+1+1+1$，所有对换，共 $\\binom{5}{2} = 10$ 个）：\n   $$C_2 = \\{(ab) \\mid 1 \\le a < b \\le 5\\}$$\n   （即 $(12),(13),(14),(15),(23),(24),(25),(34),(35),(45)$）。\n3. **型 $1^1 2^2$**（分拆 $5 = 2+2+1$，两个不相交对换的乘积，共 $\\frac{1}{2}\\binom{5}{2}\\binom{3}{2} = 15$ 个）：\n   $$C_3 = \\{(ab)(cd) \\mid a,b,c,d \\in \\{1,2,3,4,5\\} \\text{ 互不相同}\\}$$\n4. **型 $1^2 3^1$**（分拆 $5 = 3+1+1$，所有 $3$-循环，共 $\\binom{5}{3}\\cdot 2! = 20$ 个）：\n   $$C_4 = \\{(abc) \\mid a,b,c \\in \\{1,2,3,4,5\\} \\text{ 互不相同}\\}$$\n5. **型 $2^1 3^1$**（分拆 $5 = 3+2$，一个 $3$-循环与一个不相交对换的乘积，共 $\\binom{5}{3}\\cdot 2! \\cdot 1 = 20$ 个）：\n   $$C_5 = \\{(abc)(de) \\mid \\{a,b,c,d,e\\} = \\{1,2,3,4,5\\}\\}$$\n6. **型 $1^1 4^1$**（分拆 $5 = 4+1$，所有 $4$-循环，共 $\\binom{5}{4}\\cdot 3! = 30$ 个）：\n   $$C_6 = \\{(abcd) \\mid a,b,c,d \\in \\{1,2,3,4,5\\} \\text{ 互不相同}\\}$$\n7. **型 $5^1$**（分拆 $5 = 5$，所有 $5$-循环，共 $4! = 24$ 个）：\n   $$C_7 = \\{(abcde) \\mid \\{a,b,c,d,e\\} = \\{1,2,3,4,5\\}\\}$$",
      "note": "【真题复现提示】本题为哈工大 23 秋期末 A 卷原题！第 (2) 问务必枚举全部 $7$ 个等价类（对应 $5$ 的所有整数分拆），并建议写出每个等价类的结构通式与元素个数（求和验证 $1+10+15+20+20+30+24=120$ 以防遗漏）。"
    },
    {
      "id": "hw_ch03_05",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "hw_26fall",
      "source_detail": "26秋第3章作业第5题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "偏序关系",
        "邻接矩阵",
        "Hasse图",
        "上确界与下确界"
      ],
      "question": "设 $X = \\{a, b, c, d, e, f, g, h, i\\}$，$R \\subseteq X \\times X$，$R$ 的邻接矩阵如下表所示（空白处为 $0$）：\n$$\\begin{array}{c|ccccccccc}\n & a & b & c & d & e & f & g & h & i \\\\ \\hline\na & 1 & & & & & 1 & & & \\\\\nb & & 1 & 1 & & & 1 & & & \\\\\nc & & & 1 & & & & & & \\\\\nd & & 1 & 1 & 1 & & 1 & & 1 & 1 \\\\\ne & & & 1 & & 1 & & & & 1 \\\\\nf & & & & & & 1 & & & \\\\\ng & & & & & & 1 & 1 & & \\\\\nh & & & 1 & & & 1 & & 1 & 1 \\\\\ni & & & & & & & & & 1\n\\end{array}$$\n试证明 $R$ 是一个偏序关系，画出 $(X, R)$ 的 Hasse 图，求 $\\{b, h\\}$ 的上界、下界、上确界和下确界。",
      "answer": "【参考解答】\n由邻接矩阵写出各元素的后继集 $R(x) = \\{y \\in X \\mid (x, y) \\in R\\}$：\n$$R(a)=\\{a,f\\},\\; R(b)=\\{b,c,f\\},\\; R(c)=\\{c\\},\\; R(d)=\\{b,c,d,f,h,i\\},$$\n$$R(e)=\\{c,e,i\\},\\; R(f)=\\{f\\},\\; R(g)=\\{f,g\\},\\; R(h)=\\{c,f,h,i\\},\\; R(i)=\\{i\\}.$$\n\n1. **证明 $R$ 是偏序关系**：\n   - **自反性**：邻接矩阵的主对角线元素全为 $1$，即 $\\forall x \\in X,\\; (x, x) \\in R$，故 $R$ 是自反的。\n   - **反对称性**：对任意 $x \\neq y \\in X$，检验矩阵对称位置 $(x, y)$ 与 $(y, x)$（即 $M_{xy} \\cdot M_{yx} = 0$）：除对角线外没有任何一对元素同时为 $1$（例如若取拓扑序 $d, b, h, e, a, g, c, f, i$ 排列矩阵，矩阵为严格上三角加对角元 $1$），故不存在 $x \\neq y$ 使 $(x, y) \\in R$ 且 $(y, x) \\in R$，即 $R$ 是反对称的。\n   - **传递性**：逐项检验（非自反序偶只需检查非末端元 $a, b, d, e, g, h$）：\n     - $a \\to f$ 且 $R(f) = \\{f\\} \\subseteq R(a)$；\n     - $b \\to c, f$ 且 $R(c) \\cup R(f) = \\{c, f\\} \\subseteq R(b)$；\n     - $d \\to b, c, f, h, i$ 且 $R(b) \\cup R(c) \\cup R(f) \\cup R(h) \\cup R(i) = \\{b, c, f, h, i\\} \\subseteq R(d)$；\n     - $e \\to c, i$ 且 $R(c) \\cup R(i) = \\{c, i\\} \\subseteq R(e)$；\n     - $g \\to f$ 且 $R(f) = \\{f\\} \\subseteq R(g)$；\n     - $h \\to c, f, i$ 且 $R(c) \\cup R(f) \\cup R(i) = \\{c, f, i\\} \\subseteq R(h)$。\n     故对任意 $x, y, z \\in X$，若 $(x, y) \\in R$ 且 $(y, z) \\in R$，必有 $(x, z) \\in R$，即 $R$ 是传递的。\n   综上，$R$ 是 $X$ 上的偏序关系。\n\n2. **$(X, R)$ 的 Hasse 图**：\n   按“$(x, y) \\in R$ 表示 $x \\le y$（$y$ 在 $x$ 上方）”约定，去除自反环及所有可由传递性推出的边（即 $d \\to c, d \\to f, d \\to i$），得到覆盖关系（Hasse 图的全部有向向上边）：\n   - 底层（极小元）：$a, d, e, g$；\n   - 中层：$b, h$（均覆盖 $d$，即连边 $d \\text{—} b$，$d \\text{—} h$）；\n   - 顶层（极大元）：$c, f, i$，覆盖边为：\n     - $a \\text{—} f$，$g \\text{—} f$；\n     - $b \\text{—} c$，$b \\text{—} f$；\n     - $h \\text{—} c$，$h \\text{—} f$，$h \\text{—} i$；\n     - $e \\text{—} c$，$e \\text{—} i$。\n   （Hasse 图中共 $9$ 个顶点、$11$ 条覆盖边：$(a,f), (g,f), (d,b), (d,h), (b,c), (b,f), (h,c), (h,f), (h,i), (e,c), (e,i)$，每条边由前者向上连向后者。）\n\n3. **$\\{b, h\\}$ 的界与确界**：\n   - **上界**：$\\{x \\in X \\mid b R x \\land h R x\\} = R(b) \\cap R(h) = \\{b, c, f\\} \\cap \\{c, f, h, i\\} = \\{c, f\\}$；\n   - **上确界（最小上界）**：因 $c$ 与 $f$ 互不可比，上界集合 $\\{c, f\\}$ 中没有最小元，故**不存在**；\n   - **下界**：$\\{x \\in X \\mid x R b \\land x R h\\} = \\{b, d\\} \\cap \\{d, h\\} = \\{d\\}$；\n   - **下确界（最大下界）**：下界集合只有一个元素 $d$，故下确界为 **$d$**。",
      "note": "教材约定 $(x, y) \\in R \\iff x \\le y$，画 Hasse 图时 $y$ 在 $x$ 上方；切记删除因传递性产生的冗余边 $(d, c), (d, f), (d, i)$。"
    },
    {
      "id": "tbex_ch03_01",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.2.2节 例3.7（书P74）",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "二元关系性质",
        "自反性",
        "反自反性"
      ],
      "question": "设 $X=\\{a,b,c\\}$，判断下列关系中的自反性与反自反性：\n(1) $R_1=\\{(a,a),(b,b),(c,c),(a,b),(b,a)\\}$；\n(2) $R_2=\\{(a,a),(b,b),(a,b),(b,a)\\}$；\n(3) $R_3=\\{(a,b),(b,a),(c,a)\\}$；\n(4) $R_4=\\{(a,b),(b,a),(c,c)\\}$。",
      "answer": "(1) $R_1$ 是自反的，不是反自反的（因为 $I_X=\\{(a,a),(b,b),(c,c)\\}\\subseteq R_1$）。\n(2) $R_2$ 既不是自反的，也不是反自反的（因为 $(c,c)\\notin R_2$ 故不自反，而 $(a,a)\\in R_2$ 故不反自反）。\n(3) $R_3$ 是反自反的，不是自反的（因为 $I_X \\cap R_3 = \\varnothing$，即对任意 $x\\in X$ 均有 $(x,x)\\notin R_3$）。\n(4) $R_4$ 既不是自反的，也不是反自反的（因为 $(a,a)\\notin R_4$ 故不自反，而 $(c,c)\\in R_4$ 故不反自反）。",
      "note": "自反性与反自反性并非“非此即彼”，存在既不自反也不反自反的关系（如 $R_2, R_4$）；只有当 $X=\\varnothing$ 时空关系才同时满足自反与反自反。"
    },
    {
      "id": "tbex_ch03_02",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.2.2节 例3.9（书P74）",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "二元关系性质",
        "对称性",
        "反对称性"
      ],
      "question": "设 $X=\\{a,b,c\\}$，判断下列关系的对称性与反对称性：\n(1) $R_1=\\{(a,b),(b,a),(c,c)\\}$；\n(2) $R_2=\\{(a,b),(b,c),(c,c)\\}$；\n(3) $R_3=\\{(a,a),(b,b),(c,c)\\}$。",
      "answer": "(1) $R_1$ 是对称的，不是反对称的（因为 $(a,b)\\in R_1$ 且 $(b,a)\\in R_1$，但 $a\\neq b$）。\n(2) $R_2$ 是反对称的，不是对称的（不存在 $x\\neq y$ 使得 $(x,y)\\in R_2$ 且 $(y,x)\\in R_2$；而 $(a,b)\\in R_2$ 但 $(b,a)\\notin R_2$）。\n(3) $R_3$ 既是对称的，又是反对称的（只包含对角线元素 $(x,x)$，对称性与反对称性条件均满足）。",
      "note": "对称性与反对称性不是互斥的：恒等关系 $I_X$（及其子集）既对称又反对称；也存在既不对称也不反对称的关系。"
    },
    {
      "id": "tbex_ch03_03",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.2.2节 例3.11（书P75）",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "空关系",
        "二元关系性质",
        "虚真命题"
      ],
      "question": "设 $X$ 为非空集合，判断空关系 $R=\\varnothing$ 在 $X$ 上具有哪些基本性质（自反性、反自反性、对称性、反对称性、传递性）。",
      "answer": "在非空集合 $X$ 上，空关系 $R=\\varnothing$：\n(1) 不是自反的（因 $X\\neq\\varnothing$，存在 $x\\in X$ 使 $(x,x)\\notin\\varnothing$）；\n(2) 是反自反的（对任意 $x\\in X$，均有 $(x,x)\\notin\\varnothing$）；\n(3) 是对称的（全称条件蕴涵式前件 $(x,y)\\in\\varnothing$ 恒假，蕴涵式虚真）；\n(4) 是反对称的（前件 $(x,y)\\in\\varnothing \\land (y,x)\\in\\varnothing$ 恒假，蕴涵式虚真）；\n(5) 是传递的（前件 $(x,y)\\in\\varnothing \\land (y,z)\\in\\varnothing$ 恒假，蕴涵式虚真）。",
      "note": "高频易错题：注意题目条件“$X$ 为非空集合”。若 $X=\\varnothing$，则空关系 $\\varnothing$ 同时是自反的。"
    },
    {
      "id": "tbex_ch03_04",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.2.2节 例3.12（书P75）",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "二元关系性质",
        "传递性"
      ],
      "question": "设 $X=\\{a,b,c\\}$，判断 $R_1=\\{(a,b),(b,a),(c,c)\\}$ 和 $R_2=\\{(a,c),(b,a),(b,c)\\}$ 的传递性。",
      "answer": "(1) $R_1$ 不是传递的。因为 $(a,b)\\in R_1$ 且 $(b,a)\\in R_1$，但 $(a,a)\\notin R_1$。\n(2) $R_2$ 是传递的。检验唯一可衔接的序对：$(b,a)\\in R_2$ 且 $(a,c)\\in R_2$，同时 $(b,c)\\in R_2$；其余情形前件不成立，故 $R_2$ 满足传递性。",
      "note": "检验传递性时不要漏掉 $(a,b)$ 与 $(b,a)$ 衔接导出 $(a,a)$ 的情形。"
    },
    {
      "id": "tbex_ch03_05",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.2.2节 例3.13（书P75-76）",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "关系计数",
        "自反与对称",
        "反对称性",
        "容斥原理"
      ],
      "question": "设 $X=\\{a_1,a_2,\\dots,a_n\\}$，求下列集合的基数：\n(1) $\\mathscr{A}=\\{R \\mid R\\subseteq X\\times X, R\\text{ 是自反的}\\}$；\n(2) $\\mathscr{B}=\\{R \\mid R\\subseteq X\\times X, R\\text{ 是反自反的}\\}$；\n(3) $\\mathscr{C}=\\{R \\mid R\\subseteq X\\times X, R\\text{ 是对称的}\\}$；\n(4) $\\mathscr{D}=\\{R \\mid R\\subseteq X\\times X, R\\text{ 是反对称的}\\}$；\n(5) $\\mathscr{E}=\\{R \\mid R\\subseteq X\\times X, R\\text{ 是自反且对称的}\\}$；\n(6) $\\mathscr{F}=\\{R \\mid R\\subseteq X\\times X, R\\text{ 是自反或对称的}\\}$。",
      "answer": "【解】关系矩阵共有 $n^2$ 个位置（主对角线 $n$ 个，非对角线 $n^2-n$ 个）：\n(1) 自反关系要求主对角线 $n$ 个元素全在 $R$ 中，其余 $n^2-n$ 个元素任取，故 $|\\mathscr{A}|=2^{n^2-n}$。\n(2) 反自反关系要求主对角线 $n$ 个元素全不在 $R$ 中，其余 $n^2-n$ 个元素任取，故 $|\\mathscr{B}|=2^{n^2-n}$。\n(3) 对称关系在主对角线 $n$ 个位置上可任取，非对角线位置成对 $\\{(a_i,a_j),(a_j,a_i)\\}$（共 $(n^2-n)/2$ 对）每对同取或同不取，故 $|\\mathscr{C}|=2^{n+(n^2-n)/2}=2^{(n^2+n)/2}$。\n(4) 反对称关系中，当 $i\\neq j$ 时 $(a_i,a_j)$ 与 $(a_j,a_i)$ 不能同时属于 $R$，每对有 3 种情况：\n① $(a_i,a_j)\\in R, (a_j,a_i)\\notin R$；\n② $(a_i,a_j)\\notin R, (a_j,a_i)\\in R$；\n③ $(a_i,a_j)\\notin R, (a_j,a_i)\\notin R$。\n当 $i=j$ 时 $(a_i,a_i)$ 既可属于 $R$ 也可不属于 $R$（有 2 种情况）。故 $|\\mathscr{D}|=3^{(n^2-n)/2}\\times 2^n$。\n(5) 自反且对称关系固定了主对角线，仅需在 $(n^2-n)/2$ 对非对角线对称位置中任选，故 $|\\mathscr{E}|=2^{(n^2-n)/2}$。\n(6) 由容斥原理，$|\\mathscr{F}|=|\\mathscr{A}\\cup\\mathscr{C}|=|\\mathscr{A}|+|\\mathscr{C}|-|\\mathscr{A}\\cap\\mathscr{C}|=|\\mathscr{A}|+|\\mathscr{C}|-|\\mathscr{E}|=2^{n^2-n}+2^{(n^2+n)/2}-2^{(n^2-n)/2}$。",
      "note": "必考计数模板题。核心思路是将 $X\\times X$ 划分为主对角线 $n$ 个元素和非对角线 $\\frac{n^2-n}{2}$ 对对称无序对。"
    },
    {
      "id": "tbex_ch03_06",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.3.2节 例3.15（书P77）",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "关系的合成",
        "不满足交换律"
      ],
      "question": "设 $X=\\{1,2,3,4\\}$，$R=\\{(1,2),(2,3)\\}$，$S=\\{(1,1),(2,1),(1,3)\\}$，计算 $R\\circ S$ 与 $S\\circ R$。",
      "answer": "按本书定义 3.10（$(x,z)\\in R\\circ S \\iff \\exists y\\in X$ 使得 $(x,y)\\in R$ 且 $(y,z)\\in S$）：\n- 对于 $R\\circ S$：$(1,2)\\in R$ 且 $(2,1)\\in S$ 得到 $(1,1)$；$(2,3)\\in R$ 无以 $3$ 为第一分量的序对在 $S$ 中衔接。因此 $R\\circ S=\\{(1,1)\\}$。\n- 对于 $S\\circ R$：$(1,1)\\in S$ 且 $(1,2)\\in R$ 得到 $(1,2)$；$(2,1)\\in S$ 且 $(1,2)\\in R$ 得到 $(2,2)$；$(1,3)\\in S$ 无以 $3$ 为第一分量的序对在 $R$ 中衔接。因此 $S\\circ R=\\{(1,2),(2,2)\\}$。\n可见一般地，二元关系的合成运算不满足交换律。",
      "note": "注意《离散数学基础教程》采用先左后右的关系合成记号 $R\\circ S$（即 $(x,y)\\in R$ 且 $(y,z)\\in S \\implies (x,z)\\in R\\circ S$），与映射复合习惯从右向左的记法不同，做题需严格遵循本书定义。"
    },
    {
      "id": "tbex_ch03_07",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.4.2节 例3.16（书P81）",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "传递闭包",
        "自反传递闭包"
      ],
      "question": "设 $N=\\{1,2,\\dots\\}$，$\\lessdot\\subseteq N\\times N$ 定义为 $\\forall m,n\\in N, n\\lessdot m \\iff m=n+1$。求传递闭包 $\\lessdot^+$ 与自反传递闭包 $\\lessdot^*$。",
      "answer": "$\\lessdot$ 是自然数间的直接相邻（后继）关系。\n- $\\lessdot^+=\\bigcup_{k=1}^\\infty \\lessdot^k$：$(n,m)\\in \\lessdot^k$ 当且仅当 $m=n+k$（$k\\ge 1$），即 $n < m$，因此 $\\lessdot^+ = <$。\n- $\\lessdot^* = \\lessdot^0 \\cup \\lessdot^+ = I_N \\cup < = \\leqslant$，即通常的小于等于关系。",
      "note": "由直接相邻关系通过求传递闭包得到间接相邻（严格小于）关系。"
    },
    {
      "id": "tbex_ch03_08",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.4.2节 例3.17（书P81）",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "传递闭包",
        "关系幂运算",
        "可达路径长度"
      ],
      "question": "设 $X=\\{a,b,c,d\\}$：\n(1) 若 $R=\\{(a,b),(b,c),(c,a)\\}$，求传递闭包 $R^+$；\n(2) 若 $R=\\{(a,b),(b,c),(c,d),(d,a)\\}$，求 $R^2, R^3, R^4$ 及 $R^+$，并说明其对定理 3.16（$|X|=n$ 时 $R^+=\\bigcup_{i=1}^n R^i$）的意义。",
      "answer": "(1) 依次计算各次幂：\n$R=\\{(a,b),(b,c),(c,a)\\}$，\n$R^2=\\{(a,c),(b,a),(c,b)\\}$，\n$R^3=\\{(a,a),(b,b),(c,c)\\}$，\n$R^4=R$。\n故 $R^+=R\\cup R^2\\cup R^3\\cup R^4=\\{(a,b),(b,c),(c,a),(a,c),(b,a),(c,b),(a,a),(b,b),(c,c)\\}$。\n(2) 当 $R=\\{(a,b),(b,c),(c,d),(d,a)\\}$ 时：\n$R^2=\\{(a,c),(b,d),(c,a),(d,b)\\}$，\n$R^3=\\{(a,d),(b,a),(c,b),(d,c)\\}$，\n$R^4=\\{(a,a),(b,b),(c,c),(d,d)\\}=I_X$。\n于是 $R^+=R\\cup R^2\\cup R^3\\cup R^4=X\\times X$。\n由于直到 $i=4$ 才出现对角线上的新序对 $(a,a),(b,b),(c,c),(d,d)$（此前 $R\\cup R^2\\cup R^3$ 中均不含这些序对），这表明定理 3.16 中 $R^+=\\bigcup_{i=1}^n R^i$ 的上界 $n$ 不能再改善（不能缩小为 $n-1$）。",
      "note": "长度为 $n$ 的有向圈是证明传递闭包幂次上界 $n$ 紧致性的标准反例。"
    },
    {
      "id": "tbex_ch03_09",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.6.2节 例3.26（书P84）",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "等价关系",
        "等价类",
        "映射导出关系"
      ],
      "question": "设有映射 $f: X\\to Y$，利用 $f$ 在 $X$ 上定义一个等价关系 $\\cong_f$：$\n\\forall x_1,x_2\\in X,　x_1\\cong_f x_2 \\iff f(x_1)=f(x_2)。\n$ 试求 $\\cong_f$ 的等价类及等价类个数。",
      "answer": "对于任意 $x\\in X$，设 $y=f(x)\\in f(X)\\subseteq Y$，则与 $x$ 等价的元素恰为所有满足 $f(x')=y$ 的 $x'\\in X$，即原像集 $f^{-1}(\\{y\\})=f^{-1}(y)$。因此 $\\cong_f$ 的全部等价类为\n$$\\{f^{-1}(\\{y\\}) \\mid y\\in f(X)\\}。$$\n由于不同的像 $y\\in f(X)$ 对应的非空原像集互不相交，因此 $\\cong_f$ 至多有 $|Y|$ 个等价类（当 $f$ 为满射时恰有 $|Y|$ 个等价类），精确的等价类个数为 $|f(X)|$。",
      "note": "该等价关系即映射 $f$ 的核 $\\mathrm{Ker}(f)$，是 3.7 节映射分解定理的基础。"
    },
    {
      "id": "tbex_ch03_10",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.6.2节 例3.27（书P85）",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "等价类",
        "商集",
        "映射值域"
      ],
      "question": "设 $X=\\{1,2,3\\}, Y=\\{1,2\\}, Y^X=\\{f\\mid f: X\\to Y\\}$，在 $Y^X$ 上定义二元关系 $\\cong$：$\n\\forall f,g\\in Y^X,　f\\cong g \\iff f(X)=g(X)。\n$ 已知 $\\cong$ 是等价关系。假设值域为 $\\{1\\}$ 的映射为 $f_1$，值域为 $\\{2\\}$ 的映射为 $f_2$，值域为 $\\{1,2\\}$ 的映射为 $f_3,f_4,f_5,f_6,f_7,f_8$，写出 $\\cong$ 的全部等价类。",
      "answer": "共有 $2^3=8$ 个从 $X$ 到 $Y$ 的映射。按值域 $f(X)$ 分类，值域可能是 $\\{1\\}$、$\\{2\\}$ 或 $\\{1,2\\}$，因此 $\\cong$ 共有 3 个等价类：\n(1) $[f_1]=\\{f_1\\}$（常值映射 $f_1(x)\\equiv 1$）；\n(2) $[f_2]=\\{f_2\\}$（常值映射 $f_2(x)\\equiv 2$）；\n(3) $[f_3]=\\{f_3,f_4,f_5,f_6,f_7,f_8\\}$（其余 6 个满射）。",
      "note": "等价类个数等于满射到 $Y$ 的非空子集个数（对应映射的值域种类）。"
    },
    {
      "id": "tbex_ch03_11",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.6.2节 例3.28（书P85）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "等价关系",
        "置换共轭",
        "商集"
      ],
      "question": "设 $S_n$ 是全体 $n$ 阶置换的集合，$\\forall \\sigma\\in S_n$，$b_i(\\sigma)$ 表示 $\\sigma$ 分解为循环置换的乘积时其中所包含的 $i$-循环置换的个数，则 $1^{b_1(\\sigma)} 2^{b_2(\\sigma)}\\cdots n^{b_n(\\sigma)}$ 称为 $\\sigma$ 的型，记为 $\\mathrm{Type}(\\sigma)$。在 $S_n$ 上定义共轭关系 $R$：$\\forall \\sigma,\\tau\\in S_n$，\n$$\\sigma R \\tau \\iff \\mathrm{Type}(\\sigma)=\\mathrm{Type}(\\tau)。$$\n(1) 试证明：$R$ 是等价关系；\n(2) 求 $S_5$ 关于共轭关系 $R$ 的等价类。",
      "answer": "【证明】(1) 只须证明 $R$ 是自反的、对称的和传递的即可。\n① $\\forall \\sigma\\in S_n$，显然 $\\mathrm{Type}(\\sigma)=\\mathrm{Type}(\\sigma)$，因此 $\\sigma R\\sigma$，所以 $R$ 是自反的。\n② $\\forall \\sigma,\\tau\\in S_n$，如果 $\\sigma R\\tau$，则 $\\mathrm{Type}(\\sigma)=\\mathrm{Type}(\\tau)$，亦即 $\\mathrm{Type}(\\tau)=\\mathrm{Type}(\\sigma)$，从而有 $\\tau R\\sigma$，所以 $R$ 是对称的。\n③ $\\forall \\sigma,\\tau,\\gamma\\in S_n$，如果 $\\sigma R\\tau$ 且 $\\tau R\\gamma$，则 $\\mathrm{Type}(\\sigma)=\\mathrm{Type}(\\tau)$ 且 $\\mathrm{Type}(\\tau)=\\mathrm{Type}(\\gamma)$，于是 $\\mathrm{Type}(\\sigma)=\\mathrm{Type}(\\gamma)$，从而有 $\\sigma R\\gamma$，所以 $R$ 是传递的。\n综上 ①～③ 可知，共轭关系 $R$ 是等价关系。\n【解】(2) 置换分解为不相交循环置换乘积时各循环长度之和为 $5$（即整数 $5$ 的所有分拆，共有 $7$ 种型）。根据 $S_5$ 分解为循环置换的乘积后所包含的 $1$-循环、$2$-循环、$3$-循环、$4$-循环、$5$-循环置换的个数，可得 $S_5$ 关于共轭关系 $R$ 的等价类集合（即商集）为：\n$$S_5/R=\\{[1^5],[1^3 2^1],[1^1 2^2],[1^2 3^1],[2^1 3^1],[1^1 4^1],[5^1]\\}$$（其中记号 $[1^{b_1}2^{b_2}\\cdots]$ 表示具有该型的置换构成的等价类）。",
      "note": "等价类数目等于 $n$ 的整数分拆数 $p(n)$，对于 $n=5$ 共有 $7$ 个共轭类。"
    },
    {
      "id": "tbex_ch03_12",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.8.2节 例3.30（书P91）",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "偏序集",
        "整除关系",
        "Hasse图"
      ],
      "question": "对于偏序集 $(\\{2,3,6,12,24,36\\}, \\mid)$（其中“$\\mid$”为整除关系），画出其 Hasse 图。",
      "answer": "偏序集 $(\\{2,3,6,12,24,36\\}, \\mid)$ 的覆盖关系（直接后继）如下：\n- 最底层（极小元）：$2$ 和 $3$；\n- 第 2 层：$6$（同时覆盖 $2$ 和 $3$，有边 $(2,6)$ 和 $(3,6)$）；\n- 第 3 层：$12$（覆盖 $6$，有边 $(6,12)$）；\n- 最顶层（极大元）：$24$ 和 $36$（二者均覆盖 $12$，有边 $(12,24)$ 和 $(12,36)$）。\n【Hasse 图结构描述】（见原书图3.7）：顶点自下而上分四层排列，底端两个孤立点 $2, 3$ 向上汇合于 $6$，$6$ 垂直连线至 $12$，$12$ 向上分叉连线至顶端的 $24$ 和 $36$。",
      "note": "画 Hasse 图时必须省去自反环和由传递性导出的边（如 $(2,12), (2,24)$ 等均不画），只保留覆盖边。"
    },
    {
      "id": "tbex_ch03_13",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.8.2节 例3.31（书P91）",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "偏序集",
        "幂集",
        "包含关系",
        "Hasse图"
      ],
      "question": "分别画出幂集偏序集 $(2^{\\{a\\}}, \\subseteq)$、$(2^{\\{a,b\\}}, \\subseteq)$ 和 $(2^{\\{a,b,c\\}}, \\subseteq)$ 的 Hasse 图。",
      "answer": "幂集按包含关系 $\\subseteq$ 构成偏序集时，集合 $B$ 覆盖集合 $A$ 当且仅当 $A\\subseteq B$ 且 $|B|=|A|+1$。\n(1) $(2^{\\{a\\}}, \\subseteq)$（见原书图3.8(a)）：共 2 层，底层为 $\\varnothing$，顶层为 $\\{a\\}$，覆盖边为 $(\\varnothing, \\{a\\})$。\n(2) $(2^{\\{a,b\\}}, \\subseteq)$（见原书图3.8(b)）：共 3 层菱形结构，底层为 $\\varnothing$，中层为 $\\{a\\}, \\{b\\}$，顶层为 $\\{a,b\\}$；覆盖边为 $(\\varnothing,\\{a\\}), (\\varnothing,\\{b\\}), (\\{a\\},\\{a,b\\}), (\\{b\\},\\{a,b\\})$。\n(3) $(2^{\\{a,b,c\\}}, \\subseteq)$（见原书图3.8(c)）：共 4 层（立方体结构）：\n- 第 1 层（最小元）：$\\varnothing$；\n- 第 2 层（一元子集）：$\\{a\\}, \\{b\\}, \\{c\\}$，均覆盖 $\\varnothing$；\n- 第 3 层（二元子集）：$\\{a,b\\}$ 覆盖 $\\{a\\},\\{b\\}$；$\\{a,c\\}$ 覆盖 $\\{a\\},\\{c\\}$；$\\{b,c\\}$ 覆盖 $\\{b\\},\\{c\\}$；\n- 第 4 层（最大元）：$\\{a,b,c\\}$，覆盖 $\\{a,b\\}, \\{a,c\\}, \\{b,c\\}$。",
      "note": "含 $n$ 个元素的集合其幂集 $(2^S, \\subseteq)$ 的 Hasse 图是 $n$ 维超立方体 $Q_n$。"
    },
    {
      "id": "tbex_ch03_14",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.8.3节 例3.33（书P92）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "格",
        "上确界",
        "下确界",
        "幂集偏序"
      ],
      "question": "设 $S$ 是一个集合，证明 $S$ 的幂集 $2^S$ 对集合的包含关系 $\\subseteq$ 构成的偏序集 $(2^S, \\subseteq)$ 是一个格。",
      "answer": "【证明】$\\forall E, F\\in 2^S$，因为 $E\\subseteq E\\cup F$ 且 $F\\subseteq E\\cup F$，所以 $E\\cup F$ 是 $E$ 与 $F$ 的一个上界。若 $P\\in 2^S$ 是 $E$ 与 $F$ 的任意一个上界，则 $E\\subseteq P$ 且 $F\\subseteq P$，从而 $E\\cup F\\subseteq P$，因此 $\\sup\\{E,F\\}=E\\cup F$，亦即 $E\\lor F=E\\cup F$。\n类似地，$E\\cap F\\subseteq E$ 且 $E\\cap F\\subseteq F$，则 $E\\cap F$ 是 $E$ 与 $F$ 的一个下界。假设 $Q\\in 2^S$ 是 $E$ 与 $F$ 的任意一个下界，则 $Q\\subseteq E$ 且 $Q\\subseteq F$，从而 $Q\\subseteq E\\cap F$，因此 $\\inf\\{E,F\\}=E\\cap F$，亦即 $E\\land F=E\\cap F$。\n根据格的定义（偏序集中任意两元素均存在上确界与下确界），$(2^S, \\subseteq)$ 是一个格。",
      "note": "不仅如此，$(2^S, \\subseteq)$ 还是完备格与布尔格。"
    },
    {
      "id": "tbex_ch03_15",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.8.4节 例3.35（书P94）",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "偏序集",
        "最大最小元",
        "极大极小元"
      ],
      "question": "在 $Z\\cup\\{i\\}$ 中，在整数集 $Z$ 上采用通常的大小偏序 $\\leqslant$，并规定虚数单位 $i$ 满足 $i\\leqslant i$，但 $\\forall x\\in Z$，均有 $i\\not\\leqslant x$ 且 $x\\not\\leqslant i$。说明 $(Z\\cup\\{i\\}, \\leqslant)$ 是偏序集，并指出该偏序集是否存在最大元、最小元、极大元和极小元。",
      "answer": "显然 $\\leqslant$ 在 $Z\\cup\\{i\\}$ 上满足自反性、反对称性和传递性（因 $i$ 不与任何整数可比，故传递性在涉及 $i$ 时前件不成立或平凡成立），因此 $(Z\\cup\\{i\\}, \\leqslant)$ 是偏序集。\n在该偏序集中：\n- 不存在最大元，也不存在最小元（整数集 $Z$ 上下无界，且 $i$ 与整数均不可比）；\n- 存在唯一的极大元 $i$（不存在 $y\\in Z\\cup\\{i\\}$ 使得 $i<y$）；\n- 存在唯一的极小元 $i$（不存在 $y\\in Z\\cup\\{i\\}$ 使得 $y<i$）。",
      "note": "高频反例！一般而言，在**有穷**偏序集中，如果只有唯一的极大（极小）元，那么它一定是最大（最小）元；但在**无穷**偏序集中，“唯一极大元”未必是“最大元”（因为可能存在无限递增链）。"
    },
    {
      "id": "tbex_ch03_16",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.9.1节 例3.37（书P96）",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "形式文法",
        "推导关系",
        "传递闭包",
        "形式语言"
      ],
      "question": "设文法 $G=(\\{S,A,B\\},\\{0,1\\},\\{S\\to A\\mid AB, A\\to 0\\mid 0A, B\\to 1\\mid 11\\}, S)$，分析直接推导关系 $\\Rightarrow$ 及其幂与闭包（$\\Rightarrow^n, \\Rightarrow^+, \\Rightarrow^*$），并求各语法范畴 $A, B$ 代表的集合 $L(A), L(B)$ 以及文法产生的语言 $L(S)$。",
      "answer": "【解】在文法 $G$ 中有以下推导：\n$S\\Rightarrow A$（使用 $S\\to A$），$S\\Rightarrow AB$（使用 $S\\to AB$）；\n$A\\Rightarrow 0$，$A\\Rightarrow 0A\\Rightarrow 00A\\Rightarrow\\dots\\Rightarrow 0\\cdots 0A\\Rightarrow 0\\cdots 00$。\n即对于 $n\\ge 1$，有：\n$A\\Rightarrow^+ 0^n$（连续 $n-1$ 次使用 $A\\to 0A$，最后使用 $A\\to 0$）；\n$A\\Rightarrow^n 0^n A$（连续 $n$ 次使用 $A\\to 0A$）；\n$B\\Rightarrow 1$，$B\\Rightarrow 11$。\n由此可知：\n- 语法范畴 $A$ 代表的集合 $L(A)=\\{0,00,000,\\dots\\}=\\{0^n \\mid n\\ge 1\\}$；\n- 语法范畴 $B$ 代表的集合 $L(B)=\\{1,11\\}$；\n- 由于 $S$ 可以推导为 $A$ 或 $AB$，故文法开始符号 $S$ 代表的语言为：\n$$L(S)=L(A)\\cup L(A)L(B)=\\{0^n \\mid n\\ge 1\\}\\cup\\{0^n 1 \\mid n\\ge 1\\}\\cup\\{0^n 11 \\mid n\\ge 1\\}。$$",
      "note": "这是形式语言理论中将推导关系视为二元关系并取自反传递闭包 $\\Rightarrow^*$ 的经典应用。"
    },
    {
      "id": "tbex_ch03_17",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.9.1节 例3.38（书P96-97）",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "形式文法",
        "推导闭包",
        "形式语言"
      ],
      "question": "设文法 $G=(\\{A\\},\\{0,1\\},\\{A\\to 01, A\\to 0A1\\}, A)$，写出 $G$ 中各步推导关系表示，并求语法范畴 $A$ 代表的集合 $L(A)$。",
      "answer": "【解】在 $G$ 中有如下推导（其中 $n\\ge 0, i\\ge 0$）：\n- $A\\Rightarrow^* 0^n A 1^n$（$n\\ge 0$）；\n- $0^n A 1^n\\Rightarrow 0^{n+1} A 1^{n+1}$，$0^n A 1^n\\Rightarrow 0^{n+1} 1^{n+1}$（$n\\ge 0$）；\n- $0^n A 1^n\\Rightarrow^i 0^{n+i} A 1^{n+i}$，$0^n A 1^n\\Rightarrow^{i+1} 0^{n+i+1} 1^{n+i+1}$（注：原书式写作 $0^n A 1^n\\Rightarrow^i 0^{n+i} 1^{n+i}$ 仅在 $i\\ge 1$ 成立，严格应为 $0^n A 1^n\\Rightarrow^+ 0^m 1^m$ 对 $m\\ge n+1$）；\n- $0^n A 1^n\\Rightarrow^* 0^m A 1^m$（$n\\ge 0, m\\ge n$）；\n- $0^n A 1^n\\Rightarrow^+ 0^m 1^m$（$n\\ge 0, m\\ge n+1$）；\n- $0^n A 1^n\\Rightarrow^+ 0^m A 1^m$（$n\\ge 0, m\\ge n+1$）。\n由此可知，语法范畴 $A$ 代表的集合为：\n$$L(A)=\\{01, 0011, 000111, \\dots\\}=\\{0^n 1^n \\mid n\\ge 1\\}。$$",
      "note": "注意原书 P97 第 5 行公式 $0^n A 1^n\\Rightarrow^i 0^{n+i} 1^{n+i} (n\\ge 0, i\\ge 0)$ 在 $i=0$ 时有印刷笔误（$i=0$ 时应仍含 $A$），实际仅当 $i\\ge 1$ 时可用 $i-1$ 次 $A\\to 0A1$ 与 $1$ 次 $A\\to 01$ 导出 $0^{n+i} 1^{n+i}$。"
    },
    {
      "id": "tbex_ch03_18",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.9.2节 例3.39（书P97-98）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "二元关系等价刻画",
        "幂集映射",
        "双射构造"
      ],
      "question": "设 $A, B$ 为集合，若映射 $f: 2^A\\to 2^B$ 满足 $\\forall E,F\\subseteq A$，都有 $f(E\\cup F)=f(E)\\cup f(F)$（且保持空集 $f(\\varnothing)=\\varnothing$），则称 $f$ 为可加映射。试证：一个从 $A$ 到 $B$ 的二元关系可以定义为从 $2^A$ 到 $2^B$ 的一个可加映射。",
      "answer": "【证明方法一】将二元关系视为集值映射 $R: A\\to 2^B$。令 $\\varphi: \\{R\\mid R: A\\to 2^B\\}\\to\\{f\\mid f: 2^A\\to 2^B, f\\text{ 是可加映射}\\}$，定义 $\\varphi(R)=f_R$，其中 $\\forall E\\in 2^A, f_R(E)=\\bigcup_{x\\in E} R(x)$（约定 $E=\\varnothing$ 时并集为 $\\varnothing$）。只需证明 $\\varphi$ 是双射：\n- 单射：若 $R_1\\neq R_2$，则存在 $x\\in A$ 使 $R_1(x)\\neq R_2(x)$，从而 $f_{R_1}(\\{x\\})=R_1(x)\\neq R_2(x)=f_{R_2}(\\{x\\})$，即 $f_{R_1}\\neq f_{R_2}$，故 $\\varphi$ 是单射。\n- 满射：对任意可加映射 $f: 2^A\\to 2^B$，构造 $R_f: A\\to 2^B$，令 $\\forall x\\in A, R_f(x)=f(\\{x\\})$。显然对 $\\forall E\\in 2^A$，若 $E$ 有穷（或 $f$ 满足完全可加性），有 $f_{R_f}(E)=\\bigcup_{x\\in E} R_f(x)=\\bigcup_{x\\in E} f(\\{x\\})=f(E)$，故 $\\varphi(R_f)=f$，即 $\\varphi$ 是满射。\n\n【证明方法二】直接将二元关系视为子集 $R\\subseteq A\\times B$。令 $\\varphi: \\{R\\mid R\\subseteq A\\times B\\}\\to\\{f\\mid f: 2^A\\to 2^B, f\\text{ 是可加映射}\\}$，定义 $\\varphi(R)=f_R$，其中 $f_R(E)=\\bigcup_{x\\in E}\\{y\\mid y\\in B, (x,y)\\in R\\}$。对任意可加映射 $f$，构造 $R_f=\\bigcup_{x\\in A} \\{x\\}\\times f(\\{x\\})\\subseteq A\\times B$，同理可证 $\\varphi$ 为双射。\n\n【证明方法三】将二元关系视为谓词映射 $R: A\\times B\\to\\{\\text{是},\\text{否}\\}$。定义 $\\varphi(R)=f_R$，其中 $f_R(E)=\\bigcup_{x\\in E}\\{y\\in B \\mid R(x,y)=\\text{是}\\}$；逆向构造 $R_f(x,y)=\\text{是}$ 当且仅当 $y\\in f(\\{x\\})$，同样可证 $\\varphi$ 为双射。\n\n综上，从 $A$ 到 $B$ 的二元关系与从 $2^A$ 到 $2^B$ 的（完全）可加映射之间存在一一对应。",
      "note": "注：原书题干仅写有限可加 $f(E\\cup F)=f(E)\\cup f(F)$ 而未显式写出无穷集合时的完全可加性（即 $f(\\bigcup_{x\\in E}\\{x\\})=\\bigcup_{x\\in E}f(\\{x\\})$）和 $f(\\varnothing)=\\varnothing$，严格意义上该双射在有限集或完全可加（保任意并，含空并）条件下成立。"
    },
    {
      "id": "tbex_ch03_19",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.9.3节 例3.40（书P98-99）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "传递闭包",
        "对称性",
        "闭包性质"
      ],
      "question": "设 $R$ 是集合 $X$ 上的二元关系。试证：如果 $R$ 是对称的，则 $R^+$ 是对称的。",
      "answer": "【证明】$\\forall (x,y)\\in R^+$，由定理 3.15（$R^+=\\bigcup_{m=1}^\\infty R^m$）知，存在正整数 $m\\in N$ 使得 $(x,y)\\in R^m$。于是存在 $y_1,y_2,\\dots,y_{m-1}\\in X$，使得\n$$(x,y_1), (y_1,y_2), \\dots, (y_{m-1},y)\\in R。$$\n因为 $R$ 是对称的，所以\n$$(y,y_{m-1}), \\dots, (y_2,y_1), (y_1,x)\\in R。$$\n根据关系合成的定义，有 $(y,x)\\in R^m$，从而 $(y,x)\\in R^+$。因此 $R^+$ 是对称的。",
      "note": "高频证明结论：关系的传递闭包运算保留了原关系的自反性与对称性（若 $R$ 自反则 $R^+$ 自反；若 $R$ 对称则 $R^+$ 对称）。"
    },
    {
      "id": "tbex_ch03_20",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.9.3节 例3.41（书P99）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "自反闭包",
        "对称闭包",
        "传递闭包",
        "闭包交换律"
      ],
      "question": "设 $R$ 是 $X$ 上的二元关系，$R$ 的自反闭包、对称闭包分别记为 $r(R)=R^0\\cup R=I_X\\cup R$、$s(R)=R\\cup R^{-1}$。试证明：\n(1) $r(s(R))=s(r(R))$；\n(2) $r(R^+)=(r(R))^+=R^*$；\n(3) $s(R^+)\\subseteq (s(R))^+$。",
      "answer": "【证明】\n(1) $s(r(R))=s(R^0\\cup R)=(R^0\\cup R)\\cup(R^0\\cup R)^{-1}=(R^0\\cup R)\\cup(R^0\\cup R^{-1})=R^0\\cup(R\\cup R^{-1})=R^0\\cup s(R)=r(s(R))$。\n(2) 一方面，由定义知 $r(R^+)=R^0\\cup R^+=R^*$；\n另一方面，$(r(R))^+=(R^0\\cup R)^+$ 既是包含 $R^0\\cup R$ 的最小传递关系，也等于包含 $R$ 的所有自反传递关系的交，即：\n$$(r(R))^+=(R^0\\cup R)^+=\\bigcap_{\\substack{R\\subseteq R'\\\\ R'\\text{是自反传递的}}} R'= R^0\\cup \\bigcap_{\\substack{R\\subseteq R'\\\\ R'\\text{是传递的}}} R' = R^0\\cup R^+ = R^*。$$\n因此 $r(R^+)=(r(R))^+=R^*$。\n(3) 根据定理 3.17 的证明方法，传递闭包算子关于“$\\subseteq$”是单调的。由 $R\\subseteq s(R)$ 可得 $R^+\\subseteq (s(R))^+$。又不难验证对称闭包算子关于“$\\subseteq$”也是单调的，故有 $s(R^+)\\subseteq s((s(R))^+)$。由例 3.40 可知，因为 $s(R)$ 是对称的，所以 $(s(R))^+$ 也是对称的，于是 $s((s(R))^+)=(s(R))^+$。综上可得 $s(R^+)\\subseteq (s(R))^+$。",
      "note": "超级高频必考题！(3) 中注意是包含关系 $\\subseteq$ 而非等号（一般 $s(R^+)\\neq (s(R))^+$，如 $R=\\{(a,b),(c,b)\\}$，$(s(R))^+$ 含 $(a,c)$ 而 $s(R^+)$ 不含）；且由此例结合 $r,s$ 可交换可知，最小等价闭包 $t(s(r(R)))=(R\\cup R^{-1})^*$。"
    },
    {
      "id": "tbex_ch03_21",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.9.4节 例3.42（书P99）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "关系的核",
        "映射复合",
        "充分必要条件"
      ],
      "question": "设 $f: A\\to B$，根据 $f$ 在 $A$ 上定义二元关系 $\\mathrm{Ker}(f)=\\{(x,y)\\mid (x,y)\\in A\\times A \\text{ 且 } f(x)=f(y)\\}$。令 $g, h: A\\to A$，证明：$\\mathrm{Ker}(g)\\supseteq \\mathrm{Ker}(h)$ 当且仅当存在 $r: A\\to A$ 使得 $g=r\\circ h$。",
      "answer": "【证明】\n必要性 $\\Rightarrow$：设 $\\mathrm{Ker}(h)\\subseteq \\mathrm{Ker}(g)$。定义映射 $r: A\\to A$ 如下：$\\forall x\\in A$，有 $h(x)\\in h(A)$，令 $r(h(x))=g(x)$，这样 $r$ 在 $h(A)$ 上已有定义；对于 $\\forall x\\in A\\setminus h(A)$，可任取 $A$ 中某个固定元素 $x_0$，定义 $r(x)=x_0$。\n下证 $r$ 在 $h(A)$ 上是良定义的（单值性）：若 $(x,y)\\in \\mathrm{Ker}(h)$（即 $h(x)=h(y)$），则由 $\\mathrm{Ker}(h)\\subseteq \\mathrm{Ker}(g)$ 得 $(x,y)\\in \\mathrm{Ker}(g)$，从而 $g(x)=g(y)$。因此 $r(h(x))=g(x)$ 的值唯一确定，$r$ 确实为 $A$ 到 $A$ 的映射。\n且对 $\\forall x\\in A$，$(r\\circ h)(x)=r(h(x))=g(x)$，故 $g=r\\circ h$。\n\n充分性 $\\Leftarrow$：设 $g=r\\circ h$，需证 $\\mathrm{Ker}(h)\\subseteq \\mathrm{Ker}(g)$。任取 $(x,y)\\in \\mathrm{Ker}(h)$，则 $h(x)=h(y)$，于是\n$$g(x)=(r\\circ h)(x)=r(h(x))=r(h(y))=(r\\circ h)(y)=g(y)，$$\n因此 $(x,y)\\in \\mathrm{Ker}(g)$，故 $\\mathrm{Ker}(h)\\subseteq \\mathrm{Ker}(g)$。",
      "note": "注意此处 $r\\circ h$ 为映射的复合，即 $(r\\circ h)(x)=r(h(x))$。"
    },
    {
      "id": "tbex_ch03_22",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.9.4节 例3.43（书P99-100）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "像集包含",
        "映射复合",
        "选择公理"
      ],
      "question": "设 $f, g: A\\to A$，证明：$f(A)\\subseteq g(A)$ 当且仅当存在一个映射 $h: A\\to A$ 使得 $f=g\\circ h$。",
      "answer": "【证明】\n必要性 $\\Rightarrow$：设 $f(A)\\subseteq g(A)$，则 $\\forall x\\in A$，有 $f(x)\\in f(A)\\subseteq g(A)$，从而至少存在 $y\\in A$ 使得 $g(y)=f(x)$。令 $h: A\\to A$ 定义为：对 $\\forall x\\in A$，取 $h(x)=y$，其中 $y$ 是原像集 $g^{-1}(\\{f(x)\\})$ 中的一个特定元素。于是对 $\\forall x\\in A$，\n$$(g\\circ h)(x)=g(h(x))=g(y)=f(x)，$$\n因此 $f=g\\circ h$。\n\n充分性 $\\Leftarrow$：设 $f=g\\circ h$，则 $f(A)=g(h(A))$。因为 $h(A)\\subseteq A$，所以 $f(A)=g(h(A))\\subseteq g(A)$。",
      "note": "对比记忆：例 3.42 刻画了左复合分解 $g=r\\circ h \\iff \\mathrm{Ker}(h)\\subseteq \\mathrm{Ker}(g)$，而本例刻画了右复合分解 $f=g\\circ h \\iff f(A)\\subseteq g(A)$。"
    },
    {
      "id": "tbex_ch03_23",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.9.4节 例3.44（书P100）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "映射基数",
        "核关系",
        "映射分解"
      ],
      "question": "设 $f, g: A\\to A$，证明：$|f(A)|\\le |g(A)|$ 当且仅当存在映射 $u, v: A\\to A$ 使得 $f=u\\circ g\\circ v$。",
      "answer": "【证明】\n充分性 $\\Leftarrow$：设 $f=u\\circ g\\circ v$，则 $f(A)=u(g(v(A)))$，从而 $|f(A)|\\le |g(v(A))|\\le |g(A)|$。\n\n必要性 $\\Rightarrow$：设 $|f(A)|\\le |g(A)|$，证存在 $u,v$ 使 $f=u\\circ g\\circ v$。\n首先构造一个映射 $t: A\\to A$ 使得 $\\mathrm{Ker}(t)=\\mathrm{Ker}(f)$ 且 $t(A)\\subseteq g(A)$：\n因为 $|f(A)|\\le |g(A)|$，所以存在一个子集 $P\\subseteq g(A)$ 使得 $f(A)\\sim P$，记此双射（一一对应）为 $\\varphi: f(A)\\to P$。又因为商集 $A/\\mathrm{Ker}(f)\\sim f(A)$，记此一一对应为 $\\psi: A/\\mathrm{Ker}(f)\\to f(A)$；再设 $\\gamma: A\\to A/\\mathrm{Ker}(f)$ 为自然映射。令 $\\eta=\\varphi\\circ\\psi: A/\\mathrm{Ker}(f)\\to P$，定义 $t: A\\to A$ 为\n$$\\forall x\\in A,\\quad t(x)=\\varphi(\\psi(\\gamma(x)))=\\eta(\\gamma(x))。$$\n① 显然 $t(A)=\\varphi(\\psi(\\gamma(A)))=\\varphi(\\psi(A/\\mathrm{Ker}(f)))=\\varphi(f(A))=P\\subseteq g(A)$。\n② 证明 $\\mathrm{Ker}(t)=\\mathrm{Ker}(f)$：若 $(x,y)\\in \\mathrm{Ker}(t)$，则 $\\eta(\\gamma(x))=\\eta(\\gamma(y))$，由 $\\eta$ 的单射性得 $\\gamma(x)=\\gamma(y)$，即 $[x]=[y]$，从而 $f(x)=f(y)$，故 $\\mathrm{Ker}(t)\\subseteq \\mathrm{Ker}(f)$；反之，若 $(x,y)\\in \\mathrm{Ker}(f)$，则 $f(x)=f(y)$，即 $[x]=[y]$，从而 $t(x)=\\eta(\\gamma(x))=\\eta([x])=\\eta([y])=\\eta(\\gamma(y))=t(y)$，故 $\\mathrm{Ker}(f)\\subseteq \\mathrm{Ker}(t)$。因此 $\\mathrm{Ker}(t)=\\mathrm{Ker}(f)$。\n\n由 $\\mathrm{Ker}(t)=\\mathrm{Ker}(f)$ 及例 3.42 知，存在 $u: A\\to A$ 使得 $f=u\\circ t$。再由 $t(A)\\subseteq g(A)$ 及例 3.43 知，存在 $v: A\\to A$ 使得 $t=g\\circ v$。从而 $f=u\\circ g\\circ v$。",
      "note": "综合运用例 3.42、例 3.43 以及自然映射分解定理（定理 3.25）的经典构造证明。"
    },
    {
      "id": "tbex_ch03_24",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.9.4节 例3.45（书P100）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "关系合成",
        "有穷集与无穷集",
        "双射"
      ],
      "question": "设 $R_1$ 和 $R_2$ 是集合 $X$ 上的两个二元关系，并且 $R_1\\circ R_2=I_X$。\n(1) 若 $X$ 是有穷集合，证明：存在 $X$ 到 $X$ 的双射 $f_1$ 和 $f_2$，使得 $f_2\\circ f_1=I_X$ 且 $a R_1 b \\iff b=f_1(a)$，$c R_2 d \\iff d=f_2(c)$；\n(2) 若 $X$ 为无穷集合，举例说明 (1) 的结论不成立。",
      "answer": "【证明】\n(1) 因为 $R_1\\circ R_2=I_X$，所以 $\\forall x\\in X$ 必存在 $y\\in X$ 使得 $x R_1 y$ 且 $y R_2 x$。\n其次，设 $x_1, x_2\\in X$ 且 $x_1\\neq x_2$，则对 $X$ 中每个 $y$，$x_1 R_1 y$ 与 $x_2 R_1 y$ 不能同时成立（否则若存在 $y'$ 使 $y' R_2 x_1$，则由 $x_2 R_1 y'$ 与 $y' R_2 x_1$ 将得 $(x_2,x_1)\\in R_1\\circ R_2=I_X$，与 $x_1\\neq x_2$ 矛盾），同理 $y R_2 x_1$ 与 $y R_2 x_2$ 也不能同时成立。\n由此可知，对每个 $y\\in X$ 至多只有一个 $x$ 使 $x R_1 y$，对每个 $x\\in X$ 至少有一个 $y$ 使 $x R_1 y$（即从各 $x$ 出发到对应的 $y$ 是一一对应：由于 $X$ 为有穷集合，鸽巢原理保证每个 $x\\in X$ 有且仅有一个 $y\\in X$ 使 $x R_1 y$ 且 $y R_2 x$）。\n于是，$\\forall x\\in X$ 存在唯一的 $y$ 使 $x R_1 y$；同样地，对每一个 $x$ 有唯一的 $y$ 使 $y R_2 x$。这就证明了 $R_2=R_1^{-1}$，且 $R_1$ 是 $X$ 到 $X$ 的双射，$R_2=R_1^{-1}$ 是 $R_1$ 的逆映射。\n令 $f_1=R_1$，$f_2=f_1^{-1}=R_1^{-1}=R_2$，则 $f_2\\circ f_1=I_X$ 且 $a R_1 b \\iff b=f_1(a)$，$c R_2 d \\iff d=f_2(c)$。\n\n(2) 设 $X=N=\\{1,2,3,\\dots\\}$。定义 $f_1: N\\to N$ 为 $\\forall n\\in N, f_1(n)=n+1$；定义 $f_2: N\\to N$ 为 $f_2(1)=1$，当 $n\\ge 2$ 时 $f_2(n)=n-1$。令 $R_1=f_1$，$R_2=f_2$（视为关系），则 $R_1\\circ R_2=f_2\\circ f_1=I_X$（注意此处关系合成 $R_1\\circ R_2$ 先 $R_1$ 后 $R_2$，即先 $f_1$ 再 $f_2$），但此时 $f_1$ 不是满射、$f_2$ 不是单射，二者均不是双射，故 (1) 的结论不成立。",
      "note": "有穷集上单射 $\\iff$ 满射 $\\iff$ 双射，而在无穷集上单射未必是满射，是第 4 章无穷集合性质的先导铺垫。"
    },
    {
      "id": "tbex_ch03_25",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.9.5节 例3.46（书P101）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "等价关系",
        "等价刻画",
        "自反与对称传递"
      ],
      "question": "设 $R$ 是 $X$ 上的二元关系。试证：$R$ 是一个等价关系当且仅当：\n(1) $\\forall x\\in X, xRx$；并且\n(2) 若 $xRy$ 且 $xRz$，则 $yRz$。",
      "answer": "【证明】\n必要性 $\\Rightarrow$：若 $R$ 是等价关系，则 (1) 自反性显然成立；对于 (2)，若 $xRy$ 且 $xRz$，由对称性得 $yRx$，再由传递性及 $xRz$ 得 $yRz$。\n\n充分性 $\\Leftarrow$：假设 (1) 和 (2) 成立，只需证明 $R$ 是等价关系（自反、对称、传递）。\n- 自反性：由 (1) 直接可知 $R$ 是自反的。\n- 对称性：假设 $xRy$，由自反性有 $xRx$。于是由 $xRy$ 且 $xRx$，应用条件 (2)（取 $z=x$）可得 $yRx$，所以 $R$ 是对称的。\n- 传递性：假设 $xRy$ 且 $yRz$，由已证的对称性知 $yRx$。于是 $yRx$ 且 $yRz$ 成立，应用条件 (2)（将 $x$ 与 $y$ 互换角色）可得 $xRz$，所以 $R$ 是传递的。\n综上可得，$R$ 是等价关系。",
      "note": "经典期末考题！类似的等价条件还有：$R$ 自反且满足“若 $xRy$ 且 $zRy$ 则 $xRz$”（或若 $xRy$ 且 $yRz$ 则 $zRx$，即循环性）。"
    },
    {
      "id": "tbex_ch03_26",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.9.5节 例3.47（书P101）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "等价关系",
        "等价类",
        "商集计算"
      ],
      "question": "设 $X=\\{1,2,3\\}, Y=\\{1,2\\}, Y^X=\\{f\\mid f: X\\to Y\\}$，在 $Y^X$ 上定义二元关系 $\\cong$：$\\forall f,g\\in Y^X$，\n$$f\\cong g \\iff f(1)+f(2)+f(3)=g(1)+g(2)+g(3)。$$\n试证：\n(1) $\\cong$ 是等价关系；\n(2) 求商集 $Y^X/\\cong$。",
      "answer": "【证明】(1) 下面依次证明 $\\cong$ 是自反的、对称的和传递的：\n① $\\forall f\\in Y^X$，$f(1)+f(2)+f(3)=f(1)+f(2)+f(3)$，所以 $f\\cong f$，即 $\\cong$ 是自反的。\n② $\\forall f,g\\in Y^X$，假设 $f\\cong g$，则 $f(1)+f(2)+f(3)=g(1)+g(2)+g(3)$，即 $g(1)+g(2)+g(3)=f(1)+f(2)+f(3)$，于是 $g\\cong f$，即 $\\cong$ 是对称的。\n③ $\\forall f,g,h\\in Y^X$，假设 $f\\cong g$ 且 $g\\cong h$，则 $f(1)+f(2)+f(3)=g(1)+g(2)+g(3)$ 且 $g(1)+g(2)+g(3)=h(1)+h(2)+h(3)$，从而 $f(1)+f(2)+f(3)=h(1)+h(2)+h(3)$，于是 $f\\cong h$，即 $\\cong$ 是传递的。\n综上，$\\cong$ 是等价关系。\n\n【解】(2) 列出 $Y^X=\\{f_1,f_2,f_3,f_4,f_5,f_6,f_7,f_8\\}$：\n$f_1=\\{(1,1),(2,1),(3,1)\\}$（和为 $3$），\n$f_2=\\{(1,1),(2,1),(3,2)\\}$（和为 $4$），\n$f_3=\\{(1,1),(2,2),(3,1)\\}$（和为 $4$），\n$f_4=\\{(1,1),(2,2),(3,2)\\}$（和为 $5$），\n$f_5=\\{(1,2),(2,1),(3,1)\\}$（和为 $4$），\n$f_6=\\{(1,2),(2,1),(3,2)\\}$（和为 $5$），\n$f_7=\\{(1,2),(2,2),(3,1)\\}$（和为 $5$），\n$f_8=\\{(1,2),(2,2),(3,2)\\}$（和为 $6$）。\n按函数值和分为 $3,4,5,6$ 分为 4 个等价类：$[f_1]=\\{f_1\\}, [f_2]=\\{f_2,f_3,f_5\\}, [f_4]=\\{f_4,f_6,f_7\\}, [f_8]=\\{f_8\\}$。因此商集为\n$$Y^X/\\cong=\\{[f_1],[f_2],[f_4],[f_8]\\}。$$",
      "note": "求商集时务必列举每个等价类的所有具体元素再写出商集代表元集合。"
    },
    {
      "id": "tbex_ch03_27",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.9.5节 例3.48（书P101）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "等价关系",
        "集合划分",
        "划分加细"
      ],
      "question": "设 $R_1, R_2$ 是 $X$ 上的等价关系，$C_1, C_2$ 是 $R_1, R_2$ 导出的划分。试证：$C_1$ 的每个划分块都包含在 $C_2$ 的某个划分块中 $\\iff R_1\\subseteq R_2$。",
      "answer": "【证明】\n充分性 $\\Leftarrow$：设 $R_1\\subseteq R_2$。对 $\\forall A\\in C_1$，因划分块非空（$A\\neq\\varnothing$），从 $A$ 中任取一个元素 $a\\in X$。由 $C_2$ 是 $X$ 的划分，必存在 $B\\in C_2$ 使得 $a\\in B$。于是对于 $\\forall b\\in A$，因 $a,b$ 同在 $C_1$ 的划分块 $A$ 中，有 $(a,b)\\in R_1\\subseteq R_2$，故由划分 $C_2$ 的定义可知 $b\\in B$，因此 $A\\subseteq B$。即 $C_1$ 的每个划分块都包含在 $C_2$ 的某个划分块中。\n\n必要性 $\\Rightarrow$：设 $C_1$ 的每个划分块都包含在 $C_2$ 的某个划分块中。任取 $(a,b)\\in R_1$，则 $a$ 和 $b$ 在 $C_1$ 的同一个划分块中，从而由假设知 $a$ 和 $b$ 也必在 $C_2$ 的某一个划分块中，故 $(a,b)\\in R_2$。因此 $R_1\\subseteq R_2$。",
      "note": "等价关系越大（序对越多），对应的划分越粗（划分块越大）；等价关系越小，划分越细。"
    },
    {
      "id": "tbex_ch03_28",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第3章 3.9.5节 例3.49（书P101）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "偏序关系",
        "全序关系",
        "关系并运算"
      ],
      "question": "设 $R$ 是 $X$ 上的偏序关系。试证：$R$ 是 $X$ 上的全序关系 $\\iff X\\times X=R\\cup R^{-1}$。",
      "answer": "【参考解答】（原书 P101 末尾仅给出了必要性证明开头，因切片结束于 P101，以下补全完整严谨证明）\n\n必要性 $\\Rightarrow$：显然 $R\\cup R^{-1}\\subseteq X\\times X$。反之，任取 $(x,y)\\in X\\times X$，因为 $R$ 是 $X$ 上的全序关系，所以 $x$ 与 $y$ 可比较，即 $(x,y)\\in R$ 或 $(y,x)\\in R$。若 $(x,y)\\in R$，则 $(x,y)\\in R\\cup R^{-1}$；若 $(y,x)\\in R$，则 $(x,y)\\in R^{-1}\\subseteq R\\cup R^{-1}$。因此 $X\\times X\\subseteq R\\cup R^{-1}$，从而 $X\\times X=R\\cup R^{-1}$。\n\n充分性 $\\Leftarrow$：已知 $R$ 是 $X$ 上的偏序关系，且 $X\\times X=R\\cup R^{-1}$。对任意 $x,y\\in X$，有 $(x,y)\\in X\\times X=R\\cup R^{-1}$，于是 $(x,y)\\in R$ 或 $(x,y)\\in R^{-1}$。若 $(x,y)\\in R^{-1}$，则 $(y,x)\\in R$。即对 $X$ 中任意两个元素 $x, y$，总有 $(x,y)\\in R$ 或 $(y,x)\\in R$ 成立，故 $R$ 是 $X$ 上的全序关系。",
      "note": "全序关系即满足完全性（任意两元素可比：$R\\cup R^{-1}=X\\times X$）的偏序关系。"
    },
    {
      "id": "tb_ch03_01",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第3章习题第1题",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "二元关系",
        "关系性质",
        "关系图"
      ],
      "question": "在 $X = \\{a, b, c\\}$ 上给出同时不满足自反、反自反、对称、反对称和传递的关系 $R$，并画关系图。",
      "answer": "取 $R = \\{(a, a), (a, b), (b, a), (b, c)\\}$。关系图为 $a$ 有自环，且 $a \\rightleftarrows b \\to c$。缺少 $(b, b)$，所以不自反，也由自环知不反自反。$b \\to c$ 无逆向箭头，故不对称。$a, b$ 之间有双向箭头，故不反对称。$a \\to b \\to c$ 却无 $a \\to c$，故不传递。",
      "note": ""
    },
    {
      "id": "tb_ch03_02",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第3章习题第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "关系合成",
        "自反性",
        "对称性",
        "反对称性"
      ],
      "question": "判断并证明：（1）$R$ 自反则 $R \\circ R$ 自反；（2）$R$ 对称则 $R \\circ R$ 对称；（3）$R$ 反自反且传递则 $R$ 反对称。",
      "answer": "都正确。（1）每个 $x$ 都有 $xRxRx$。（2）若 $xRyRz$，把每条关系反向便得 $zRyRx$。（3）若不同的 $x, y$ 互相关联，传递性会推出 $xRx$，与反自反矛盾。",
      "note": ""
    },
    {
      "id": "tb_ch03_03",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第3章习题第3题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "逆关系",
        "关系并",
        "关系运算"
      ],
      "question": "证明 $(R \\cup S)^{-1} = R^{-1} \\cup S^{-1}$。",
      "answer": "$(x, y)$ 属于左边，等价于 $(y, x) \\in R$ 或 $(y, x) \\in S$，也就等价于 $(x, y)$ 属于右边。",
      "note": ""
    },
    {
      "id": "tb_ch03_04",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第3章习题第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "传递闭包",
        "关系运算",
        "包含关系"
      ],
      "question": "证明传递闭包满足 $(R \\cup S)^+ \\supseteq R^+ \\cup S^+$。",
      "answer": "传递闭包记录沿有限条关系边可以到达的点对。全用 $R$ 边或全用 $S$ 边的路，也都是用 $R \\cup S$ 边的路。",
      "note": ""
    },
    {
      "id": "tb_ch03_05",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第3章习题第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "等价关系",
        "商集",
        "置换循环"
      ],
      "question": "设 $X = \\{1, \\dots, 8\\}$，置换 $\\sigma$ 把 $1, \\dots, 8$ 依次映成 $3, 6, 5, 8, 1, 2, 7, 4$。若 $i, j$ 在同一循环中，记 $i \\simeq j$。证明这是等价关系，求 $X / {\\simeq}$。",
      "answer": "循环分解是 $(135)(26)(48)(7)$。每个元素恰在一个循环。同循环关系显然自反、对称，且 $i, j$ 同循环、$j, k$ 同循环必是同一个循环，所以也传递。商集为 $\\{\\{1, 3, 5\\}, \\{2, 6\\}, \\{4, 8\\}, \\{7\\}\\}$。",
      "note": ""
    },
    {
      "id": "tb_ch03_06",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第3章习题第6题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "等价关系",
        "等价类",
        "商集"
      ],
      "question": "令 $S = \\{1, 2, 3, 4\\}$，$A = S \\times S$，按 $(a, b) R (c, d) \\iff a + b = c + d$ 定义关系。（1）证明 $R$ 为等价关系。（2）求 $A / R$。",
      "answer": "（1）和的相等具有自反、对称、传递性。（2）按和从 $2$ 到 $8$，七个类依次是 $\\{(1, 1)\\}$、$\\{(1, 2), (2, 1)\\}$、$\\{(1, 3), (2, 2), (3, 1)\\}$、$\\{(1, 4), (2, 3), (3, 2), (4, 1)\\}$、$\\{(2, 4), (3, 3), (4, 2)\\}$、$\\{(3, 4), (4, 3)\\}$、$\\{(4, 4)\\}$。",
      "note": ""
    },
    {
      "id": "tb_ch03_07",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第3章习题第7题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "偏序",
        "Hasse图",
        "上下界",
        "上下确界"
      ],
      "question": "在 $A = \\{1, 2, 3, 4\\}$ 上，偏序除四个自反有序对外，还含 $(4, 1), (2, 1), (4, 2), (4, 3)$。设 $B = \\{2, 3\\}$。（1）画 Hasse 图。（2）求 $B$ 的上下界和上下确界。",
      "answer": "（1）Hasse 图如下（底端顶点 $4$ 分别向上连接 $2$ 和 $3$，顶点 $2$ 向上连接 $1$）：\n1   3\n|  /\n2 /\n|/\n4\n（2）$2, 3$ 无共同上界，所以无上确界。仅有共同下界 $4$，故下确界为 $4$。",
      "note": ""
    },
    {
      "id": "tb_ch03_08",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第3章习题第8题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "偏序",
        "积偏序",
        "反例"
      ],
      "question": "设 $(S, \\le_1), (T, \\le_2)$ 为偏序集。（1）证明 $(s, t) \\le_3 (s', t') \\iff s \\le_1 s' \\text{ 且 } t \\le_2 t'$ 定义了偏序。（2）把“且”改成“或”后仍是偏序吗？",
      "answer": "（1）每个坐标自反，故配对自反。若两个配对互相小于等于，两个坐标分别由反对称性得相等。若三个配对两两顺次小于等于，逐坐标用传递性即可。（2）不一定。取两个坐标集均为 $\\{0, 1\\}$ 且用通常顺序。$(0, 1)$ 与 $(1, 0)$ 互相满足条件，却不相等。",
      "note": ""
    },
    {
      "id": "tb_ch03_09",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第3章习题第9题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "拟序",
        "等价关系",
        "商集偏序"
      ],
      "question": "设 $R$ 自反且传递。（1）举出一个例子。（2）证明 $x \\sim y \\iff xRy \\text{ 且 } yRx$ 定义了等价关系。（3）证明 $[a] \\le [b] \\iff aRb$ 是 $X / {\\sim}$ 上的偏序。",
      "answer": "（1）在整数上定义 $xRy \\iff |x| \\le |y|$。（2）自反性来自 $R$，对称性由定义给出。$x \\sim y \\sim z$ 时，在两个方向使用 $R$ 的传递性，得 $x \\sim z$。（3）若 $a' \\sim a,\\ b' \\sim b$，由 $a'RaRbRb'$ 推出 $a'Rb'$，反向同理，所以与代表元选择无关。自反与传递由 $R$ 继承。两个类互相小于等于则其代表元等价，类相等。",
      "note": ""
    },
    {
      "id": "tb_ch03_10",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第3章习题第10题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "偏序",
        "全序",
        "逆关系"
      ],
      "question": "若 $R$ 是 $X$ 上的偏序，证明 $R$ 为全序，当且仅当 $R \\cup R^{-1} = X \\times X$。",
      "answer": "全序要求任意 $x, y$ 至少有一个方向成立，即 $xRy$ 或 $yRx$。这正是任意 $(x, y)$ 属于 $R \\cup R^{-1}$。",
      "note": ""
    },
    {
      "id": "tb_ch03_11",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第3章习题第11题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "整除偏序",
        "Hasse图",
        "链与反链",
        "最大元"
      ],
      "question": "令 $X$ 为 $n = 2^3 3^3$ 的正因子集，按整除关系偏序。（1）画 Hasse 图。（2）给出一条最长链和一条最大反链。（3）有最大元素吗？（4）证明任意最长链的顶端是全体的最大元素。",
      "answer": "（1）画 $4 \\times 4$ 格点，位置 $(i, j)$ 记作 $2^i 3^j$，$0 \\le i, j \\le 3$。同一行或列相邻格点连线，从指数较小处指向较大处，即为覆盖关系。Hasse 图如下（横向向右、纵向向上都通向覆盖关系中的较大元素）：\n27 — 54 — 108 — 216\n |    |     |     |\n 9 — 18 —  36 —  72\n |    |     |     |\n 3 —  6 —  12 —  24\n |    |     |     |\n 1 —  2 —   4 —   8\n（2）最长链可取 $1 < 2 < 4 < 8 < 24 < 72 < 216$，因为每严格上升一次 $i + j$ 至少增 $1$，且总范围是 $0$ 至 $6$。最大反链可取 $\\{8, 12, 18, 27\\}$，它们的指数和都是 $3$。固定 $i$ 得到四条覆盖全体的链，故任何反链至多取四点。（3）最大元素为 $216$。（4）若最长链顶端不是 $216$，可把 $216$ 接在末尾，得到更长的链。",
      "note": ""
    },
    {
      "id": "tb_ch03_12",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第3章习题第12题",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "偏序",
        "极大元",
        "最大元"
      ],
      "question": "是否有偏序集恰有一个极大元素，却无最大元素？举例或证明不可能。",
      "answer": "有。取自然数按通常顺序，再加入一个与所有自然数不可比的新元素 $a$。每个自然数都有更大的自然数，所以唯一极大元素为 $a$。它不在任何自然数上方，故不存在最大元素。",
      "note": ""
    },
    {
      "id": "ppt_ch03_01",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 例3.13",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "二元关系计数",
        "自反性",
        "对称性",
        "反对称性"
      ],
      "question": "设集合 $X = \\{a_1, a_2, \\dots, a_n\\}$（$|X|=n$），计算 $X$ 上满足下列性质的二元关系 $R \\subseteq X \\times X$ 的个数：\n(1) 自反的二元关系；\n(2) 反自反的二元关系；\n(3) 对称的二元关系；\n(4) 反对称的二元关系；\n(5) 自反且对称的二元关系（相容关系）；\n(6) 自反或对称的二元关系。",
      "answer": "【参考解答】将 $X \\times X$ 上的二元关系 $R$ 表示为 $n \\times n$ 的 $0$-$1$ 关系矩阵 $B_R = (b_{ij})$：\n(1) 自反性要求主对角线元素 $b_{ii} = 1$（$1 \\le i \\le n$），其余 $n^2 - n$ 个非对角线元素可任意取 $0$ 或 $1$，故个数为 $2^{n^2-n}$。\n(2) 反自反性要求主对角线元素 $b_{ii} = 0$（$1 \\le i \\le n$），其余 $n^2 - n$ 个元素任取，故个数为 $2^{n^2-n}$。\n(3) 对称性要求 $b_{ij} = b_{ji}$。主对角线 $n$ 个元素与上三角 $\\frac{n^2-n}{2}$ 个元素确定后，下三角即唯一确定，自由度为 $n + \\frac{n^2-n}{2} = \\frac{n^2+n}{2}$，故个数为 $2^{(n^2+n)/2}$。\n(4) 反对称性要求对任意 $i \\neq j$，$(b_{ij}, b_{ji}) \\in \\{(0,0), (0,1), (1,0)\\}$（共 $3$ 种取法），共有 $\\frac{n^2-n}{2}$ 对非对角线对称位置；主对角线 $n$ 个元素各自有 $2$ 种取法，故个数为 $3^{(n^2-n)/2} \\cdot 2^n$。\n(5) 自反且对称即主对角线全为 $1$ 且矩阵对称，只需确定上三角 $\\frac{n^2-n}{2}$ 个元素，故个数为 $2^{(n^2-n)/2}$。\n(6) 由容斥原理，自反或对称的二元关系个数等于自反关系数加上对称关系数减去自反且对称关系数，即 $2^{n^2-n} + 2^{(n^2+n)/2} - 2^{(n^2-n)/2}$。",
      "note": "高频基础计数题，需特别注意反对称关系对每对非对角线对称位置有3种选择而非2种。"
    },
    {
      "id": "ppt_ch03_02",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT P99例3.41",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "关系闭包",
        "自反闭包",
        "对称闭包"
      ],
      "question": "设 $R \\subseteq X \\times X$，其中 $r(R) = I_X \\cup R$ 为 $R$ 的自反闭包，$s(R) = R \\cup R^{-1}$ 为 $R$ 的对称闭包。试证：$r(s(R)) = s(r(R))$。",
      "answer": "【参考解答】利用关系逆运算对并集的分配律 $(A \\cup B)^{-1} = A^{-1} \\cup B^{-1}$ 及恒等关系的自逆性 $I_X^{-1} = I_X$，直接展开计算两边：\n$$r(s(R)) = I_X \\cup s(R) = I_X \\cup (R \\cup R^{-1}) = I_X \\cup R \\cup R^{-1},$$\n$$s(r(R)) = r(R) \\cup (r(R))^{-1} = (I_X \\cup R) \\cup (I_X \\cup R)^{-1} = I_X \\cup R \\cup I_X^{-1} \\cup R^{-1} = I_X \\cup R \\cup R^{-1}.$$\n因此 $r(s(R)) = s(r(R))$。",
      "note": "注意 $t(s(R)) = s(t(R))$ 也成立，但 $t(r(R)) = r(t(R))$ 亦成立，需区分三类闭包复合顺序（如 $t(s(R))$ 与 $s(t(R))$ 一般不相等：传递闭包后求对称闭包未必传递，先对称后传递则是等价闭包）。"
    },
    {
      "id": "ppt_ch03_03",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 例3.6.2",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "等价类",
        "商集",
        "同余关系",
        "映射"
      ],
      "question": "分别求下列集合上等价关系的等价类与商集：\n(1) 自然数集 $\\mathbb{N}$ 上的模 $3$ 同余关系；\n(2) 给定映射 $f: X \\to Y$，集合 $X$ 上的同象关系 $\\sim_1$，定义为 $x_1 \\sim_1 x_2 \\Leftrightarrow f(x_1) = f(x_2)$；\n(3) 全体映射之集 $Y^X$ 上的同值域关系 $\\sim_2$，定义为 $f \\sim_2 g \\Leftrightarrow f(X) = g(X)$。",
      "answer": "【参考解答】\n(1) 设 $\\mathbb{N} = \\{0, 1, 2, \\dots\\}$（若 $\\mathbb{N}$ 不含 $0$ 则相应去掉 $0$），模 $3$ 同余关系有 $3$ 个等价类：\n$$[0] = \\{3k \\mid k \\in \\mathbb{N}\\},\\quad [1] = \\{3k+1 \\mid k \\in \\mathbb{N}\\},\\quad [2] = \\{3k+2 \\mid k \\in \\mathbb{N}\\}.$$\n商集为 $\\mathbb{N}/\\equiv_3 = \\{[0], [1], [2]\\}$。\n(2) 对任意 $x \\in X$，其等价类为所有在 $f$ 下与 $x$ 具有相同象的元素之集，即原像集：\n$$[x] = \\{u \\in X \\mid f(u) = f(x)\\} = f^{-1}(\\{f(x)\\}).$$\n商集为 $X/\\sim_1 = \\{f^{-1}(\\{y\\}) \\mid y \\in f(X)\\}$。\n(3) 对任意 $f \\in Y^X$，其等价类为所有与 $f$ 具有相同值域的映射之集：\n$$[f] = \\{g \\in Y^X \\mid g(X) = f(X)\\}.$$\n当 $X \\neq \\varnothing$ 时，每个可作为像集实现的非空子集 $B \\subseteq Y$（即存在满射 $X \\to B$）对应一个等价类 $\\{g \\in Y^X \\mid g(X) = B\\}$，商集 $Y^X/\\sim_2$ 为这些等价类构成的集合（若 $X = \\varnothing$，则只有空映射，商集仅含 $1$ 个等价类）。",
      "note": ""
    },
    {
      "id": "ppt_ch03_04",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 例3.x",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "偏序集",
        "Hasse图",
        "上确界",
        "下确界"
      ],
      "question": "设有偏序集 $(A, \\le)$，其中 $A = \\{a, b, c, d\\}$，$\\le \\;=\\; \\{(a,a), (b,b), (c,c), (d,d), (b,a), (d,a), (d,b), (d,c)\\}$。\n(1) 画出 $(A, \\le)$ 的 Hasse 图；\n(2) 设 $B = \\{b, c\\}$，求 $B$ 的上界集合 $C$ 与上确界，以及下界集合 $D$ 与下确界。",
      "answer": "【参考解答】\n(1) 由序对集合可知 $d \\le b$，$b \\le a$，$d \\le c$，而 $d \\le a$ 可由传递性 $d \\le b \\le a$ 导出，不是盖住关系。因此盖住（覆盖）关系为 $d \\prec b$，$b \\prec a$，$d \\prec c$。\nHasse 图描述：顶点集为 $\\{a, b, c, d\\}$。底端为最小元 $d$；从 $d$ 向上分别连两条边至中层的 $b$ 和 $c$；从 $b$ 向上连一条边至顶层的 $a$（覆盖边集为 $\\{(d,b), (b,a), (d,c)\\}$，其中 $a$ 和 $c$ 均为极大元）。\n(2) 对 $B = \\{b, c\\}$：\n- $A$ 中满足 $b \\le x$ 的元素集为 $\\{b, a\\}$，满足 $c \\le x$ 的元素集为 $\\{c\\}$，二者交集为空。故上界集合 $C = \\varnothing$，上确界 $\\sup B$ 不存在。\n- $A$ 中满足 $x \\le b$ 的元素集为 $\\{b, d\\}$，满足 $x \\le c$ 的元素集为 $\\{c, d\\}$，二者交集为 $\\{d\\}$。故下界集合 $D = \\{d\\}$，下确界 $\\inf B = d$。",
      "note": "画 Hasse 图前务必先分辨序对方向：$(b,a) \\in \\le$ 表示 $b \\le a$，即 $a$ 在 $b$ 的上方。"
    },
    {
      "id": "ppt_ch03_05",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 例3.y",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "关系矩阵",
        "偏序集",
        "Hasse图"
      ],
      "question": "设 $X = \\{a, b, c, d, e\\}$，$R \\subseteq X \\times X$ 的关系矩阵（行、列均按 $a,b,c,d,e$ 顺序排列）为\n$$B_R = \\begin{pmatrix} 1 & 1 & 1 & 1 & 1 \\\\ 0 & 1 & 1 & 0 & 1 \\\\ 0 & 0 & 1 & 0 & 1 \\\\ 0 & 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 & 1 \\end{pmatrix}.$$\n(1) 证明 $(X, R)$ 是偏序集；\n(2) 画出 $(X, R)$ 的 Hasse 图。",
      "answer": "【参考解答】\n(1) 依次验证偏序关系的三个条件：\n- 自反性：$B_R$ 的主对角线元素全为 $1$，即对任意 $x \\in X$ 均有 $(x,x) \\in R$，故 $R$ 是自反的。\n- 反对称性：$B_R$ 主对角线下方元素全为 $0$，即不存在 $i \\neq j$ 使得 $b_{ij} = b_{ji} = 1$，故 $R$ 是反对称的。\n- 传递性：计算布尔矩阵乘积可得 $B_R^{(2)} = B_R \\odot B_R = B_R$（具体验证：$a$ 可达所有元素且 $(a,x) \\in R$ 对所有 $x \\in X$ 成立；$b$ 经 $c$ 到 $e$ 且 $(b,e) \\in R$；$c, d$ 除自身外只达 $e$，$e$ 除自身外无出边），满足 $R^2 \\subseteq R$，故 $R$ 是传递的。\n综上，$(X, R)$ 是偏序集。\n(2) 记 $(x,y) \\in R$ 为 $x \\le y$，则 $a$ 为最小元，$e$ 为最大元，且有 $a \\le b \\le c \\le e$ 和 $a \\le d \\le e$，而 $b, c$ 均与 $d$ 不可比。去掉自反边与传递导出边后，盖住关系为 $a \\prec b$，$a \\prec d$，$b \\prec c$，$c \\prec e$，$d \\prec e$。\nHasse 图描述：底端为 $a$，向上分两条边连向 $b$ 和 $d$；$b$ 向上连一条边至 $c$；$c$ 与 $d$ 均向上连边汇合于顶端的 $e$（覆盖边集为 $\\{(a,b), (a,d), (b,c), (c,e), (d,e)\\}$）。",
      "note": ""
    },
    {
      "id": "ppt_ch03_06",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 3.9习题选解第1题（P101例3.46）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "等价关系",
        "自反性",
        "对称性",
        "传递性"
      ],
      "question": "设 $R \\subseteq X \\times X$，试证：$R$ 是 $X$ 上的等价关系 $\\Leftrightarrow$ $R$ 是自反的且满足“若 $xRy$ 且 $xRz$，则 $yRz$”。",
      "answer": "【参考解答】\n- 必要性（$\\Rightarrow$）：设 $R$ 是 $X$ 上的等价关系，则 $R$ 显然自反。又若 $xRy$ 且 $xRz$，由 $R$ 的对称性得 $yRx$，再由 $R$ 的传递性结合 $yRx$ 与 $xRz$，即得 $yRz$。\n- 充分性（$\\Leftarrow$）：设 $R$ 自反且满足“$\\{xRy, xRz\\} \\implies yRz$”。\n  1) 自反性：已知成立。\n  2) 对称性：对任意 $x, y \\in X$，若 $xRy$，因 $R$ 自反故有 $xRx$；由 $xRy$ 和 $xRx$ 应用已知规则，即得 $yRx$，故 $R$ 对称。\n  3) 传递性：对任意 $x, y, z \\in X$，若 $xRy$ 且 $yRz$，由已证对称性得 $yRx$；对 $yRx$ 和 $yRz$ 应用已知规则，即得 $xRz$，故 $R$ 传递。\n综上，$R$ 是 $X$ 上的等价关系。",
      "note": "等价关系极简刻画的经典考题，同理对称条件“若 $xRz$ 且 $yRz$，则 $xRy$”加上自反性也等价于等价关系。"
    },
    {
      "id": "ppt_ch03_07",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 例3.9.1",
      "q_type": "构造题",
      "importance": 1,
      "tags": [
        "形式文法",
        "产生式",
        "推导"
      ],
      "question": "考虑形如 `a = a+a`、`b = m[3]+b`、`m[1] = a+m[2]` 的赋值语句（左部量为简单变量 $a,b,c$ 或下标变量 $m[1],m[2],m[3]$，右部表达式为两个变量经 $+$ 或 $-$ 连接而成）。试构造描述该语言的文法 $G = (V_N, V_T, P, S)$，并给出句子 `a=b+m[1]` 的推导过程。",
      "answer": "【参考解答】令非终结符集 $V_N = \\{A, B, E, C, D, O\\}$（分别对应`<赋值语句>`、`<左部量>`、`<右部表达式>`、`<简单变量>`、`<下标变量>`、`<运算符>`），终结符集 $V_T = \\{a, b, c, m[1], m[2], m[3], +, -, =\\}$，开始符 $S = A$，产生式集 $P$ 为：\n$$A \\to B=E,\\quad B \\to C \\mid D,\\quad C \\to a \\mid b \\mid c,\\quad D \\to m[1] \\mid m[2] \\mid m[3],$$\n$$E \\to COC \\mid COD \\mid DOC \\mid DOD,\\quad O \\to + \\mid -.$$\n句子 `a=b+m[1]` 的最左推导过程如下：\n$$A \\Rightarrow B=E \\Rightarrow C=E \\Rightarrow a=E \\Rightarrow a=COD \\Rightarrow a=bOD \\Rightarrow a=b+D \\Rightarrow a=b+m[1].$$",
      "note": ""
    },
    {
      "id": "ppt_ch03_08",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 3.9习题选解第3题（P97例3.39）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "二元关系",
        "可加映射",
        "幂集"
      ],
      "question": "设 $A, B$ 为集合，$f: 2^A \\to 2^B$，若对任意 $E, F \\subseteq A$ 均有 $f(E \\cup F) = f(E) \\cup f(F)$，则称 $f$ 为可加映射。试证：一个从 $A$ 到 $B$ 的二元关系可以定义为从 $2^A$ 到 $2^B$ 的可加映射。",
      "answer": "【参考解答】给定从 $A$ 到 $B$ 的二元关系 $R \\subseteq A \\times B$，可定义映射 $f_R: 2^A \\to 2^B$ 为像映射：对任意 $E \\subseteq A$，\n$$f_R(E) = \\{b \\in B \\mid \\exists a \\in E,\\ (a,b) \\in R\\}.$$\n对任意 $E, F \\subseteq A$，有\n$$f_R(E \\cup F) = \\{b \\in B \\mid \\exists a \\in E \\cup F,\\ (a,b) \\in R\\} = \\{b \\in B \\mid \\exists a \\in E,\\ (a,b) \\in R\\} \\cup \\{b \\in B \\mid \\exists a \\in F,\\ (a,b) \\in R\\} = f_R(E) \\cup f_R(F),$$\n且显然 $f_R(\\varnothing) = \\varnothing$。因此 $f_R$ 是从 $2^A$ 到 $2^B$ 的可加映射，且由 $R = \\{(a,b) \\in A \\times B \\mid b \\in f_R(\\{a\\})\\}$ 可从 $f_R$ 唯一还原关系 $R$。\n（注：当 $A$ 为有限集且要求 $f(\\varnothing) = \\varnothing$，或一般集合上要求完全可加性 $f(\\bigcup_{i \\in I} E_i) = \\bigcup_{i \\in I} f(E_i)$ 且 $f(\\varnothing)=\\varnothing$ 时，二元关系与可加映射构成一一对应。）",
      "note": ""
    },
    {
      "id": "ppt_ch03_09",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 3.9习题选解第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "等价关系",
        "传递闭包",
        "关系运算"
      ],
      "question": "设 $R, S$ 是集合 $X$ 上的等价关系，试证：$(R \\cup S)^+$ 是 $X$ 上的等价关系。",
      "answer": "【参考解答】依次验证 $(R \\cup S)^+$ 的自反性、对称性和传递性：\n1) 自反性：因为 $R$ 是等价关系，故 $I_X \\subseteq R \\subseteq R \\cup S \\subseteq (R \\cup S)^+$，所以 $(R \\cup S)^+$ 自反。\n2) 对称性：因为 $R, S$ 均对称，所以 $(R \\cup S)^{-1} = R^{-1} \\cup S^{-1} = R \\cup S$，即 $R \\cup S$ 对称。对任意 $k \\ge 1$，有 $((R \\cup S)^k)^{-1} = ((R \\cup S)^{-1})^k = (R \\cup S)^k$。由于 $(R \\cup S)^+ = \\bigcup_{k=1}^{\\infty} (R \\cup S)^k$，对任意 $(x,y) \\in (R \\cup S)^+$，存在 $k \\ge 1$ 使得 $(x,y) \\in (R \\cup S)^k$，从而 $(y,x) \\in ((R \\cup S)^k)^{-1} = (R \\cup S)^k \\subseteq (R \\cup S)^+$，故 $(R \\cup S)^+$ 对称。\n3) 传递性：任何关系的传递闭包必是传递的，因此 $(R \\cup S)^+$ 传递。\n综上，$(R \\cup S)^+$ 是 $X$ 上的等价关系。",
      "note": "高频考题！$(R \\cup S)^+$ 实际上就是包含 $R$ 和 $S$ 的最小等价关系（即等价关系的“上确界”）。"
    },
    {
      "id": "ppt_ch03_10",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 3.9习题选解第5题（P101例3.48）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "等价关系",
        "集合的划分",
        "细化"
      ],
      "question": "设 $R_1, R_2$ 是集合 $X$ 上的等价关系，$C_1, C_2$ 是 $R_1, R_2$ 分别导出的 $X$ 的划分，试证：$C_1$ 的每个划分块都包含在 $C_2$ 的某个划分块中 $\\Leftrightarrow R_1 \\subseteq R_2$。",
      "answer": "【参考解答】设元素 $x \\in X$ 在 $R_1, R_2$ 下的等价类分别为 $[x]_1 \\in C_1$ 与 $[x]_2 \\in C_2$。\n- 充分性（$\\Leftarrow$）：设 $R_1 \\subseteq R_2$。对 $C_1$ 的任一划分块 $[x]_1$（$x \\in X$），任取 $y \\in [x]_1$，则 $(x,y) \\in R_1 \\subseteq R_2$，于是 $y \\in [x]_2$。这表明 $[x]_1 \\subseteq [x]_2 \\in C_2$，即 $C_1$ 的每个划分块都包含在 $C_2$ 的某个划分块中。\n- 必要性（$\\Rightarrow$）：设 $C_1$ 的每个划分块都包含在 $C_2$ 的某个划分块中。任取 $(x,y) \\in R_1$，则 $x, y \\in [x]_1 \\in C_1$。按题设，存在划分块 $B \\in C_2$ 使得 $[x]_1 \\subseteq B$，故 $x, y \\in B$。由于 $B$ 是 $R_2$ 的一个等价类，其中任意两元素均满足关系 $R_2$，从而 $(x,y) \\in R_2$。因此 $R_1 \\subseteq R_2$。",
      "note": ""
    },
    {
      "id": "ppt_ch03_11",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 3.9习题选解第6题",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "二元关系性质",
        "关系图",
        "构造"
      ],
      "question": "设 $X = \\{a, b, c\\}$，给出 $X$ 上的一个二元关系 $R$，使其同时不满足自反性、反自反性、对称性、反对称性和传递性，并画出 $R$ 的关系图。",
      "answer": "【参考解答】构造 $R = \\{(a,a), (a,b), (b,a), (b,c)\\}$。逐项验证如下：\n- 不满足自反性：$(b,b) \\notin R$；\n- 不满足反自反性：$(a,a) \\in R$；\n- 不满足对称性：$(b,c) \\in R$，但 $(c,b) \\notin R$；\n- 不满足反对称性：$(a,b) \\in R$ 且 $(b,a) \\in R$，但 $a \\neq b$；\n- 不满足传递性：$(a,b) \\in R$ 且 $(b,c) \\in R$，但 $(a,c) \\notin R$。\n关系图描述：顶点集为 $\\{a, b, c\\}$，有向边集为 $\\{(a,a), (a,b), (b,a), (b,c)\\}$（顶点 $a$ 处有一条自环，$a$ 与 $b$ 间有一对双向有向边，从 $b$ 到 $c$ 有一条有向边）。",
      "note": ""
    },
    {
      "id": "ppt_ch03_12",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 3.9习题选解第7题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "传递性",
        "二元关系",
        "反例构造"
      ],
      "question": "设 $X$ 是集合，$R, S \\subseteq X \\times X$ 且 $R, S$ 都是传递的，问：\n(1) $R \\cup S$ 是否是传递的？\n(2) $R \\cup S$ 是否是不传递的？",
      "answer": "【参考解答】\n(1) 不一定是传递的。反例：取 $X = \\{1, 2, 3\\}$，$R = \\{(1,2)\\}$，$S = \\{(2,3)\\}$，则 $R$ 和 $S$ 均真空传递，但 $R \\cup S = \\{(1,2), (2,3)\\}$ 满足 $(1,2), (2,3) \\in R \\cup S$ 而 $(1,3) \\notin R \\cup S$，故不传递。\n(2) 不一定是不传递的（即在特定条件下可以是传递的）。例如当 $R \\subseteq S$ 时（或取 $R = S = \\varnothing$），$R \\cup S = S$ 仍是传递的。",
      "note": "对比记忆：传递关系的交集 $R \\cap S$ 一定是传递的，但并集 $R \\cup S$ 不一定传递。"
    },
    {
      "id": "ppt_ch03_13",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 3.9习题选解第8题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "反自反性",
        "对称性",
        "传递性",
        "反对称性"
      ],
      "question": "设 $R$ 为集合 $X$ 上的二元关系，显然若 $R = I_X$，则 $R$ 是自反的、对称的和传递的。试证明：\n(1) 若 $R \\neq \\varnothing$（原题作 $R \\neq I_X$）且 $R$ 是反自反的和对称的，则 $R$ 不是传递的；\n(2) 若 $R \\neq I_X$ 且 $R$ 是反自反的和传递的，则 $R$ 是反对称的。",
      "answer": "【参考解答】\n(1) （勘误提示：当 $X \\neq \\varnothing$ 时，空关系 $R = \\varnothing$ 满足 $R \\neq I_X$ 且反自反、对称，但空关系也是传递的，因此严格需附加 $R \\neq \\varnothing$。）设 $R \\neq \\varnothing$，则存在 $(x,y) \\in R$。由于 $R$ 反自反，必有 $x \\neq y$；由 $R$ 对称，又有 $(y,x) \\in R$。若 $R$ 是传递的，则由 $(x,y) \\in R$ 和 $(y,x) \\in R$ 必推得 $(x,x) \\in R$，与 $R$ 的反自反性矛盾！故 $R$ 不是传递的。\n(2) 用反证法：假设 $R$ 不是反对称的，则存在 $x, y \\in X$（$x \\neq y$）使得 $(x,y) \\in R$ 且 $(y,x) \\in R$。由 $R$ 的传递性即得 $(x,x) \\in R$，这与 $R$ 的反自反性矛盾！因此 $R$ 必是反对称的（该结论对所有反自反且传递的关系均成立，包括 $R = \\varnothing$）。",
      "note": "原 PPT 题干写“$R \\neq I_X$”是想排除仅对角线的恒等关系，但漏排除了 $R=\\varnothing$ 的情形；答题时建议顺带点明 $R \\neq \\varnothing$。"
    },
    {
      "id": "ppt_ch03_14",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 3.9习题选解第9题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "等价关系",
        "等价类",
        "奇偶性"
      ],
      "question": "设 $\\mathbb{N}$ 是自然数集，定义 $\\mathbb{N}$ 上的关系 $R$ 如下：$R = \\{(x,y) \\mid x \\in \\mathbb{N},\\, y \\in \\mathbb{N},\\, x+y \\text{ 是偶数}\\}$。\n(1) 证明：$R$ 是一个等价关系；\n(2) 求关系 $R$ 的等价类。",
      "answer": "【参考解答】\n(1) 验证三个性质：\n- 自反性：对任意 $x \\in \\mathbb{N}$，$x+x = 2x$ 是偶数，故 $(x,x) \\in R$。\n- 对称性：若 $(x,y) \\in R$，则 $x+y$ 是偶数，故 $y+x = x+y$ 也是偶数，即 $(y,x) \\in R$。\n- 传递性：若 $(x,y) \\in R$ 且 $(y,z) \\in R$，则 $x+y = 2k$，$y+z = 2l$（$k,l \\in \\mathbb{Z}$），两式相加得 $x+z = 2(k+l-y)$ 为偶数，故 $(x,z) \\in R$。\n综上，$R$ 是 $\\mathbb{N}$ 上的等价关系。\n(2) 因为 $x+y$ 是偶数当且仅当 $x$ 与 $y$ 同奇偶，故 $R$ 共有两个等价类（设 $\\mathbb{N} = \\{0,1,2,\\dots\\}$）：\n$$[0] = \\{2k \\mid k \\in \\mathbb{N}\\} \\text{（全体自然数中的偶数）},\\qquad [1] = \\{2k+1 \\mid k \\in \\mathbb{N}\\} \\text{（全体奇数）}.$$",
      "note": ""
    },
    {
      "id": "ppt_ch03_15",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 3.9习题选解第10题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "关系复合",
        "自反性",
        "对称性",
        "反对称性"
      ],
      "question": "设 $R$ 是集合 $X$ 上的二元关系，下面的结论是否正确？并证明你的结论。\n(1) $R$ 是自反的，则 $R \\cdot R$ 也是自反的；\n(2) $R$ 是对称的，则 $R \\cdot R$ 也是对称的；\n(3) $R$ 是反自反和传递的，则 $R$ 是反对称的。",
      "answer": "【参考解答】三个结论全部正确，证明如下：\n(1) 正确。对任意 $x \\in X$，因为 $R$ 自反，故 $(x,x) \\in R$。由复合关系定义，$(x,x) \\in R$ 且 $(x,x) \\in R$ 推出 $(x,x) \\in R \\cdot R$，因此 $R \\cdot R$ 也是自反的。\n(2) 正确。任取 $(x,z) \\in R \\cdot R$，由复合定义存在 $y \\in X$ 使 $(x,y) \\in R$ 且 $(y,z) \\in R$。因 $R$ 对称，故 $(z,y) \\in R$ 且 $(y,x) \\in R$，从而 $(z,x) \\in R \\cdot R$。因此 $R \\cdot R$ 也是对称的。\n(3) 正确。反证：若 $R$ 不是反对称的，则存在 $x, y \\in X$（$x \\neq y$）使得 $(x,y) \\in R$ 且 $(y,x) \\in R$。由 $R$ 的传递性推出 $(x,x) \\in R$，这与 $R$ 反自反矛盾。故 $R$ 是反对称的。",
      "note": ""
    },
    {
      "id": "ppt_ch03_16",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 3.9习题选解第11题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "关系闭包",
        "反自反性",
        "反对称性"
      ],
      "question": "是否可以定义二元关系的反自反闭包与二元关系的反对称闭包？为什么？",
      "answer": "【参考解答】不可以定义。原因如下：\n根据闭包的定义，二元关系 $R$ 关于性质 $P$ 的闭包必须是包含 $R$ 的、具有性质 $P$ 的最小关系（即 $R \\subseteq C(R)$）。\n1) 若 $R$ 本身不是反自反的（即存在 $x \\in X$ 使 $(x,x) \\in R$），则任何包含 $R$ 的超集 $R' \\supseteq R$ 也必包含 $(x,x)$，都不可能具有反自反性，因而不存在包含 $R$ 的反自反关系；\n2) 若 $R$ 本身不是反对称的（即存在 $x \\neq y$ 使 $(x,y) \\in R$ 且 $(y,x) \\in R$），则任何包含 $R$ 的超集 $R' \\supseteq R$ 也必同时包含 $(x,y)$ 和 $(y,x)$，都不可能具有反对称性，因而不存在包含 $R$ 的反对称关系。\n因此，无法对一般二元关系定义反自反闭包和反对称闭包。",
      "note": "非常经典的概念辨析题，简答/判断题高频考点。"
    },
    {
      "id": "ppt_ch03_17",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 3.9习题选解第12题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "等价关系",
        "等价类"
      ],
      "question": "设 $R$ 是整数集 $\\mathbb{Z}$ 上的关系，$mRn \\Leftrightarrow m^2 = n^2$。\n(1) 证明：$R$ 是等价关系；\n(2) 确定 $R$ 的等价类。",
      "answer": "【参考解答】\n(1) 1) 自反性：对任意 $m \\in \\mathbb{Z}$，$m^2 = m^2$，故 $mRm$。\n2) 对称性：若 $mRn$，则 $m^2 = n^2$，即 $n^2 = m^2$，故 $nRm$。\n3) 传递性：若 $mRn$ 且 $nRk$，则 $m^2 = n^2$ 且 $n^2 = k^2$，故 $m^2 = k^2$，即 $mRk$。\n综上，$R$ 是 $\\mathbb{Z}$ 上的等价关系。\n(2) 因为 $m^2 = n^2 \\Leftrightarrow n = \\pm m$，所以 $0$ 的等价类为 $[0] = \\{0\\}$；对每个正整数 $k \\in \\mathbb{Z}^+$，等价类为 $[k] = \\{-k, k\\}$。全部等价类为 $\\{0\\}$ 及 $\\{-k, k\\}$（$k = 1, 2, 3, \\dots$）。",
      "note": ""
    },
    {
      "id": "ppt_ch03_18",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 3.9习题选解第13题",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "等价关系",
        "集合的划分",
        "等价类"
      ],
      "question": "设 $X = \\{1, 2, 3, 4\\} \\times \\{1, 2, 3, 4\\}$，$X$ 上的二元关系 $R$ 定义为：$(x,y)R(u,v) \\Leftrightarrow |x-y| = |u-v|$。\n(1) 证明：$R$ 是 $X$ 上的等价关系；\n(2) 确定由 $R$ 对集合 $X$ 的划分。",
      "answer": "【参考解答】\n(1) 由实数绝对值相等关系的性质直接验证：对任意 $(x,y) \\in X$，$|x-y|=|x-y|$，故自反；若 $|x-y|=|u-v|$，则 $|u-v|=|x-y|$，故对称；若 $|x-y|=|u-v|$ 且 $|u-v|=|s-t|$，则 $|x-y|=|s-t|$，故传递。因此 $R$ 是 $X$ 上的等价关系。\n(2) 当 $x, y \\in \\{1, 2, 3, 4\\}$ 时，$|x-y|$ 的可能取值为 $0, 1, 2, 3$，对应 $4$ 个划分块：\n- $A_0 = \\{(1,1), (2,2), (3,3), (4,4)\\}$；\n- $A_1 = \\{(1,2), (2,1), (2,3), (3,2), (3,4), (4,3)\\}$；\n- $A_2 = \\{(1,3), (3,1), (2,4), (4,2)\\}$；\n- $A_3 = \\{(1,4), (4,1)\\}$。\n故 $R$ 对 $X$ 的划分为 $\\{A_0, A_1, A_2, A_3\\}$。",
      "note": ""
    },
    {
      "id": "ppt_ch03_19",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 3.9习题选解第14题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "等价关系",
        "笛卡尔积"
      ],
      "question": "设 $R_1$ 是集合 $X$ 上的等价关系，$R_2$ 是集合 $Y$ 上的等价关系。在 $S = X \\times Y$ 上定义关系 $R$ 如下：\n$$(x_1, y_1) R (x_2, y_2) \\Leftrightarrow (x_1, x_2) \\in R_1 \\text{ 且 } (y_1, y_2) \\in R_2.$$\n证明：$R$ 是 $S$ 上的等价关系。",
      "answer": "【参考解答】\n1) 自反性：对任意 $(x,y) \\in S$，由 $R_1, R_2$ 的自反性知 $(x,x) \\in R_1$ 且 $(y,y) \\in R_2$，故 $(x,y)R(x,y)$。\n2) 对称性：若 $(x_1, y_1) R (x_2, y_2)$，则 $(x_1, x_2) \\in R_1$ 且 $(y_1, y_2) \\in R_2$。由 $R_1, R_2$ 的对称性得 $(x_2, x_1) \\in R_1$ 且 $(y_2, y_1) \\in R_2$，即 $(x_2, y_2) R (x_1, y_1)$。\n3) 传递性：若 $(x_1, y_1) R (x_2, y_2)$ 且 $(x_2, y_2) R (x_3, y_3)$，则 $(x_1, x_2), (x_2, x_3) \\in R_1$ 且 $(y_1, y_2), (y_2, y_3) \\in R_2$。由 $R_1, R_2$ 的传递性得 $(x_1, x_3) \\in R_1$ 且 $(y_1, y_3) \\in R_2$，即 $(x_1, y_1) R (x_3, y_3)$。\n综上，$R$ 是 $S$ 上的等价关系。",
      "note": ""
    },
    {
      "id": "ppt_ch03_20",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 3.9习题选解第15题",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "等价关系",
        "等价类计数"
      ],
      "question": "设 $X = \\{1, 2, \\dots, n\\}$，$S = X \\times X$。$R$ 是 $S$ 上的如下关系：对任意 $(i,j), (k,l) \\in S$，$(i,j)R(k,l) \\Leftrightarrow i+j = k+l$。\n(1) 证明：$R$ 是等价关系；\n(2) 求等价类个数。",
      "answer": "【参考解答】\n(1) 对任意 $(i,j) \\in S$，$i+j=i+j$（自反）；若 $i+j=k+l$，则 $k+l=i+j$（对称）；若 $i+j=k+l$ 且 $k+l=p+q$，则 $i+j=p+q$（传递）。故 $R$ 是 $S$ 上的等价关系。\n(2) 对 $(i,j) \\in \\{1, 2, \\dots, n\\} \\times \\{1, 2, \\dots, n\\}$，和 $s = i+j$ 的取值范围为 $2 \\le s \\le 2n$，且其中的每个整数 $s \\in \\{2, 3, \\dots, 2n\\}$ 均可取到（如 $2 \\le s \\le n+1$ 取 $(1, s-1)$，$n+1 < s \\le 2n$ 取 $(s-n, n)$）。因此，每个整数 $s$ 恰好对应一个等价类，等价类总数为 $2n - 2 + 1 = 2n - 1$。",
      "note": ""
    },
    {
      "id": "ppt_ch03_21",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 3.9习题选解第16题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "拟序关系",
        "等价关系",
        "商集",
        "偏序关系"
      ],
      "question": "设 $R$ 是集合 $X$ 上自反且传递的二元关系，则：\n(1) 给出 $R$ 的一个实例；\n(2) 定义 $\\cong \\subseteq X \\times X$，$x \\cong y \\Leftrightarrow xRy \\text{ 且 } yRx$，试证 $\\cong$ 是等价关系；\n(3) 定义 $\\le \\subseteq (X/\\cong) \\times (X/\\cong)$，$[x] \\le [y] \\Leftrightarrow xRy$，试证 $\\le$ 是偏序关系。",
      "answer": "【参考解答】\n(1) 实例：取 $X = \\{1, 2, 3\\}$，$R = \\{(1,1), (2,2), (3,3), (1,2), (2,1), (1,3), (2,3)\\}$（或复数集上按模长比较 $z_1 R z_2 \\Leftrightarrow |z_1| \\le |z_2|$，或有向图顶点间的可达关系）。该关系自反且传递，但一般既非对称也非反对称。\n(2) 证明 $\\cong$ 是等价关系：\n- 自反性：由 $R$ 自反得 $xRx$，故 $x \\cong x$；\n- 对称性：若 $x \\cong y$，即 $xRy$ 且 $yRx$，显有 $yRx$ 且 $xRy$，故 $y \\cong x$；\n- 传递性：若 $x \\cong y$ 且 $y \\cong z$，则 $xRy, yRx, yRz, zRy$；由 $R$ 的传递性得 $xRz$ 且 $zRx$，即 $x \\cong z$。\n(3) 先证 $\\le$ 的良定义性（与代表元无关）：若 $[x]=[x']$ 且 $[y]=[y']$，则 $x'Rx$ 与 $yRy'$ 均成立。于是当 $xRy$ 时，由传递性有 $x'RxRyRy' \\implies x'Ry'$；反之同理，故 $[x] \\le [y]$ 的定义良定。\n再证偏序关系三性质：\n- 自反性：由 $xRx$ 得 $[x] \\le [x]$；\n- 反对称性：若 $[x] \\le [y]$ 且 $[y] \\le [x]$，则 $xRy$ 且 $yRx$，即 $x \\cong y$，故 $[x] = [y]$；\n- 传递性：若 $[x] \\le [y]$ 且 $[y] \\le [z]$，则 $xRy$ 且 $yRz$，由 $R$ 的传递性得 $xRz$，故 $[x] \\le [z]$。\n综上，$\\le$ 是商集 $X/\\cong$ 上的偏序关系。",
      "note": "极高价值真题原型！第(3)问必须先验证良定义（代表元无关性），否则会扣分。"
    },
    {
      "id": "ppt_ch03_22",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第3章PPT 3.9习题选解第17题",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "偏序集",
        "极大元",
        "最大元",
        "反例构造"
      ],
      "question": "是否存在一个偏序关系 $\\le$，使得偏序集 $(X, \\le)$ 中有唯一的极大元素，但没有最大元素？若有请给出一个具体例子；若没有，请证明之。",
      "answer": "【参考解答】存在（注：有穷偏序集中不可能存在，但无穷偏序集中存在）。\n构造反例：取集合 $X = \\mathbb{N} \\cup \\{a\\}$（其中 $a \\notin \\mathbb{N}$，$\\mathbb{N} = \\{0, 1, 2, \\dots\\}$），定义 $X$ 上的偏序关系 $\\le$ 为：\n$$\\le \\;=\\; \\{(a, a)\\} \\cup \\{(m, n) \\mid m, n \\in \\mathbb{N},\\, m \\le_{\\mathbb{N}} n\\},$$\n即自然数集内部按通常大小比较，而元素 $a$ 与所有自然数均不可比。\n验证如下：\n1) $(X, \\le)$ 满足自反性、反对称性与传递性，确为偏序集；\n2) 极大元唯一性：对任何 $n \\in \\mathbb{N}$，均有 $n < n+1$，故 $\\mathbb{N}$ 中没有极大元素；而没有任何元素严格大于 $a$，故 $a$ 是 $(X, \\le)$ 中唯一的极大元素；\n3) 无最大元素：因为 $0 \\not\\le a$，所以 $a$ 不是最大元素；又 $\\mathbb{N}$ 中亦无最大元素，故 $(X, \\le)$ 没有最大元素。",
      "note": "极易出错！不能想当然套用有限集规律“唯一极大元必为最大元”，这与第4章“不能把有穷的规律想当然地用于无穷上”呼应。"
    },
    {
      "id": "old_2020gt_04",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "exam_old",
      "source_detail": "2020春哈工大《集合论与图论》期末试题 第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "对称关系",
        "关系复合",
        "逆关系"
      ],
      "question": "设 $R, S$ 是 $X$ 上的满足 $R \\circ S \\subseteq S \\circ R$ 的对称关系，证明：$R \\circ S = S \\circ R$。（6分）",
      "answer": "【参考解答】\n因为 $R, S$ 为对称关系，所以 $R^{-1} = R$ 且 $S^{-1} = S$。\n利用逆关系的性质 $(A \\circ B)^{-1} = B^{-1} \\circ A^{-1}$ 以及关系包含在求逆下的保序性（若 $A \\subseteq B$ 则 $A^{-1} \\subseteq B^{-1}$），由已知 $R \\circ S \\subseteq S \\circ R$ 两端同时求逆，得：\n$$(R \\circ S)^{-1} \\subseteq (S \\circ R)^{-1},$$\n即：\n$$S^{-1} \\circ R^{-1} \\subseteq R^{-1} \\circ S^{-1}.$$\n将 $R^{-1} = R,\\ S^{-1} = S$ 代入上式，得：\n$$S \\circ R \\subseteq R \\circ S.$$\n结合已知条件 $R \\circ S \\subseteq S \\circ R$，故 $R \\circ S = S \\circ R$。",
      "note": "经典关系运算题，切忌直接用“存在中间元素”暴力展开而忽略利用逆关系公式一击必杀。"
    },
    {
      "id": "old_2021gt_01",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "exam_old",
      "source_detail": "2021秋哈工大《集合论与图论》期末试卷（回忆版）填空题第3题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "等价关系",
        "集合划分",
        "贝尔数"
      ],
      "question": "求 $4$ 元集上的不同等价关系数量。",
      "answer": "【参考解答】\n$4$ 元集上的等价关系与 $4$ 元集的划分一一对应，其总数即第 $4$ 个贝尔数 $B_4$（第二类斯特林数之和 $\\sum_{k=1}^4 S(4, k)$）：\n- 划分为 $1$ 块：$S(4,1) = 1$（形如 $4$）；\n- 划分为 $2$ 块：$S(4,2) = \\binom{4}{1} + \\frac{1}{2}\\binom{4}{2} = 4 + 3 = 7$（形如 $3+1$ 有 $4$ 种，$2+2$ 有 $3$ 种）；\n- 划分为 $3$ 块：$S(4,3) = \\binom{4}{2} = 6$（形如 $2+1+1$）；\n- 划分为 $4$ 块：$S(4,4) = 1$（形如 $1+1+1+1$）。\n故共有 $1 + 7 + 6 + 1 = 15$ 个不同的等价关系。",
      "note": "常见贝尔数：$B_1=1, B_2=2, B_3=5, B_4=15, B_5=52$。"
    },
    {
      "id": "old_2021gt_04",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "exam_old",
      "source_detail": "2021秋哈工大《集合论与图论》期末试卷（回忆版）填空题第7题",
      "q_type": "填空题",
      "importance": 2,
      "tags": [
        "哈斯图",
        "上界与下界",
        "确界"
      ],
      "question": "已知偏序关系 $\\langle \\{1,2,3,4,5,6,7,8\\}, \\preceq \\rangle$ 的哈斯图（见原卷附图：底层元素 $1$ 覆盖于 $2, 3$ 之下；$2$ 覆盖于 $4, 5$ 之下；$3$ 覆盖于 $5$ 之下；$4$ 覆盖于 $6, 7$ 之下；$5$ 覆盖于 $7$ 之下；$6, 7$ 覆盖于顶层元素 $8$ 之下），求子集 $B = \\{2, 3, 4, 5, 7\\}$ 的上界、上确界、下界、下确界。",
      "answer": "【参考解答】\n由哈斯图读出偏序关系：\n- $B$ 的所有元素均 $\\preceq 7$ 且 $\\preceq 8$（如 $2 \\preceq 4 \\preceq 7$，$3 \\preceq 5 \\preceq 7$），$6$ 与 $3, 5, 7$ 不可比，$2,3,4,5$ 均不能同时大于所有元素：\n  - **上界**：$\\{7, 8\\}$；\n  - **上确界**（最小上界）：$7$（因为 $7 \\preceq 8$）。\n- 比 $B$ 中所有元素（特别是极小元 $2, 3$）都小的元素只有 $1$：\n  - **下界**：$\\{1\\}$；\n  - **下确界**（最大下界）：$1$。",
      "note": ""
    },
    {
      "id": "old_2021gt_06",
      "chapter": 3,
      "chapter_name": "第3章 关系",
      "source_type": "exam_old",
      "source_detail": "2021秋哈工大《集合论与图论》期末试卷（回忆版）大题第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "偏序关系",
        "关系矩阵",
        "哈斯图",
        "极大元与极小元"
      ],
      "question": "在集合 $A = \\{a,b,c,d,e\\}$ 上有关系 $R$ 定义如下：\n$$R = \\{\\langle a,a \\rangle, \\langle a,b \\rangle, \\langle a,c \\rangle, \\langle a,d \\rangle, \\langle a,e \\rangle, \\langle b,b \\rangle, \\langle b,c \\rangle, \\langle b,e \\rangle, \\langle c,c \\rangle, \\langle c,e \\rangle, \\langle d,d \\rangle, \\langle d,e \\rangle, \\langle e,e \\rangle\\}$$\n(1) 写出其关系矩阵；\n(2) 验证 $R$ 是偏序关系；\n(3) 画出其哈斯图；\n(4) 对于 $B = \\{b,d,e\\}$，说明其最大元、极大元、最小元、极小元是否存在，若存在，则写出。（10分）",
      "answer": "【参考解答】\n(1) 按序 $(a, b, c, d, e)$，关系矩阵 $M_R$ 为：\n$$M_R = \\begin{pmatrix}\n1 & 1 & 1 & 1 & 1 \\\\\n0 & 1 & 1 & 0 & 1 \\\\\n0 & 0 & 1 & 0 & 1 \\\\\n0 & 0 & 0 & 1 & 1 \\\\\n0 & 0 & 0 & 0 & 1\n\\end{pmatrix}.$$\n\n(2) **偏序关系验证**：\n- **自反性**：$M_R$ 主对角线元素全为 $1$（所有 $\\langle x, x \\rangle \\in R$），故 $R$ 自反；\n- **反对称性**：对 $i \\neq j$，不存在 $M_{ij} = M_{ji} = 1$（$M_R$ 为上三角矩阵），即若 $\\langle x,y \\rangle \\in R$ 且 $\\langle y,x \\rangle \\in R$ 必有 $x = y$，故 $R$ 反对称；\n- **传递性**：逐一验证有序对复合（或计算布尔矩阵乘积 $M_R \\odot M_R = M_R$）：\n  - $a$ 到所有元素均有关系；\n  - $b$ 可达 $c, e$，而 $c$ 可达 $e$，且 $\\langle b, e \\rangle \\in R$；\n  - $c, d$ 均仅达自身与 $e$，$e$ 仅达自身。\n  故对所有 $\\langle x,y \\rangle, \\langle y,z \\rangle \\in R$ 均有 $\\langle x,z \\rangle \\in R$，$R$ 传递。\n因此 $R$ 是偏序关系。\n\n(3) **哈斯图结构描述**：\n从下到上共 $4$ 层：$a$ 位于最底层，向上分别连接 $b$ 和 $d$；$b$ 向上连接 $c$；$c$ 和 $d$ 向上共同连接到最顶层元素 $e$（无向/上行覆盖边：$\\{a,b\\}, \\{a,d\\}, \\{b,c\\}, \\{c,e\\}, \\{d,e\\}$）。\n\n(4) 对于子集 $B = \\{b, d, e\\}$（在 $R$ 中 $b \\preceq e,\\ d \\preceq e$，而 $b$ 与 $d$ 不可比）：\n- **最大元**：存在，为 $e$（因 $B$ 中所有元素均满足 $x \\preceq e$）；\n- **极大元**：存在，为 $e$；\n- **最小元**：不存在（因 $b$ 与 $d$ 互不可比，没有元素同时小于等于 $b$ 和 $d$）；\n- **极小元**：存在，为 $b$ 和 $d$（$B$ 中没有元素严格小于 $b$ 或严格小于 $d$）。",
      "note": ""
    },
    {
      "id": "exam_2023a_s01",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》三、简答题第1题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "康托对角线法",
        "不可数集",
        "可逆映射",
        "复合映射"
      ],
      "question": "(1) 给出证明一个集合不可数的对角线法的基本思想。\n(2) 试证明：如果 $f: X \\to Y$，$g: Y \\to Z$ 都是可逆的，则 $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$。",
      "answer": "(1) 采用反证法。假设集合 $X$ 是可数集，则 $X$ 的元素可以排成一个没有重复项的无穷序列，构造一个属于 $X$ 的元素，让它与列出的每个元素都不同。特别地，如果 $X$ 的每个元素可以用一个 $0,1$ 的无穷序列来表示，则令新构造的元素的第 $i$ 位与前面列出的第 $i$ 个元素的第 $i$ 位不同即可。于是新构造的元素属于 $X$ 但未被列入，矛盾。因此 $X$ 不可数。\n\n(2) 因为\n$$(g \\circ f) \\circ (f^{-1} \\circ g^{-1}) = g \\circ (f \\circ f^{-1}) \\circ g^{-1} = g \\circ I_Y \\circ g^{-1} = g \\circ g^{-1} = I_Z,$$\n而且\n$$(f^{-1} \\circ g^{-1}) \\circ (g \\circ f) = f^{-1} \\circ (g^{-1} \\circ g) \\circ f = f^{-1} \\circ I_Y \\circ f = f^{-1} \\circ f = I_X,$$\n所以 $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$。",
      "note": "注：原卷答案中 (2) 第一行最右端将恒等映射误印为 $I_Y$，已修正为 $I_Z$（$(g\\circ f): X\\to Z$ 故与右逆复合应为 $Z$ 上恒等映射 $I_Z$，$f\\circ f^{-1} = I_Y$ 且 $g^{-1}\\circ g = I_Y$）。"
    },
    {
      "id": "exam_2024sim_c02",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》一、选择题第2题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "集合等势",
        "可数集与连续统"
      ],
      "question": "下列集合中不与区间 $[0, 1]$ 对等的是？\nA. $[1920, 2024)$\nB. 全体实数之集\nC. 全体无理数之集\nD. 全体有理数之集",
      "answer": "D。$[0, 1]$、$[1920, 2024)$、$\\mathbb{R}$ 及全体无理数集均具有连续统势 $c = 2^{\\aleph_0}$，而全体有理数集 $\\mathbb{Q}$ 是可数无穷集（基数为 $\\aleph_0$）。",
      "note": ""
    },
    {
      "id": "exam_2024sim_c06",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》一、选择题第6题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "基数比较",
        "连续统势"
      ],
      "question": "下列描述正确的是（ ）。\nA. 不可数集的元素个数都是一样多的\nB. 具有连续统势的集合，比可数集合含有更多的元素\nC. 有无限多元素的集合，它们的元素个数都相等\nD. 有穷集合的基数可能大于无穷集合的基数",
      "answer": "B。可数无穷集基数为 $\\aleph_0$，连续统势 $c = 2^{\\aleph_0} > \\aleph_0$。由康托定理，不存在最大基数，不可数集基数不尽相同。",
      "note": ""
    },
    {
      "id": "exam_2024sim_s01",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》三、简答题第1题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "康托对角线法",
        "连续统",
        "逆关系"
      ],
      "question": "(1) 利用康托对角线法证明 $0, 1$ 的无穷序列的全体构成的集合是连续统。\n(2) 设 $R, S$ 是 $X$ 上的二元关系，试证：$(R \\cup S)^{-1} = R^{-1} \\cup S^{-1}$。",
      "answer": "(1) 【证明】采用反证法。先知 $0,1$ 无穷序列全体 $S$ 与 $[0,1]$ 等势（或先证其不可数：假设 $S$ 是可数集，则 $S$ 中全部元素可排成无重复项的无穷序列 $a_1, a_2, a_3, \\dots$。对于任意的 $i \\in \\mathbb{N}$，$0,1$ 序列 $a_i$ 记为 $a_{i1}, a_{i2}, a_{i3}, \\dots$。按如下方法构造 $0,1$ 的无穷序列 $b_1, b_2, b_3, \\dots$：对于任意的 $i \\in \\mathbb{N}$，如果 $a_{ii} = 0$ 则 $b_i = 1$；否则 $b_i = 0$。显然，序列 $b_1, b_2, b_3, \\dots$ 属于 $S$，但在 $a_1, a_2, a_3, \\dots$ 中未被列入，矛盾，故 $S$ 不可数；再结合 $S$ 中序列经二进制小数映射与 $[0,1]$ 等势，即证其基数为连续统 $c$）。\n\n(2) 【证明】假设 $(x, y) \\in (R \\cup S)^{-1}$，则 $(y, x) \\in R \\cup S$，即 $(y, x) \\in R$ 或 $(y, x) \\in S$。于是 $(x, y) \\in R^{-1}$ 或 $(x, y) \\in S^{-1}$，即 $(x, y) \\in R^{-1} \\cup S^{-1}$，因而 $(R \\cup S)^{-1} \\subseteq R^{-1} \\cup S^{-1}$。\n反之，假设 $(x, y) \\in R^{-1} \\cup S^{-1}$，则 $(x, y) \\in R^{-1}$ 或 $(x, y) \\in S^{-1}$。于是 $(y, x) \\in R$ 或 $(y, x) \\in S$，即 $(y, x) \\in R \\cup S$。从而 $(x, y) \\in (R \\cup S)^{-1}$，因此 $R^{-1} \\cup S^{-1} \\subseteq (R \\cup S)^{-1}$。\n综上，$(R \\cup S)^{-1} = R^{-1} \\cup S^{-1}$。",
      "note": ""
    },
    {
      "id": "exam_2025a_04",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "exam_main",
      "source_detail": "《2025秋离散数学A卷回忆题》第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "无穷集基数",
        "可数集",
        "康托-伯恩斯坦定理",
        "集合等势"
      ],
      "question": "(1) 设 $M$ 是无穷集合，$A$ 是至多可数集合，证明 $M \\cup A$ 与 $M$ 等势。\n(2) 证明所有无穷二元序列构成的集合 $\\{0, 1\\}^{\\mathbb{N}}$ 与所有无穷三元序列构成的集合 $\\{0, 1, 2\\}^{\\mathbb{N}}$ 等势。",
      "answer": "【证明】\n(1) 设 $M$ 无穷、$A$ 至多可数。在允许使用选择公理的前提下，必可从无穷集 $M$ 中取出一个可数无穷子集 $C$。令 $B = A \\setminus M$，则 $B$ 至多可数且与 $M$ 不交。\n由于 $C$ 是可数无穷集、$B$ 至多可数，因此 $C \\cup B$ 与 $C$ 均是可数无穷集，故二者之间存在双射 $g: C \\cup B \\to C$。\n现定义映射 $f: M \\cup A \\to M$：\n$$f(x) = \\begin{cases} g(x), & x \\in C \\cup B, \\\\ x, & x \\in M \\setminus C. \\end{cases}$$\n因 $M \\cup A = (M \\setminus C) \\sqcup (C \\cup B)$ 且 $M = (M \\setminus C) \\sqcup C$，故 $f$ 是 $M \\cup A$ 到 $M$ 的双射，即 $M \\cup A \\sim M$。\n\n(2) 显然 $\\{0, 1\\}^{\\mathbb{N}} \\subseteq \\{0, 1, 2\\}^{\\mathbb{N}}$，从而恒等嵌入映射 $i: \\{0,1\\}^{\\mathbb{N}} \\to \\{0,1,2\\}^{\\mathbb{N}}$ 是单射。\n反方向构造单射 $h: \\{0,1,2\\}^{\\mathbb{N}} \\to \\{0,1\\}^{\\mathbb{N}}$：将数字 $0, 1, 2$ 分别编码为定长二元块 $00, 01, 10$，将任一三元无穷序列 $(x_1, x_2, x_3, \\dots)$ 按位编码并依次拼接为二元无穷序列。每两位一组可以唯一还原原三元序列，因此 $h$ 是单射。\n由康托–伯恩斯坦（Cantor-Bernstein）定理可知，$\\{0, 1\\}^{\\mathbb{N}} \\sim \\{0, 1, 2\\}^{\\mathbb{N}}$。（也可直接采用变长前缀码 $0 \\mapsto 0, 1 \\mapsto 10, 2 \\mapsto 11$ 构造二者之间的双射。）",
      "note": ""
    },
    {
      "id": "exam_2025wt_11",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "exam_main",
      "source_detail": "《2025秋问天讲师团模拟试题》二、证明题第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "基数运算",
        "康托-伯恩斯坦定理",
        "康托对角线法",
        "不可数集"
      ],
      "question": "I. $c = |[0, 1]| = |\\mathbb{R}|$，利用 Cantor-Bernstein 定理证明：$c^c = 2^c$；\nII. 说明 Cantor 对角线法的基本思想，并且借此证明出区间 $[0, 1]$ 中所有数的集合是不可数的。",
      "answer": "【参考解答】\nI. 【证明】由基数的定义，$2^c = |\\{0, 1\\}^{[0,1]}|$，$c^c = |[0, 1]^{[0,1]}|$。\n(1) 因为 $\\{0, 1\\} \\subseteq [0, 1]$，每个映射 $f: [0,1] \\to \\{0,1\\}$ 自然也是 $[0,1] \\to [0,1]$ 的映射，即 $\\{0,1\\}^{[0,1]} \\subseteq [0,1]^{[0,1]}$，从而存在从 $\\{0,1\\}^{[0,1]}$ 到 $[0,1]^{[0,1]}$ 的单射（恒等嵌入），故 $2^c \\le c^c$。\n(2) 另一方面，每个实数 $x \\in [0, 1]$ 都可以唯一表示为一个二元（或十进制）无穷序列（如对有限二进制小数规定取尾数全 $0$ 而不取全 $1$，并特判 $1$），从而存在从 $[0, 1]$ 到 $\\{0, 1\\}^{\\mathbb{N}}$ 的单射，即 $c \\le 2^{\\aleph_0}$（事实上 $c = 2^{\\aleph_0}$）。因此存在从 $[0,1]^{[0,1]}$ 到 $(\\{0,1\\}^{\\mathbb{N}})^{[0,1]}$ 的单射。\n由函数空间指数律 $(\\{0,1\\}^{\\mathbb{N}})^{[0,1]} \\sim \\{0,1\\}^{\\mathbb{N} \\times [0,1]}$，以及 $\\mathbb{N} \\times [0,1]$ 与 $[0,1]$ 等势（可将 $[0,1]$ 拆为可数个子区间 $[0, 1/2), [1/2, 3/4), \\dots$ 分别与各 $\\{k\\} \\times [0,1]$ 双射），可得 $|\\{0,1\\}^{\\mathbb{N} \\times [0,1]}| = 2^{\\aleph_0 \\cdot c} = 2^c$，从而 $c^c \\le 2^c$。\n由 Cantor-Bernstein 定理，由 $2^c \\le c^c$ 与 $c^c \\le 2^c$ 即得 $c^c = 2^c$。\n\nII. 【证明】\n- **Cantor 对角线法的基本思想**：采用反证法。若假设某无穷集合 $X$ 可数，则可将其全部元素不重不漏地排成一个无穷序列 $a_1, a_2, a_3, \\dots$；再将每个元素按某种无限展开形式列出（如无穷序列或小数展开），通过构造一个新元素 $b \\in X$，使其第 $i$ 个分量与序列中第 $i$ 个元素 $a_i$ 的第 $i$ 个分量（即“对角线”位置）不同，从而 $b$ 异于列表中所有元素，产生矛盾，证明 $X$ 不可数。\n- **证明 $[0, 1]$ 不可数**：假设 $[0, 1]$ 是可数集，则区间 $[0, 1]$ 中全体实数可排成一个无穷序列 $x_1, x_2, x_3, \\dots$。将每个 $x_i$ 写成标准十进制小数形式 $x_i = 0.a_{i1} a_{i2} a_{i3} \\dots$（若遇到有限小数如 $0.5$，统一写成尾数全 $0$ 的形式 $0.5000\\dots$，而不用 $0.4999\\dots$；$1$ 写作 $1.000\\dots$，不影响以下构造）。\n  按如下规则构造十进制小数 $y = 0.b_1 b_2 b_3 \\dots$：对每个 $i \\ge 1$，\n  $$b_i = \\begin{cases} 1, & \\text{若 } a_{ii} \\ne 1, \\\\ 2, & \\text{若 } a_{ii} = 1. \\end{cases}$$\n  由于 $y$ 的每一位数字只能是 $1$ 或 $2$，它既不等于 $0$ 或 $1$，也不可能出现尾数全 $0$ 与全 $9$ 的双表示问题，因此 $y \\in (0, 1) \\subseteq [0, 1]$ 且表示唯一。但对任意 $i \\ge 1$，$y$ 的第 $i$ 位小数 $b_i \\ne a_{ii}$，故 $y \\ne x_i$。这说明 $y \\in [0, 1]$ 未被列入序列 $x_1, x_2, \\dots$ 中，矛盾！\n  因此，区间 $[0, 1]$ 中所有数的集合是不可数的。",
      "note": ""
    },
    {
      "id": "hw_ch04_01",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "hw_26fall",
      "source_detail": "26秋第4章作业第1题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "可数集",
        "特征函数",
        "有穷子集"
      ],
      "question": "利用特征函数证明自然数集 $\\mathbb{N}$ 的有穷子集之集是可数集。",
      "answer": "【证明】\n记 $\\mathbb{N} = \\{a_1, a_2, \\cdots, a_n, \\cdots\\}$，令 $S = \\{C \\mid C \\subseteq \\mathbb{N},\\; |C| < \\infty\\}$ 为 $\\mathbb{N}$ 的所有有穷子集构成的集合。\n\n对任意 $C \\in S$，作 $C$ 的特征函数 $\\chi_C: \\mathbb{N} \\to \\{0, 1\\}$，定义为\n$$\\chi_C(a_i) = \\begin{cases} 1, & a_i \\in C, \\\\ 0, & a_i \\notin C. \\end{cases}$$\n于是 $\\chi_C$ 对应一个由 $0, 1$ 构成的无穷序列 $(\\chi_C(a_1), \\chi_C(a_2), \\cdots)$。因为 $C$ 是有穷集，该序列从某一位之后全部为 $0$。\n\n将每个这样的序列对应到二进制小数 $0.\\chi_C(a_1)\\chi_C(a_2)\\cdots_{(2)} = \\sum_{i=1}^{\\infty} \\chi_C(a_i) 2^{-i}$。由于上述二进制小数均在有限位截断（从某位起全为 $0$），它们互不相等且每一个都是有理数（即 $S$ 与有理数集 $\\mathbb{Q}$ 的一个子集一一对应）。\n\n因为有理数集是可数集，其任意子集至多可数；又显然 $S$ 包含所有单元素集 $\\{a_i\\}$（$i = 1, 2, \\cdots$），是无穷集合，故 $S$ 是可数集。",
      "note": "注意二进制有限小数（末尾全 $0$）不存在像 $0.1000\\dots_2 = 0.0111\\dots_2$ 那样的双表示冲突，因为截断序列不会以无限个 $1$ 结尾，故该映射确为单射。"
    },
    {
      "id": "hw_ch04_02",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "hw_26fall",
      "source_detail": "26秋第4章作业第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "不可数集",
        "康托对角线法",
        "无穷序列"
      ],
      "question": "利用康托对角线法证明汉字的无穷序列之集是不可数集。",
      "answer": "【参考解答】\n采用反证法。记全体汉字构成的集合为 $H$，并记汉字的无穷序列之集为 $S$。显然汉字数量不少于 $2$ 个，不妨取两个不同的汉字，记为 $c_0, c_1 \\in H$（例如“甲”与“乙”）。\n\n假设 $S$ 是可数集（显然 $S$ 为无穷集），则 $S$ 中全部元素可排成无重复项的无穷序列：\n$$s_1, s_2, s_3, \\cdots$$\n其中对每个 $i \\in \\mathbb{Z}^+$，第 $i$ 个无穷序列记为\n$$s_i = (a_{i1}, a_{i2}, a_{i3}, \\cdots), \\quad a_{ij} \\in H.$$\n现按对角线法构造新的汉字无穷序列 $b = (b_1, b_2, b_3, \\cdots) \\in S$，对每个 $i \\in \\mathbb{Z}^+$ 规定：\n$$b_i = \\begin{cases} c_1, & \\text{若 } a_{ii} = c_0, \\\\ c_0, & \\text{若 } a_{ii} \\neq c_0. \\end{cases}$$\n显然 $b$ 是一个汉字的无穷序列，故 $b \\in S$。然而对任意 $i \\in \\mathbb{Z}^+$，均有 $b_i \\neq a_{ii}$，从而 $b$ 与 $s_i$ 至少在第 $i$ 位不同，即 $b \\neq s_i$。这意味着 $b$ 未被列入序列 $s_1, s_2, s_3, \\cdots$ 中，与 $S$ 中全部元素均已被列出矛盾。\n\n因此，汉字的无穷序列之集 $S$ 是不可数集。",
      "note": "康托对角线法标准模板题（只需汉字集至少含两个不同元素 $c_0 \\neq c_1$ 即可构造反例序列）。"
    },
    {
      "id": "hw_ch04_03",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "hw_26fall",
      "source_detail": "26秋第4章作业第3题",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "一一对应",
        "自然数无穷序列",
        "连续统",
        "二进制展开"
      ],
      "question": "构造一个自然数的无穷序列之集 $A$ 到 $(0, 1]$ 区间 $B$ 的一一对应 $\\varphi: A \\to B$，证明 $\\varphi$ 为一一对应。",
      "answer": "【参考解答】\n记自然数集 $\\mathbb{N} = \\{1, 2, 3, \\cdots\\}$（注：若按 $\\mathbb{N} = \\{0, 1, 2, \\cdots\\}$ 约定，将下述公式中的 $n_j$ 替换为 $n_j + 1$ 即可，证明完全相同）。\n\n对任意自然数无穷序列 $\\alpha = (n_1, n_2, n_3, \\cdots) \\in A$，令前缀和 $k_i = \\sum_{j=1}^i n_j$（$i = 1, 2, \\cdots$），则 $1 \\le k_1 < k_2 < k_3 < \\cdots$。构造映射 $\\varphi: A \\to (0, 1]$ 为：\n$$\\varphi(\\alpha) = \\sum_{i=1}^{\\infty} 2^{-k_i} = 0.\\underbrace{0\\cdots 0}_{n_1 - 1}1\\underbrace{0\\cdots 0}_{n_2 - 1}1\\underbrace{0\\cdots 0}_{n_3 - 1}1\\cdots_{(2)}.$$\n\n下面证明 $\\varphi$ 是从 $A$ 到 $B = (0, 1]$ 的一一对应：\n1. **良定义性**：由于 $k_1 < k_2 < \\cdots$ 是严格递增的正整数无穷列，有\n   $$0 < \\sum_{i=1}^{\\infty} 2^{-k_i} \\le \\sum_{k=1}^{\\infty} 2^{-k} = 1,$$\n   故 $\\varphi(\\alpha) \\in (0, 1] = B$。\n2. **单射性**：设 $\\alpha = (n_1, n_2, \\cdots) \\neq \\alpha' = (n'_1, n'_2, \\cdots)$，取两者首个不同的位置 $m$，不妨设 $n_m < n'_m$。记对应前缀和为 $k_i, k'_i$，则对 $1 \\le i < m$ 有 $k_i = k'_i$，且 $k_m < k'_m$，即 $k'_m - 1 \\ge k_m$。若 $\\varphi(\\alpha) = \\varphi(\\alpha')$，消去前 $m-1$ 项得\n   $$2^{-k_m} + \\sum_{i=m+1}^{\\infty} 2^{-k_i} = \\sum_{i=m}^{\\infty} 2^{-k'_i} \\le \\sum_{j=k'_m}^{\\infty} 2^{-j} = 2^{-(k'_m - 1)} \\le 2^{-k_m}.$$\n   因为 $\\sum_{i=m+1}^{\\infty} 2^{-k_i} > 0$，左边严格大于 $2^{-k_m}$，而右边至多为 $2^{-k_m}$，矛盾。故 $\\varphi(\\alpha) \\neq \\varphi(\\alpha')$，$\\varphi$ 是单射。\n3. **满射性**：任取 $x \\in (0, 1]$。任何 $x \\in (0, 1]$ 均可表示为含**无穷多个 $1$** 的二进制小数 $x = \\sum_{k=1}^{\\infty} b_k 2^{-k}$（$b_k \\in \\{0, 1\\}$）：若 $x$ 原为有限二进制小数 $0.b_1 \\cdots b_{r-1}1_{(2)}$，只需将末尾的 $1$ 替换为 $0111\\cdots_{(2)}$（如 $1 = 0.111\\cdots_{(2)}$）。令 $1 \\le k_1 < k_2 < k_3 < \\cdots$ 为该表示中所有数字 $1$ 所在的下标，并取 $n_1 = k_1$，$n_i = k_i - k_{i-1}$（$i \\ge 2$），则 $\\alpha = (n_1, n_2, \\cdots) \\in A$ 且 $\\varphi(\\alpha) = \\sum_{i=1}^{\\infty} 2^{-k_i} = x$。故 $\\varphi$ 是满射。\n\n综上，$\\varphi: A \\to B$ 是一一对应。",
      "note": "采用“无穷多个 $1$”的二进制表示（把有限二进制小数末尾 $10^\\infty$ 改写为 $01^\\infty$）可以一次性完美解决端点 $1$ 和二进有理数的表示唯一性问题。"
    },
    {
      "id": "hw_ch04_04",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "hw_26fall",
      "source_detail": "26秋第4章作业第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "基数幂",
        "连续统",
        "Cantor-Bernstein定理"
      ],
      "question": "设 $|\\mathbb{N}| = a,\\; |\\mathbb{R}| = c$，试证明：$c^a = c$，亦即证明：实数的无穷序列的全体构成的集合是连续统。",
      "answer": "【证明】\n设实数的无穷序列的全体记为 $\\mathbb{R}^{\\infty}$。令\n$$B = \\{(x_1, x_2, x_3, \\cdots) \\mid 0 < x_n < 1,\\; n = 1, 2, 3, \\cdots\\} = (0, 1)^{\\infty}.$$\n构造映射 $\\varphi: B \\to \\mathbb{R}^{\\infty}$，对 $\\forall x = (x_1, x_2, \\cdots) \\in B$，令\n$$\\varphi(x) = \\left(\\tan\\!\\left(x_1 - \\frac{1}{2}\\right)\\pi,\\; \\tan\\!\\left(x_2 - \\frac{1}{2}\\right)\\pi,\\; \\cdots,\\; \\tan\\!\\left(x_n - \\frac{1}{2}\\right)\\pi,\\; \\cdots\\right).$$\n因为 $t \\mapsto \\tan\\!\\left((t - \\frac{1}{2})\\pi\\right)$ 是 $(0, 1)$ 到 $\\mathbb{R}$ 的一一对应，所以 $\\varphi$ 是一一对应，即 $B \\sim \\mathbb{R}^{\\infty}$。\n\n下面利用 Cantor–Bernstein 定理证明 $B \\sim (0, 1)$：\n1. 令 $f: (0, 1) \\to B$，对 $\\forall x \\in (0, 1)$，定义 $f(x) = (x, x, x, \\cdots)$。显然 $f$ 是单射。\n2. 令 $g: B \\to (0, 1)$。对 $\\forall y = (y_1, y_2, \\cdots, y_n, \\cdots) \\in B$，将每个 $y_n \\in (0, 1)$ 写成唯一的无限十进制小数（约定不使用以无限个 $0$ 结尾的有限小数，若为有限小数则将最后一位非零数字减 $1$ 后接无限个 $9$）：\n   $$\\begin{aligned}\n   y_1 &= 0.y_{11}y_{12}\\cdots y_{1n}\\cdots, \\\\\n   y_2 &= 0.y_{21}y_{22}\\cdots y_{2n}\\cdots, \\\\\n   &\\;\\vdots \\\\\n   y_n &= 0.y_{n1}y_{n2}\\cdots y_{nn}\\cdots, \\\\\n   &\\;\\vdots\n   \\end{aligned}$$\n   按对角线交错排成新的小数：\n   $$g(y) = 0.y_{11}y_{21}y_{12}\\cdots y_{n1}y_{(n-1)2}\\cdots y_{1n}\\cdots.$$\n   因各 $y_n$ 均含无穷多个非零数字且不以无限个 $9$（仅全同但仍能区分，实际不以 $0^\\infty$ 结尾确保不同 $y_n$ 序列有不同数字串，且交错后不可能是 $0.000\\cdots$ 或 $0.999\\cdots$ 导致越出 $(0, 1)$ 或冲突——实际上每个 $y_n$ 只要统一取无限小数，且 $y_1, y_2$ 等不全部取 $9$ 即可；严格来说若 $y_n$ 含无穷多非 $0$ 数字，交错展开也含无穷多非 $0$ 数字，不可能以 $0^\\infty$ 结尾，从而十进制数字串唯一确定实数），故 $g(y) \\in (0, 1)$ 且 $g$ 为单射。\n\n由 Cantor–Bernstein 定理得 $B \\sim (0, 1)$，从而 $\\mathbb{R}^{\\infty} \\sim (0, 1)$。又 $(0, 1) \\sim \\mathbb{R}$，故 $|\\mathbb{R}^{\\infty}| = c^a = c$，即实数的无穷序列的全体构成的集合是连续统。",
      "note": "核心步骤是先用 $\\tan((x - 1/2)\\pi)$ 将 $\\mathbb{R}^{\\infty}$ 化为 $(0,1)^{\\infty}$，再用十进制斜线交错嵌入 $(0,1)$ 并套用 Cantor–Bernstein 定理。"
    },
    {
      "id": "hw_ch04_05",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "hw_26fall",
      "source_detail": "26秋第4章作业第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "Cantor-Bernstein定理",
        "函数空间基数",
        "连续统"
      ],
      "question": "设 $|\\mathbb{R}| = c$，利用 Cantor-Bernstein 定理证明 $c^c = 2^c$。",
      "answer": "【证明】\n将闭区间 $[0, 1]$ 上的全体实函数之集记为 $F = \\{f \\mid f: [0, 1] \\to \\mathbb{R}\\}$。由于 $|[0, 1]| = |\\mathbb{R}| = c$，有 $|F| = c^c$。又记 $[0, 1]$ 上的特征函数集为 $Ch([0, 1]) = \\{\\chi \\mid \\chi: [0, 1] \\to \\{0, 1\\}\\}$。\n\n1. 构造单射 $\\varphi: 2^{[0, 1]} \\to F$：\n   先令 $\\varphi: 2^{[0, 1]} \\to Ch([0, 1]) \\subset F$，对 $\\forall A \\in 2^{[0, 1]}$，定义 $\\varphi(A) = \\chi_A: [0, 1] \\to \\{0, 1\\}$，其中\n   $$\\chi_A(x) = \\begin{cases} 0, & x \\notin A, \\\\ 1, & x \\in A, \\end{cases} \\quad \\forall x \\in [0, 1].$$\n   若 $A_1 \\neq A_2$，则特征函数 $\\chi_{A_1} \\neq \\chi_{A_2}$，易见 $\\varphi$ 是单射，从而扩展到 $F$ 的映射 $\\varphi: 2^{[0, 1]} \\to F$ 也是单射。\n\n2. 构造单射 $\\psi: F \\to 2^{[0, 1]}$：\n   先令 $\\psi: F \\to 2^{\\mathbb{R} \\times \\mathbb{R}}$，对 $\\forall f \\in F$，定义\n   $$\\psi(f) = A_f = \\{(t, f(t)) \\mid t \\in [0, 1]\\} \\in 2^{\\mathbb{R} \\times \\mathbb{R}},$$\n   即 $A_f$ 为函数 $f$ 在直角坐标系中的图像。若 $f_1 \\neq f_2$，则至少存在 $t_0 \\in [0, 1]$ 使 $f_1(t_0) \\neq f_2(t_0)$，故 $A_{f_1} \\neq A_{f_2}$，所以 $\\psi$ 是单射。\n   又因为 $\\mathbb{R} \\times \\mathbb{R} \\sim \\mathbb{R} \\sim [0, 1]$，故 $2^{\\mathbb{R} \\times \\mathbb{R}} \\sim 2^{[0, 1]}$，通过该一一对应复合后，可将 $\\psi$ 收缩（等价）为从 $F$ 到 $2^{[0, 1]}$ 的单射。\n\n根据 Cantor–Bernstein 定理，存在 $F$ 与 $2^{[0, 1]}$ 之间的一一对应，因此\n$$c^c = |F| = |2^{[0, 1]}| = 2^c.$$",
      "note": "也可直接用基数算术不等式 $2^c \\le c^c \\le (2^a)^c = 2^{ac} = 2^c$ 辅助记忆，但按题意必须显式构造 $2^{[0,1]} \\hookrightarrow F$ 与 $F \\hookrightarrow 2^{\\mathbb{R}\\times\\mathbb{R}} \\sim 2^{[0,1]}$ 两个单射。"
    },
    {
      "id": "tbex_ch04_01",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.1.2节例4.1",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "可数集",
        "一一对应",
        "无穷集合"
      ],
      "question": "证明：全体偶自然数的集合、全体奇自然数的集合以及自然数的平方的集合都是可数集。",
      "answer": "【参考解答】设自然数集合为 $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$。分别构造从 $\\mathbb{N}$ 到各集合的双射（一一对应）：\n1. 对全体偶自然数集合 $E = \\{2, 4, 6, \\dots\\}$，构造 $\\varphi_1: \\mathbb{N} \\to E$，$\\varphi_1(n) = 2n$，易知 $\\varphi_1$ 是一一对应，故 $E$ 是可数集；\n2. 对全体奇自然数集合 $O = \\{1, 3, 5, \\dots\\}$，构造 $\\varphi_2: \\mathbb{N} \\to O$，$\\varphi_2(n) = 2n - 1$，易知 $\\varphi_2$ 是一一对应，故 $O$ 是可数集；\n3. 对自然数平方集合 $S = \\{1^2, 2^2, 3^2, \\dots\\}$，构造 $\\varphi_3: \\mathbb{N} \\to S$，$\\varphi_3(n) = n^2$，易知 $\\varphi_3$ 是一一对应，故 $S$ 是可数集。",
      "note": "注意本书约定自然数集 $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$。"
    },
    {
      "id": "tbex_ch04_02",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.1.2节例4.2",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "可数集",
        "一一对应",
        "整数集"
      ],
      "question": "证明：全体整数的集合 $\\mathbb{Z}$ 是可数集。",
      "answer": "【证明】构造自然数集 $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$ 与 $\\mathbb{Z}$ 之间的一一对应如下：\n$$1 \\leftrightarrow 0,\\quad 2 \\leftrightarrow 1,\\quad 3 \\leftrightarrow -1,\\quad 4 \\leftrightarrow 2,\\quad 5 \\leftrightarrow -2,\\quad 6 \\leftrightarrow 3,\\quad 7 \\leftrightarrow -3,\\quad \\dots$$\n用映射表达式可写为 $\\varphi: \\mathbb{N} \\to \\mathbb{Z}$，\n$$\\varphi(n) = \\begin{cases} \\dfrac{n}{2}, & n \\text{ 为偶数}, \\\\[6pt] -\\dfrac{n-1}{2}, & n \\text{ 为奇数}. \\end{cases}$$\n易验证 $\\varphi$ 是双射，因此 $\\mathbb{Z}$ 是可数集。",
      "note": ""
    },
    {
      "id": "tbex_ch04_03",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.1.3节例4.3",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "可数集",
        "无穷序列",
        "整数集"
      ],
      "question": "利用可数集的序列判定定理（定理 4.1），证明全体整数的集合 $\\mathbb{Z}$ 是可数集。",
      "answer": "【证明】全体整数的集合 $\\mathbb{Z}$ 可以排列成没有重复项的无穷序列：\n$$0, 1, -1, 2, -2, 3, -3, \\dots$$\n由定理 4.1（集合 $A$ 是可数集当且仅当 $A$ 的全部元素可以排成一个没有重复项的无穷序列）可知，$\\mathbb{Z}$ 是可数集。",
      "note": ""
    },
    {
      "id": "tbex_ch04_04",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.1.3节例4.4",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "可数集",
        "无穷序列",
        "伽利略悖论"
      ],
      "question": "利用可数集的序列判定定理（定理 4.1），证明自然数的平方的集合是可数集。",
      "answer": "【证明】自然数的平方的集合可以排列成没有重复项的无穷序列：\n$$1, 4, 9, 16, 25, 36, \\dots$$\n由定理 4.1 可知，自然数的平方的集合是可数集。",
      "note": "该集合是 $\\mathbb{N}$ 的真子集却与 $\\mathbb{N}$ 对等（即“伽利略悖论”），体现了“整体大于部分”仅适用于有穷集，无穷集可以与其真子集对等。"
    },
    {
      "id": "tbex_ch04_05",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.1.3节例4.5",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "可数集",
        "可数个可数集的并",
        "平面整点"
      ],
      "question": "证明：平面上所有的整点（坐标均为整数的点）的集合是可数集。",
      "answer": "【证明】对于 $\\forall m \\in \\mathbb{Z}$，令 $A_m = \\{(m, n) \\mid n \\in \\mathbb{Z}\\}$。显然每个 $A_m$ 均与 $\\mathbb{Z}$ 对等，故为可数集，且各 $A_m$ 两两不相交。根据定理 4.7（可数个可数集的并仍是可数集）可知，$\\bigcup_{i=1}^{\\infty} A_i$ 和 $\\bigcup_{i=-\\infty}^{-1} A_i$ 都是可数集，而 $A_0$ 也是可数集。再根据定理 4.5（有穷个可数集的并仍是可数集），平面上所有整点的集合\n$$\\bigcup_{m=-\\infty}^{\\infty} A_m = \\left(\\bigcup_{i=-\\infty}^{-1} A_i\\right) \\cup A_0 \\cup \\left(\\bigcup_{i=1}^{\\infty} A_i\\right)$$\n也是可数集。",
      "note": ""
    },
    {
      "id": "tbex_ch04_06",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.1.3节例4.6",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "可数集",
        "有理数集",
        "笛卡尔乘积"
      ],
      "question": "证明：全体有理数的集合 $\\mathbb{Q}$ 是可数集。",
      "answer": "【证明】由于 $\\mathbb{Z}$ 和 $\\mathbb{Z} \\setminus \\{0\\}$ 都是可数集，由定理 4.8 可知 $\\mathbb{Z} \\times (\\mathbb{Z} \\setminus \\{0\\})$ 是可数集。每个有理数 $q \\in \\mathbb{Q}$ 均可唯一地写成既约分数 $q = \\dfrac{m}{n}$（其中 $m \\in \\mathbb{Z}, n \\in \\mathbb{N}, \\gcd(|m|, n) = 1$，规定 $0 = \\dfrac{0}{1}$），从而 $\\mathbb{Q}$ 与 $\\mathbb{Z} \\times (\\mathbb{Z} \\setminus \\{0\\})$ 的一个无穷子集对等（进而由推论或康托-伯恩斯坦定理亦知 $\\mathbb{Q} \\sim \\mathbb{Z} \\times (\\mathbb{Z} \\setminus \\{0\\})$），所以 $\\mathbb{Q}$ 是可数集。",
      "note": "原书简写为“由于 $\\mathbb{Z} \\times (\\mathbb{Z} \\setminus \\{0\\})$ 是可数集，而 $\\mathbb{Q}$ 与它对等，所以 $\\mathbb{Q}$ 是可数集”，解答中补全了既约分数唯一表示以避免重复计数。"
    },
    {
      "id": "tbex_ch04_07",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.1.3节例4.7",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "可数集",
        "代数数",
        "可数个有穷集的并"
      ],
      "question": "整系数代数多项式的根称为代数数。证明：所有代数数的集合是可数集。",
      "answer": "【参考解答】对于固定的自然数 $n \\ge 1$，非零 $n$ 次整系数多项式 $a_n x^n + a_{n-1} x^{n-1} + \\cdots + a_1 x + a_0$（其中 $a_i \\in \\mathbb{Z}, a_n \\neq 0$）的全体可以与 $(\\mathbb{Z} \\setminus \\{0\\}) \\times \\mathbb{Z}^n$ 建立一一对应。由定理 4.8（可数个可数集的笛卡尔乘积仍是可数集），对每个 $n \\ge 1$，$n$ 次整系数多项式的集合是可数集；再由定理 4.7（可数个可数集的并是可数集），所有非零整系数代数多项式的集合 $P$ 是可数集（推论 4.2）。\n由于每个非零 $n$ 次多项式至多有 $n$ 个根（即每个 $p \\in P$ 的根集 $R_p$ 是有穷集），所有代数数的集合为 $\\bigcup_{p \\in P} R_p$。根据定理 4.6（可数个有穷集的并至多可数），所有代数数的集合至多可数；又因为全体整数显然都是代数数（$x - k = 0$ 的根），该集合为无穷集，因此所有代数数的集合是可数集。",
      "note": "利用此结论与实数集不可数（连续统），可立即推知超越数不仅存在且全体超越数构成连续统（推论 4.5）。"
    },
    {
      "id": "tbex_ch04_08",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.2.1节例4.8",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "对角线法",
        "不可数集",
        "无穷序列"
      ],
      "question": "用康托的对角线法证明：汉字的无穷序列的全体构成的集合是不可数的。",
      "answer": "【证明】采用反证法。假设汉字的无穷序列的全体构成的集合是可数的，则可以将其元素排列成没有重复项的无穷序列 $a_1, a_2, \\dots, a_n, \\dots$，不妨设\n$$\\begin{aligned}\na_1 &= a_{11} a_{12} a_{13} \\cdots a_{1n} \\cdots \\\\\na_2 &= a_{21} a_{22} a_{23} \\cdots a_{2n} \\cdots \\\\\n&\\vdots \\\\\na_n &= a_{n1} a_{n2} a_{n3} \\cdots a_{nn} \\cdots \\\\\n&\\vdots\n\\end{aligned}$$\n令 $b = b_1 b_2 b_3 \\cdots b_n \\cdots$，对 $\\forall i \\in \\mathbb{N}$，定义\n$$b_i = \\begin{cases} \\text{“大”}, & a_{ii} = \\text{“小”}, \\\\ \\text{“小”}, & a_{ii} \\neq \\text{“小”}. \\end{cases}$$\n显然，$b$ 是汉字的无穷序列，但对任意 $i \\in \\mathbb{N}$ 均有 $b_i \\neq a_{ii}$，故 $b$ 没有被列在 $a_1, a_2, \\dots, a_n, \\dots$ 之中，矛盾。因此，汉字的无穷序列的全体构成的集合是不可数的。",
      "note": ""
    },
    {
      "id": "tbex_ch04_09",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.2.2节例4.9",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "连续统",
        "一一对应",
        "实数区间"
      ],
      "question": "设 $a$ 和 $b$ 为实数且 $a < b$，证明：$[a, b] \\sim [0, 1]$。",
      "answer": "【证明】构造映射 $\\varphi: [0, 1] \\to [a, b]$，定义为\n$$\\forall x \\in [0, 1],\\quad \\varphi(x) = a + (b - a)x.$$\n因为 $b - a > 0$，$\\varphi$ 严格单调递增，故为单射；且对任意 $y \\in [a, b]$，取 $x = \\dfrac{y - a}{b - a} \\in [0, 1]$ 有 $\\varphi(x) = y$，故为满射。因此 $\\varphi$ 是一一对应，即 $[a, b] \\sim [0, 1]$。",
      "note": ""
    },
    {
      "id": "tbex_ch04_10",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.2.2节例4.10",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "连续统",
        "实数区间",
        "无穷集合性质"
      ],
      "question": "设 $a, b \\in \\mathbb{R}$ 且 $a < b$，证明：$[a, b] \\sim [a, b) \\sim (a, b) \\sim (a, b] \\sim (0, 1) \\sim [0, 1) \\sim (0, 1] \\sim [0, 1]$。",
      "answer": "【证明】由例 4.9 知 $[a, b] \\sim [0, 1]$。因为上述各区间都是无穷集合，且 $[a, b), (a, b], (a, b)$ 分别由 $[a, b]$ 去掉 $1$ 个或 $2$ 个端点（有穷集，当然至多可数）得到，同理 $(0, 1), [0, 1), (0, 1]$ 由 $[0, 1]$ 去掉有穷个端点得到。由 4.1 节的定理 4.9（若 $M$ 是无穷集，$A$ 至多可数，则 $M \\sim M \\cup A$）与定理 4.10（若 $M$ 是无穷集，$A$ 至多可数且 $M \\setminus A$ 仍为无穷集，则 $M \\sim M \\setminus A$）可得：\n$$[a, b] \\sim [a, b) \\sim (a, b) \\sim (a, b] \\sim (0, 1) \\sim [0, 1) \\sim (0, 1] \\sim [0, 1].$$",
      "note": "也可不借助定理 4.10 而直接利用无限序列移位构造双射，例如证明 $[0, 1] \\sim (0, 1)$ 时令序列 $0, 1, \\frac{1}{2}, \\frac{1}{3}, \\dots$ 映射到 $\\frac{1}{2}, \\frac{1}{3}, \\frac{1}{4}, \\frac{1}{5}, \\dots$，其余点恒等映射。"
    },
    {
      "id": "tbex_ch04_11",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.2.2节例4.11",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "连续统",
        "实数集",
        "一一对应"
      ],
      "question": "证明：全体实数的集合 $\\mathbb{R}$ 是连续统。",
      "answer": "【证明】在开区间 $(0, 1)$ 上定义函数 $f(x) = \\cot(\\pi x)$。由于当 $x$ 从 $0$ 连续严格递增到 $1$ 时，$\\pi x$ 从 $0$ 递增到 $\\pi$，$\\cot(\\pi x)$ 从 $+\\infty$ 严格单调递减到 $-\\infty$，因此 $f: (0, 1) \\to \\mathbb{R}$ 是一个一一对应，即 $(0, 1) \\sim \\mathbb{R}$。又由例 4.10 知 $(0, 1) \\sim [0, 1]$，故 $\\mathbb{R} \\sim [0, 1]$，即全体实数的集合 $\\mathbb{R}$ 是连续统。",
      "note": "亦可用 $f(x) = \\tan\\left(\\pi\\left(x - \\frac{1}{2}\\right)\\right)$ 建立 $(0, 1)$ 到 $\\mathbb{R}$ 的双射。"
    },
    {
      "id": "tbex_ch04_12",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.2.4节例4.12",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "连续统",
        "一一对应",
        "平面点集"
      ],
      "question": "建立开正方形 $-\\dfrac{\\pi}{2} < x < \\dfrac{\\pi}{2},\\ -\\dfrac{\\pi}{2} < y < \\dfrac{\\pi}{2}$ 的点与平面 $\\mathbb{R}^2$ 的点之间的一一对应。",
      "answer": "【解】构造映射 $\\varphi: \\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right) \\times \\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right) \\to \\mathbb{R} \\times \\mathbb{R}$，定义为\n$$X = \\tan x,\\quad Y = \\tan y.$$\n因为 $\\tan t$ 在 $\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$ 上严格单调递增且值域为 $\\mathbb{R}$，所以 $\\varphi$ 将开正方形中的点 $(x, y)$ 一一对应地映射到平面上的点 $(X, Y)$。",
      "note": ""
    },
    {
      "id": "tbex_ch04_13",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.2.4节例4.13",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "连续统",
        "一一对应",
        "小数展开"
      ],
      "question": "建立一一对应 $\\varphi: (0, 1] \\times (0, 1] \\to (0, 1]$。",
      "answer": "【解】对 $\\forall (x, y) \\in (0, 1] \\times (0, 1]$，将 $x$ 和 $y$ 均写成无穷十进制小数形式 $x = 0.x_1 x_2 \\cdots$，$y = 0.y_1 y_2 \\cdots$。如果 $x$ 或 $y$ 为有穷位小数（含 $1$），则规定只能在其后写 $999\\cdots$（例如 $0.5 = 0.4999\\cdots$，$1 = 0.9999\\cdots$，而不准写为 $0.5000\\cdots$）。在此约定下，将 $(x, y)$ 映射为\n$$\\varphi(x, y) = 0.x_1 y_1 x_2 y_2 \\cdots.$$\n（严谨构造说明：若直接逐位交错，遇到如 $x = 0.109090\\dots$ 与 $y = 0.190909\\dots$ 可能会出现交替全 $0$ 尾巴或跨位恢复歧义；标准严谨做法是将小数按“连续若干个 $0$（可以没有）加一个非零数字”切分为块 $B_1, B_2, \\dots$，再把 $x$ 和 $y$ 的块序列交错拼接为 $0.B_{x,1} B_{y,1} B_{x,2} B_{y,2} \\cdots$，即可保证既不产生全 $0$ 尾也不产生歧义，为严格双射。）",
      "note": "原书直接给出逐位交错公式并规定有穷小数用全 $9$ 尾；答题时建议写出原书思路并附注分块法以保严谨。"
    },
    {
      "id": "tbex_ch04_14",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.2.4节例4.14",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "集合对等",
        "集合运算",
        "双射"
      ],
      "question": "证明：若 $A \\setminus B \\sim B \\setminus A$，则 $A \\sim B$。",
      "answer": "【证明】将集合 $A$ 和 $B$ 分别分解为两个不相交集合的并：\n$$A = (A \\setminus B) \\cup (A \\cap B),\\quad B = (B \\setminus A) \\cup (A \\cap B).$$\n显然 $(A \\setminus B) \\cap (A \\cap B) = \\varnothing$ 且 $(B \\setminus A) \\cap (A \\cap B) = \\varnothing$。由已知 $A \\setminus B \\sim B \\setminus A$，又恒有 $A \\cap B \\sim A \\cap B$，将两个双射分别限制在各自的不相交子集上并合并，即得 $A \\sim B$。",
      "note": ""
    },
    {
      "id": "tbex_ch04_15",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.2.4节例4.15",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "集合对等",
        "康托-伯恩斯坦定理",
        "集合运算"
      ],
      "question": "证明：若 $A \\subseteq B$ 且 $A \\sim A \\cup C$，则 $B \\sim B \\cup C$。",
      "answer": "【证明】容易验证\n$$B = A \\cup (B \\setminus A),\\quad B \\cup C = \\bigl(A \\cup (C \\setminus B)\\bigr) \\cup (B \\setminus A).$$\n因为 $A \\cap (B \\setminus A) = \\varnothing$ 且 $\\bigl(A \\cup (C \\setminus B)\\bigr) \\cap (B \\setminus A) = \\varnothing$，又由\n$$A \\subseteq A \\cup (C \\setminus B) \\subseteq A \\cup C$$\n及 $A \\sim A \\cup C$，根据推论 4.7（康托-伯恩斯坦定理的推论：若 $A_1 \\subseteq A_2 \\subseteq A$ 且 $A_1 \\sim A$，则 $A_2 \\sim A$）可得 $A \\sim A \\cup (C \\setminus B)$。再加上 $B \\setminus A \\sim B \\setminus A$ 且各自不相交，所以 $B \\sim B \\cup C$。",
      "note": "本题是推论 4.7（夹逼对等）的典型应用，在证明时先将 $B$ 与 $B \\cup C$ 拆分为互不相交的两部分再应用对等传递。"
    },
    {
      "id": "tbex_ch04_16",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.2.4节例4.16",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "集合对等",
        "无穷集合反例",
        "差集"
      ],
      "question": "如下的论断：“若 $A \\sim C,\\ B \\sim D$，并且 $B \\subseteq A,\\ D \\subseteq C$，则 $A \\setminus B \\sim C \\setminus D$”正确与否？请说明理由。",
      "answer": "【答】不正确。\n反例：取 $A = \\{1, 2, 3, \\dots\\}$，$B = \\{2, 3, 4, \\dots\\}$，$C = A = \\{1, 2, 3, \\dots\\}$，$D = \\{3, 4, 5, \\dots\\}$。\n此时显然有 $A \\sim C$，$B \\sim D$（$n \\mapsto n + 1$），且 $B \\subseteq A$，$D \\subseteq C$。然而 $A \\setminus B = \\{1\\}$（由 $1$ 个元素组成），$C \\setminus D = \\{1, 2\\}$（由 $2$ 个元素组成），故 $A \\setminus B \\nsim C \\setminus D$。",
      "note": "无穷基数没有减法运算，不能从等势与包含直接相减得出差集等势。"
    },
    {
      "id": "tbex_ch04_17",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.2.4节例4.17",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "集合对等",
        "无穷集合反例",
        "差集"
      ],
      "question": "判断下面两个论断是否正确：\n(1) 若 $A \\sim B,\\ C \\supseteq A,\\ C \\supseteq B$，则 $C \\setminus A \\sim C \\setminus B$；\n(2) 若 $A \\sim B,\\ C \\subseteq A,\\ C \\subseteq B$，则 $A \\setminus C \\sim B \\setminus C$。",
      "answer": "【答】均不正确。\n【参考反例】\n(1) 取 $C = \\mathbb{N} = \\{1, 2, 3, \\dots\\}$，$A = \\mathbb{N}$，$B = \\{2, 3, 4, \\dots\\}$。满足 $A \\sim B$ 且 $C \\supseteq A, C \\supseteq B$，但 $C \\setminus A = \\varnothing$，而 $C \\setminus B = \\{1\\}$，故 $C \\setminus A \\nsim C \\setminus B$。\n(2) 取 $A = \\mathbb{N} = \\{1, 2, 3, \\dots\\}$，$B = \\{2, 3, 4, \\dots\\}$，$C = \\{2, 3, 4, \\dots\\}$。满足 $A \\sim B$ 且 $C \\subseteq A, C \\subseteq B$，但 $A \\setminus C = \\{1\\}$，而 $B \\setminus C = \\varnothing$，故 $A \\setminus C \\nsim B \\setminus C$。",
      "note": "原书仅给出“均不正确”，此处补充了构造简单直观的反例。"
    },
    {
      "id": "tbex_ch04_18",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.2.4节例4.18",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "不可数集",
        "平面点集",
        "反例"
      ],
      "question": "设 $E$ 为平面上一个不可数集，则可以找到圆心在原点的一个圆（圆周），它是含有 $E$ 中之点的不可数集。此论断正确吗？",
      "answer": "【答】不正确。\n【参考解释】例如取 $E = \\{(x, 0) \\mid x \\in \\mathbb{R}\\}$（即平面上的 $x$ 轴），$E$ 显然是平面上的不可数集。但以原点为圆心的任意圆周 $x^2 + y^2 = r^2$（$r \\ge 0$）与 $E$ 的交点最多只有 $2$ 个，即 $(r, 0)$ 与 $(-r, 0)$，因此任何圆心在原点的圆周都不可能含有 $E$ 的不可数个点。",
      "note": "注意此处“圆”指圆周而非圆盘；若改为圆盘，由于 $\\mathbb{R}^2 = \\bigcup_{n=1}^{\\infty} \\{(x, y) \\mid x^2 + y^2 \\le n^2\\}$ 是可数个圆盘的并，不可数集 $E$ 必在某圆盘内有不可数个点。"
    },
    {
      "id": "tbex_ch04_19",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.2.4节例4.19",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "连续统",
        "可数子集",
        "基数运算"
      ],
      "question": "若集 $E$ 是一个连续统，则 $E$ 的一切有穷子集及可数子集组成的集是否是连续统？",
      "answer": "【答】是连续统。\n【参考证明】设 $S$ 为 $E$ 的一切有穷子集及可数子集构成的集合。一方面，映射 $x \\mapsto \\{x\\}$ 是 $E$ 到 $S$ 的单射，故 $c = |E| \\le |S|$。另一方面，每个非空有穷子集或可数子集都可以表示为 $E$ 中元素的一个无穷序列（有穷子集 $\\{x_1, \\dots, x_k\\}$ 可重复最后一个元素补齐为序列 $(x_1, \\dots, x_k, x_k, \\dots)$），再额外考虑空集 $\\varnothing$，从而 $|S| \\le 1 + |E^{\\mathbb{N}}| = |E|^{\\aleph_0} = c^{\\aleph_0} = (2^{\\aleph_0})^{\\aleph_0} = 2^{\\aleph_0 \\cdot \\aleph_0} = 2^{\\aleph_0} = c$。由康托-伯恩斯坦定理得 $|S| = c$，即 $S$ 是连续统。",
      "note": ""
    },
    {
      "id": "tbex_ch04_20",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.7.1节例4.26",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "可数集",
        "有理数稠密性",
        "开区间"
      ],
      "question": "证明：直线上互不相交的开区间的全体至多是可数集。",
      "answer": "【证明】直线上互不相交的开区间个数有可能是有穷的，例如 $(-\\infty, 0)$ 和 $(0, +\\infty)$。如果直线上互不相交的开区间个数是无穷的，假设 $(a, b)$ 是其中的任意一个，令\n$$A = \\left\\{x \\;\\middle|\\; x = \\frac{n}{10^m},\\ \\frac{1}{10^m} < |b - a|,\\ n \\in \\mathbb{Z},\\ m \\in \\mathbb{N}\\right\\},$$\n则 $A \\subseteq \\mathbb{Q}$，且 $A \\cap (a, b) \\neq \\varnothing$，因此 $(a, b)$ 中必包含着有理数。从而我们可以从每个开区间中选取一个有理数作为该开区间的代表；由于各开区间互不相交，不同开区间选出的代表有理数互不相同，这些代表构成的集合是无穷集合且是 $\\mathbb{Q}$ 的子集，由定理 4.3（可数集的任一无穷子集也是可数集）可知，它是可数的。",
      "note": "该结论常作为实变函数与离散数学中证明单调函数不连续点至多可数的关键引理（见例 4.27）。"
    },
    {
      "id": "tbex_ch04_21",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.7.1节例4.27",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "可数集",
        "单调函数",
        "不连续点"
      ],
      "question": "证明：单调函数的不连续点的全体至多可数。",
      "answer": "【证明】不妨设 $f$ 是一个单调递增函数（若 $f$ 单调递减，可对 $-f$ 讨论），$f$ 的不连续点的集合记为 $T$，只须证明当 $T$ 为无穷集时，$T$ 是可数的即可。对 $\\forall x_0 \\in T$，由于 $f$ 单调递增，其左极限与右极限均存在且满足 $\\lim_{x \\to x_0^-} f(x) < \\lim_{x \\to x_0^+} f(x)$，因此 $x_0$ 对应一个非空开区间\n$$I_{x_0} = \\left(\\lim_{x \\to x_0^-} f(x),\\ \\lim_{x \\to x_0^+} f(x)\\right).$$\n由于 $f$ 是递增函数，若 $x_1 < x_2$ 均为不连续点，则 $\\lim_{x \\to x_1^+} f(x) \\le f\\left(\\frac{x_1+x_2}{2}\\right) \\le \\lim_{x \\to x_2^-} f(x)$，故这些开区间 $I_{x_0}$ 两两互不相交。根据例 4.26 可知，这些开区间的全体至多可数，从而 $T$ 是可数的。",
      "note": ""
    },
    {
      "id": "tbex_ch04_22",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.7.1节例4.28",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "可数集",
        "有穷子集",
        "可数个有穷集的并"
      ],
      "question": "设 $A$ 为可数集，证明 $A$ 的所有有穷子集共有可数个。",
      "answer": "【证明方法一】不妨设 $A = \\{a_1, a_2, a_3, \\dots\\}$，$A$ 的所有有穷子集的集合为 $S = \\{C \\mid C \\subseteq A,\\ |C| < \\infty\\}$，显然 $S$ 是无穷的。对 $\\forall C \\in S$，因为 $|C| < \\infty$，$C$ 中元素若非空则总有一个最大下标，令 $C$ 的特征函数为 $\\chi_C: A \\to \\{0, 1\\}$，则 $\\chi_C$ 对应一个 $0, 1$ 无穷序列 $(b_1, b_2, \\dots)$（$b_k = \\chi_C(a_k)$），且某一位之后全为 $0$。将该序列映射为十进制小数 $0.b_1 b_2 \\cdots b_n 000\\cdots$（当 $C = \\varnothing$ 时对应 $0$），它必然是一个有理数。由于不同的有穷子集对应不同的特征序列（即不同的有理数），$S$ 与 $\\mathbb{Q}$ 的一个无穷子集对等，因此 $S$ 是可数的。\n\n【证明方法二】令 $A_1 = \\{a_1\\}$，则 $2^{A_1}$ 是有穷集；$A_2 = \\{a_1, a_2\\}$，则 $2^{A_2}$ 是有穷集；一般地，令 $A_n = \\{a_1, a_2, \\dots, a_n\\}$，则 $2^{A_n}$ 是有穷集（共有 $2^n$ 个元素）。由定理 4.6 可知 $\\bigcup_{n=1}^{\\infty} 2^{A_n}$ 至多可数（且显然无穷，故为可数集）。令 $S = \\{C \\mid C \\subseteq A,\\ |C| < \\infty\\}$，对 $\\forall C \\in S$，若 $C = \\varnothing$ 则 $C \\in 2^{A_1}$；若 $C = \\{a_{i_1}, a_{i_2}, \\dots, a_{i_k}\\}$ 且 $i_1 < i_2 < \\dots < i_k$，则 $C \\subseteq A_{i_k}$，即 $C \\in 2^{A_{i_k}} \\subseteq \\bigcup_{n=1}^{\\infty} 2^{A_n}$。因此 $S \\subseteq \\bigcup_{n=1}^{\\infty} 2^{A_n}$，又 $S$ 是无穷集，故 $S$ 是可数集。",
      "note": "方法一在原书中将小数记为 $0.a_{i_1}a_{i_2}\\dots a_{i_n}000\\dots$，此处规范为特征序列数码 $b_k = \\chi_C(a_k)$ 以避免把集内元素与数码混淆。"
    },
    {
      "id": "tbex_ch04_23",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.7.1节例4.29",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "可数集",
        "形式语言",
        "可数个有穷集的并"
      ],
      "question": "设 $\\Sigma$ 是一个有穷字母表，$\\Sigma$ 上所有字（包括空字 $\\varepsilon$）的集合记为 $\\Sigma^*$。证明：$\\Sigma^*$ 是可数集。",
      "answer": "【证明】不妨设 $\\Sigma = \\{a_1, a_2, \\dots, a_n\\}$（$n \\ge 1$），令\n$$A_0 = \\{\\varepsilon\\},$$\n$$A_1 = \\{a_1, a_2, \\dots, a_n\\},$$\n$$A_2 = \\{a_1 a_1, a_1 a_2, \\dots, a_1 a_n, a_2 a_1, a_2 a_2, \\dots, a_2 a_n, \\dots, a_n a_1, a_n a_2, \\dots, a_n a_n\\},$$\n一般地，对 $\\forall k \\in \\mathbb{N}$，$A_k$ 是所有长度为 $k$ 的字构成的集合，显然 $|A_k| = n^k < \\infty$，即每个 $A_k$ 都是有穷集。则根据定理 4.6（可数个有穷集的并至多可数）知，$\\Sigma^* = \\bigcup_{k=0}^{\\infty} A_k$ 至多可数；又因为对任意 $k$ 均有 $a_1^k \\in \\Sigma^*$，$\\Sigma^*$ 是无穷集，因此 $\\Sigma^*$ 是可数集。",
      "note": "由此也可推知：由于定义在 $\\Sigma$ 上的形式语言全体 $2^{\\Sigma^*}$ 是连续统，而文法是有穷描述（只能有可数个），因此存在大量无法用形式文法描述的语言。"
    },
    {
      "id": "tbex_ch04_24",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.7.2节例4.30",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "对角线法",
        "幂集",
        "不可数集"
      ],
      "question": "假设 $A$ 是一个可数集，证明：$2^A$ 是不可数的。",
      "answer": "【证明】设 $A = \\{a_1, a_2, \\dots\\}$，显然 $2^A \\sim \\mathrm{Ch}(A)$（$A$ 上所有特征函数构成的集合）。对 $\\forall B \\in 2^A$，定义特征函数 $\\chi_B: A \\to \\{0, 1\\}$：\n$$\\forall x \\in A,\\quad \\chi_B(x) = \\begin{cases} 0, & x \\notin B, \\\\ 1, & x \\in B. \\end{cases}$$\n则 $\\chi_B$ 可表示为 $0, 1$ 的无穷序列 $(\\chi_B(a_1), \\chi_B(a_2), \\dots)$。\n采用反证法。假设 $2^A$ 可数，则可以将其元素排列成如下的没有重复项的无穷序列：\n$$\\begin{aligned}\nB_1 \\to \\chi_{B_1} &: b_{11} b_{12} b_{13} \\cdots b_{1n} \\cdots \\\\\nB_2 \\to \\chi_{B_2} &: b_{21} b_{22} b_{23} \\cdots b_{2n} \\cdots \\\\\n&\\vdots \\\\\nB_n \\to \\chi_{B_n} &: b_{n1} b_{n2} b_{n3} \\cdots b_{nn} \\cdots \\\\\n&\\vdots\n\\end{aligned}$$\n令 $b = b_1 b_2 b_3 \\cdots b_n \\cdots$，其中对 $\\forall i \\in \\mathbb{N}$，定义\n$$b_i = \\begin{cases} 0, & b_{ii} = 1, \\\\ 1, & b_{ii} = 0. \\end{cases}$$\n则 $b = \\chi_B$ 对应某子集 $B \\in 2^A$，但它与上述序列中的每个 $\\chi_{B_i}$ 在第 $i$ 位上均不相同，因此 $B$ 没有被列入，产生矛盾。所以 $2^A$ 是不可数的。",
      "note": ""
    },
    {
      "id": "tbex_ch04_25",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.7.2节例4.31",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "连续统",
        "集合划分",
        "平面点集"
      ],
      "question": "设 $A = B \\cup C$，$A \\sim [0, 1]$。证明：$B$ 与 $C$ 中至少有一个与 $[0, 1]$ 对等。",
      "answer": "【证明方法一】因为 $A \\sim [0, 1]$，所以 $B \\cup C \\sim \\mathbb{R} \\times \\mathbb{R}$，于是存在双射 $\\varphi: B \\cup C \\to \\mathbb{R} \\times \\mathbb{R}$。由于 $|\\varphi(B)| \\le c$ 且 $|\\varphi(C)| \\le c$，只需证明 $|\\varphi(B)| \\ge c$ 或者 $|\\varphi(C)| \\ge c$ 即可。\n(1) 如果 $\\exists x_0 \\in \\mathbb{R}$ 使得 $\\{(x_0, y) \\mid y \\in \\mathbb{R}\\} \\cap \\varphi(B) = \\varnothing$，则 $\\{(x_0, y) \\mid y \\in \\mathbb{R}\\} \\subseteq \\varphi(C)$，因此 $|\\varphi(C)| \\ge |\\{(x_0, y) \\mid y \\in \\mathbb{R}\\}| = c$；\n(2) 否则，对于任意固定的 $x \\in \\mathbb{R}$，均有 $\\{(x, y) \\mid y \\in \\mathbb{R}\\} \\cap \\varphi(B) \\neq \\varnothing$，则可在每条竖直线上取一点 $(x, y_x) \\in \\{(x, y) \\mid y \\in \\mathbb{R}\\} \\cap \\varphi(B)$，从而有 $\\{(x, y_x) \\mid x \\in \\mathbb{R}\\} \\subseteq \\varphi(B)$，因此 $|\\varphi(B)| \\ge |\\{(x, y_x) \\mid x \\in \\mathbb{R}\\}| = c$。\n综合 (1) 和 (2)，$|\\varphi(B)| \\ge c$ 或 $|\\varphi(C)| \\ge c$ 成立，由康托-伯恩斯坦定理知 $|\\varphi(B)| = c$ 或 $|\\varphi(C)| = c$，即 $B$ 与 $C$ 中至少有一个与 $[0, 1]$ 对等。\n\n【证明方法二】因为 $A = B \\cup C$ 且 $A \\sim [0, 1]$，不妨设 $B \\cup C = E = \\{(x, y) \\mid 0 < x < 1,\\ 0 < y < 1\\}$。\n(1) 如果 $\\exists x \\in (0, 1)$ 使得 $B \\supseteq E_x = \\{(x, y) \\mid 0 < y < 1\\}$，则因为 $|E_x| = c$，所以 $|B| \\ge c$；又因为 $B \\subseteq E$，因此 $|B| \\le c$，故 $|B| = c$。\n(2) 如果 $\\forall x \\in (0, 1)$ 均有 $E_x \\nsubseteq B$，则 $C \\cap E_x \\neq \\varnothing$，所以 $\\exists (x, y_x) \\in C$，于是 $C \\supseteq \\{(x, y_x) \\mid 0 < x < 1\\}$。而 $|\\{(x, y_x) \\mid 0 < x < 1\\}| = c$，故 $|C| \\ge c$；又因为 $C \\subseteq E$，因此 $|C| \\le c$，故 $|C| = c$。\n综合 (1) 和 (2)，$B$ 与 $C$ 中至少有一个与 $[0, 1]$ 对等。",
      "note": "注意证明过程中从每个非空集 $C \\cap E_x$ 选取代表点 $(x, y_x)$ 用到了选择公理。"
    },
    {
      "id": "tbex_ch04_26",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.7.3节例4.32",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "康托-伯恩斯坦定理",
        "连续统",
        "单射"
      ],
      "question": "利用康托-伯恩斯坦定理证明：$(0, 1) \\sim [0, 1]$。",
      "answer": "【证明】令 $f: (0, 1) \\to [0, 1]$，定义为 $\\forall x \\in (0, 1),\\ f(x) = x$，易见 $f$ 为单射。\n再令 $g: [0, 1] \\to (0, 1)$，定义为 $\\forall y \\in [0, 1],\\ g(y) = \\dfrac{1}{2}y + \\dfrac{1}{4}$。由于 $y \\in [0, 1] \\implies g(y) \\in \\left[\\dfrac{1}{4}, \\dfrac{3}{4}\\right] \\subseteq (0, 1)$ 且 $g$ 严格单调递增，易见 $g$ 也是单射。\n根据康托-伯恩斯坦定理可得 $(0, 1) \\sim [0, 1]$。",
      "note": "相比通过例 4.10 分段构造双射，利用康托-伯恩斯坦定理只需构造两个方向上的线性单射，是考试中的首选简洁证法。"
    },
    {
      "id": "tbex_ch04_27",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.7.3节例4.33",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "康托-伯恩斯坦定理",
        "连续函数集合",
        "连续统"
      ],
      "question": "证明：定义在 $[0, 1]$ 上的连续函数的集合与 $[0, 1]$ 对等。",
      "answer": "【证明】设 $[0, 1]$ 上的连续函数的集合记为 $C$。首先令 $f: \\mathbb{R} \\to C$，对 $\\forall x \\in \\mathbb{R}$ 定义 $f(x)$ 为恒等于 $x$ 的常值函数，易知 $f$ 为单射（从而 $[0, 1] \\sim \\mathbb{R}$ 可单射入 $C$）。下面构造 $C$ 到与 $[0, 1]$ 对等集合的单射：\n\n【方法一】令 $g: C \\to 2^{\\mathbb{Q} \\times \\mathbb{Q}}$，对 $\\forall \\varphi \\in C$，令\n$$g(\\varphi) = \\{(s, t) \\mid (s, t) \\in \\mathbb{Q} \\times \\mathbb{Q},\\ s \\in [0, 1],\\ t \\le \\varphi(s)\\},$$\n即每个连续函数对应其图像下方的有理点集合。若 $\\varphi_1 \\neq \\varphi_2$，由连续性必存在有理点 $s_0 \\in [0, 1] \\cap \\mathbb{Q}$ 使 $\\varphi_1(s_0) \\neq \\varphi_2(s_0)$，进而在 $\\varphi_1(s_0)$ 与 $\\varphi_2(s_0)$ 之间存在有理数 $t_0$，使得 $(s_0, t_0)$ 仅属于其中之一，故 $g$ 为单射。又因为 $\\mathbb{Q} \\times \\mathbb{Q} \\sim \\mathbb{N}$，有 $2^{\\mathbb{Q} \\times \\mathbb{Q}} \\sim 2^{\\mathbb{N}} \\sim [0, 1]$，由康托-伯恩斯坦定理可得 $C \\sim [0, 1]$。\n\n【方法二】令 $g: C \\to \\mathbb{R}^{\\mathbb{N}}$，设 $[0, 1]$ 上的全部有理数点排成序列 $r_1, r_2, \\dots$，对 $\\forall \\varphi \\in C$ 令\n$$g(\\varphi) = (\\varphi(r_1), \\varphi(r_2), \\dots).$$\n因为 $[0, 1]$ 上的连续函数由其在有理点上的取值唯一确定，所以 $g$ 为单射。又因为 $\\mathbb{R}^{\\mathbb{N}} \\sim (2^{\\mathbb{N}})^{\\mathbb{N}} \\sim 2^{\\mathbb{N} \\times \\mathbb{N}} \\sim 2^{\\mathbb{N}} \\sim [0, 1]$，根据康托-伯恩斯坦定理可得 $C \\sim [0, 1]$。",
      "note": "极经典的真题原型！关键点是利用有理数在 $[0, 1]$ 中的稠密性，将连续函数由可数个点处的函数值唯一确定。"
    },
    {
      "id": "tbex_ch04_28",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.7.3节例4.34",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "康托-伯恩斯坦定理",
        "连续统",
        "实数无穷序列"
      ],
      "question": "证明：实数的无穷序列的全体是连续统。",
      "answer": "【证明】设实数的无穷序列的全体记为 $\\mathbb{R}^{\\infty}$，令 $B = \\{(x_1, x_2, x_3, \\dots) \\mid 0 < x_n < 1,\\ n = 1, 2, 3, \\dots\\}$。构造映射 $\\varphi: B \\to \\mathbb{R}^{\\infty}$，对 $\\forall x = (x_1, x_2, \\dots) \\in B$，有\n$$\\varphi(x) = \\left(\\tan\\left(x_1 - \\frac{1}{2}\\right)\\pi,\\ \\tan\\left(x_2 - \\frac{1}{2}\\right)\\pi,\\ \\dots,\\ \\tan\\left(x_n - \\frac{1}{2}\\right)\\pi,\\ \\dots\\right).$$\n显然，$\\varphi$ 为一一对应（即 $B \\sim \\mathbb{R}^{\\infty}$）。下面利用康托-伯恩斯坦定理证明 $B$ 为连续统。\n1. 令 $f: (0, 1) \\to B$，$\\forall x \\in (0, 1),\\ f(x) = (x, x, x, \\dots)$，易见 $f$ 为单射。\n2. 令 $g: B \\to (0, 1)$，对 $\\forall y = (y_1, y_2, \\dots, y_n, \\dots) \\in B$，将每个 $y_n \\in (0, 1)$ 唯一地写成不含全 $0$ 尾的无穷十进制小数（若为有穷小数则结尾写 $999\\cdots$）：\n$$\\begin{aligned}\ny_1 &= 0.y_{11} y_{12} \\cdots y_{1n} \\cdots \\\\\ny_2 &= 0.y_{21} y_{22} \\cdots y_{2n} \\cdots \\\\\n&\\vdots \\\\\ny_n &= 0.y_{n1} y_{n2} \\cdots y_{nn} \\cdots \\\\\n&\\vdots\n\\end{aligned}$$\n按斜对角线顺序交错排列各位数字，令\n$$g(y) = 0.y_{11} y_{21} y_{12} y_{31} y_{22} y_{13} \\cdots y_{n1} y_{(n-1)2} \\cdots y_{1n} \\cdots,$$\n显然 $g(y) \\in (0, 1)$（且若对十进制小数进一步按非零数字分块或转为二进制处理，可彻底避免不同序列交错时产生 $000\\dots$ 与 $999\\dots$ 混用歧义），故 $g$ 为单射。\n根据康托-伯恩斯坦定理可得 $B \\sim (0, 1)$，从而 $\\mathbb{R}^{\\infty} \\sim (0, 1) \\sim [0, 1]$，即实数的无穷序列的全体是连续统。",
      "note": "即在基数算术中证明了 $c^{\\aleph_0} = c$。"
    },
    {
      "id": "tbex_ch04_29",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.7.3节例4.35",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "康托-伯恩斯坦定理",
        "基数算术",
        "实函数集合"
      ],
      "question": "证明：$c^c = 2^c$。",
      "answer": "【证明】设 $[0, 1]$ 上的全体实函数的集合记为 $F = \\{f \\mid f: [0, 1] \\to \\mathbb{R}\\}$。因为 $|[0, 1]| = c$ 且 $|\\mathbb{R}| = c$，所以 $|F| = c^c$。又记 $\\mathrm{Ch}([0, 1]) = \\{\\chi \\mid \\chi: [0, 1] \\to \\{0, 1\\}\\}$。\n(1) 令 $\\varphi: 2^{[0, 1]} \\to \\mathrm{Ch}([0, 1]) \\subseteq F$，对 $\\forall A \\in 2^{[0, 1]}$ 定义 $\\varphi(A) = \\chi_A: [0, 1] \\to \\{0, 1\\}$，其中\n$$\\forall x \\in [0, 1],\\quad \\chi_A(x) = \\begin{cases} 0, & x \\notin A, \\\\ 1, & x \\in A. \\end{cases}$$\n易见 $\\varphi$ 是单射，从而 $\\varphi$ 扩张为 $2^{[0, 1]} \\to F$ 的单射，故 $2^c \\le |F|$。\n(2) 令 $\\psi: F \\to 2^{\\mathbb{R} \\times \\mathbb{R}}$，对 $\\forall f \\in F$ 定义 $\\psi(f) = A_f \\in 2^{\\mathbb{R} \\times \\mathbb{R}}$，其中\n$$A_f = \\{(t, f(t)) \\mid t \\in [0, 1]\\},$$\n即 $A_f$ 是函数 $f$ 在直角坐标系中的图像。不同的函数对应不同的图像，故 $\\psi$ 是单射。又因为 $\\mathbb{R} \\times \\mathbb{R} \\sim [0, 1]$，所以 $2^{\\mathbb{R} \\times \\mathbb{R}} \\sim 2^{[0, 1]}$，从而 $\\psi$ 可复合为 $F$ 到 $2^{[0, 1]}$ 的单射，故 $|F| \\le 2^c$。\n根据康托-伯恩斯坦定理可得 $c^c = |F| = |2^{[0, 1]}| = 2^c$。",
      "note": "本题说明 $[0, 1]$ 上全体实函数（包括不连续函数）的基数为 $2^c$，远大于连续函数集合的基数 $c$（例 4.33）。"
    },
    {
      "id": "tbex_ch04_30",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.7.4节例4.36",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "连续统",
        "无穷子集",
        "一一对应"
      ],
      "question": "设 $A$ 为可数集，证明：$A$ 的所有无穷子集的集合是连续统。",
      "answer": "【证明】不妨设 $A = \\mathbb{N} = \\{1, 2, 3, \\dots\\}$，假设 $B$ 为 $A$ 的所有无穷子集的集合，只需证明 $B \\sim (0, 1]$（因 $(0, 1] \\sim [0, 1]$）。\n令 $f: B \\to (0, 1]$，对 $\\forall M \\in B$，定义\n$$f(M) = \\sum_{k \\in M} \\frac{1}{2^k}.$$\n由于 $M$ 是无穷集，$f(M)$ 的二进制小数表示中数字 $1$ 出现无穷多次，从而不会出现类似 $0.1000\\cdots = 0.0111\\cdots$ 的二义性，且必大于 $0$、不超过 $\\sum_{k=1}^{\\infty} \\frac{1}{2^k} = 1$，因此 $f$ 是到 $(0, 1]$ 的单射。\n下证 $f$ 是满射。对 $\\forall y \\in (0, 1]$，将 $y$ 写成不含无限个 $0$ 结尾的无穷二进制小数 $0.a_1 a_2 a_3 \\cdots a_k \\cdots$（其中 $a_k \\in \\{0, 1\\}$，若有穷二进制小数如 $\\frac{1}{2}$ 则写成 $0.0111\\cdots$），即 $y = \\sum_{k=1}^{\\infty} \\frac{a_k}{2^k}$ 且有无穷多个 $k$ 满足 $a_k = 1$。令 $M = \\{k \\mid a_k = 1\\}$，则 $M \\in B$ 且 $f(M) = y$，因此 $f$ 是满射。\n综上，$f$ 是 $B$ 到 $(0, 1]$ 的一一对应，因此 $B \\sim (0, 1] \\sim [0, 1]$，即 $A$ 的所有无穷子集的集合是连续统。",
      "note": "原书将值域写为 $[0, 1]$，但 $0$ 没有非空子集对应，严谨起见应取 $(0, 1]$ 再结合 $(0, 1] \\sim [0, 1]$（或直接利用例 4.28：$2^A = S \\cup B$ 且 $S$ 可数，由定理 4.10 得 $B = 2^A \\setminus S \\sim 2^A \\sim [0, 1]$）。"
    },
    {
      "id": "tbex_ch04_31",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第4章4.7.4节例4.37",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "连续统",
        "可数集",
        "差集"
      ],
      "question": "设 $A, B$ 为集合，$B \\subseteq A$，$a = |B| < |A| = c$（其中 $a = \\aleph_0$ 为可数集的基数，$c$ 为连续统的基数）。证明：$|A \\setminus B| = c$。",
      "answer": "【证明】设 $P = A \\setminus B$。首先说明 $P$ 是无穷集合：因为 $P \\cup B = A$，如果 $P$ 是有穷集合，而 $|B| = a$，则由定理 4.4 可知 $|A| = a$，这与 $|A| = c > a$ 矛盾，故 $P$ 是无穷集合。\n由定理 4.2（任一无穷集都有可数子集），$\\exists D \\subseteq P$ 使得 $|D| = a$。令 $M = P \\setminus D$，则 $P = M \\cup D$，$A = P \\cup B = M \\cup D \\cup B$。\n又因为 $|B| = |D| = a$ 且 $D \\cap B = \\varnothing$，由两个可数集的并仍是可数集可知 $D \\cup B \\sim D$；再加上 $M \\sim M$，且 $M \\cap (D \\cup B) = \\varnothing$、$M \\cap D = \\varnothing$，于是\n$$A = M \\cup (D \\cup B) \\sim M \\cup D = P.$$\n即 $A \\sim P$，因此 $|A \\setminus B| = |P| = |A| = c$。",
      "note": "注意此处题干中的 $a$ 即课本中可数集基数的记号（4.3.2 节定义：可数集的基数记为 $a$，连续统的基数记为 $c$），也可直接引用定理 4.10 得 $A \\setminus B \\sim A$。"
    },
    {
      "id": "tb_ch04_01",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第4章习题第1题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "可数集",
        "有理数",
        "笛卡尔积"
      ],
      "question": "证明平面上两个坐标均为有理数的点组成可数集。",
      "answer": "$\\mathbb{Q}$ 可数，因为每个有理数能用整数分子和正整数分母表示，这些整数对可逐层枚举。给有理数编号后，按编号和递增枚举两坐标的编号对，就枚举了 $\\mathbb{Q}^2$。",
      "note": "等价于证明可数集与可数集的笛卡尔积仍可数。"
    },
    {
      "id": "tb_ch04_02",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第4章习题第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "可数集",
        "有限子集",
        "可数无穷"
      ],
      "question": "证明可数集 $A$ 的所有有限子集组成的集合至多可数。",
      "answer": "在 $A$ 的元素上编互异的自然数编号。每个有限子集由一个严格递增的有限编号序列唯一确定。长度固定时，可按编号之和枚举，所有长度合起来仍至多可数。若 $A$ 可数无穷，单元素子集已有无穷多个，所以所求集合可数无穷。",
      "note": "高频考点：可数个至多可数集的并仍至多可数。"
    },
    {
      "id": "tb_ch04_03",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第4章习题第3题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "康托对角线法",
        "不可数集",
        "无限0,1序列"
      ],
      "question": "用康托对角线法证明全体无限 $0,1$ 序列不可数。",
      "answer": "假设能排成 $s_1, s_2, \\dots$。构造序列 $t$，令其第 $i$ 位等于 $1 - s_i(i)$。它在第 $i$ 位与 $s_i$ 不同，对每个 $i$ 都如此，故列表遗漏了 $t$。",
      "note": "对角线法最经典原型。"
    },
    {
      "id": "tb_ch04_04",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第4章习题第4题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "不可数集",
        "无理数",
        "连续统"
      ],
      "question": "证明 $[0,1]$ 内全体无理数不可数。",
      "answer": "若它可数，把它与至多可数的 $[0,1] \\cap \\mathbb{Q}$ 合并，便会得到可数的 $[0,1]$。但无限二进制序列可用只含三进制数字 $0$ 与 $2$ 的展开单射进 $[0,1]$，与第 3 题矛盾。",
      "note": "注意避免十进制小数展开不唯一的问题（如 $0.1\\overline{0} = 0.0\\overline{9}$），故三进制取 $0,2$ 展开可保证严格单射。"
    },
    {
      "id": "tb_ch04_05",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第4章习题第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "基数算术",
        "连续统",
        "康托-伯恩斯坦定理"
      ],
      "question": "设 $a = |\\mathbb{N}|$，$c = |\\mathbb{R}|$。证明 $a^a = c$，即所有无限自然数序列组成连续统。",
      "answer": "无限二进制序列可单射进自然数序列（如用 $1, 2$ 编码）。反向把每个自然数序列编码成其函数图像，即 $\\mathbb{N}^2$ 的一个子集。因此 $2^a \\le a^a \\le 2^a$。有 $2^a = c$：用只含 $0$、$2$ 的三进制展开将二进制序列嵌入实数，再把每个实数 $x$ 单射地编码为 $\\{r \\in \\mathbb{Q} : r < x\\}$，两向合用康托–伯恩斯坦定理即可。",
      "note": "需熟练掌握 $2^{\\aleph_0} = c$ 以及基数幂的放缩技巧。"
    },
    {
      "id": "tb_ch04_06",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第4章习题第6题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "基数算术",
        "连续统",
        "无限实数序列"
      ],
      "question": "证明 $c^a = c$，即所有无限实数序列组成连续统。",
      "answer": "每个实数用一条无限二进制序列编码（第 5 题），于是实数序列可编码为一个二进制数组。数组的索引集 $\\mathbb{N}^2$ 可数，故可展成一条无限二进制序列，得到 $c^a \\le c$。反方向把实数嵌成常值序列，得到 $c^a \\ge c$。",
      "note": "其中 $a = |\\mathbb{N}|$，$c = |\\mathbb{R}|$，也可直接利用基数幂律 $c^a = (2^a)^a = 2^{a \\cdot a} = 2^a = c$。"
    },
    {
      "id": "tb_ch04_07",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第4章习题第7题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "康托-伯恩斯坦定理",
        "基数比较",
        "示性函数"
      ],
      "question": "用康托–伯恩斯坦定理证明 $c^c = 2^c$。",
      "answer": "每个实数子集的示性函数都是一个 $\\mathbb{R} \\to \\mathbb{R}$ 的函数，给出 $2^c \\le c^c$。反向把每个这样的函数编码为其图像，这是 $\\mathbb{R}^2$ 的子集。因 $|\\mathbb{R}^2| = c$（例如交错两个实数的二进制编码），有 $c^c \\le 2^c$。由两向单射得结论。",
      "note": ""
    },
    {
      "id": "ppt_ch04_01",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第4章PPT 4.6习题选解第1题（P127例4.26）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "可数集",
        "有理数稠密性",
        "单射"
      ],
      "question": "证明：直线上互不相交的开区间的全体至多可数。",
      "answer": "【参考解答】设 $\\mathcal{I}$ 是实数直线上的一族两两互不相交的非空开区间（空区间至多只占 $1$ 个）。由有理数集 $\\mathbb{Q}$ 在实数中的稠密性，对每个非空开区间 $I \\in \\mathcal{I}$，均可从中选取一个有理数 $q_I \\in I \\cap \\mathbb{Q}$。\n因为 $\\mathcal{I}$ 中的开区间两两互不相交，所以对任意两个不同的开区间 $I_1, I_2 \\in \\mathcal{I}$，有 $I_1 \\cap I_2 = \\varnothing$，从而 $q_{I_1} \\neq q_{I_2}$。\n由此建立了从 $\\mathcal{I}$ 到有理数集 $\\mathbb{Q}$ 的单射 $I \\mapsto q_I$。因为 $\\mathbb{Q}$ 是可数集，故 $\\mathcal{I}$ 至多可数。",
      "note": "PPT 归纳的“可指代”方法：每个开区间用一个有理数作为代表元。"
    },
    {
      "id": "ppt_ch04_02",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第4章PPT 4.6习题选解第2题（P127例4.27）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "可数集",
        "单调函数",
        "问题转换"
      ],
      "question": "证明：单调函数的不连续点的全体至多可数。",
      "answer": "【参考解答】不妨设实函数 $f$ 单调递增（单调递减同理）。设 $D$ 为 $f$ 的全体不连续点之集。对任意 $x \\in D$，由于 $f$ 单调递增，其左、右极限 $f(x^-)$ 与 $f(x^+)$ 均存在且 $f(x^-) \\le f(x) \\le f(x^+)$；又因 $x$ 是不连续点，必有 $f(x^-) < f(x^+)$，从而对应一个非空开区间 $I_x = (f(x^-), f(x^+))$。\n对任意两个不同的不连续点 $x_1 < x_2$，因 $f$ 单调递增，必有 $f(x_1^+) \\le f(x_2^-)$，因此开区间 $I_{x_1}$ 与 $I_{x_2}$ 互不相交。\n于是映射 $x \\mapsto I_x$ 将 $D$ 单射到直线上的一族两两互不相交的开区间中。由前题（互不相交的开区间全体至多可数），得 $D$ 至多可数。",
      "note": "PPT 归纳的“问题转换（归约）”典型例题：归约到互不相交开区间的可数性。"
    },
    {
      "id": "ppt_ch04_03",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第4章PPT 4.6习题选解第3题（P127例4.28）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "可数集",
        "有穷子集",
        "可数并"
      ],
      "question": "设 $A$ 为可数集，证明：$A$ 的所有有穷子集之集为可数集。",
      "answer": "【参考解答】将 $A$ 的全部有穷子集按元素个数分类，令\n$$F_n = \\{S \\subseteq A \\mid |S| = n\\} \\quad (n = 0, 1, 2, \\dots),$$\n则 $A$ 的全体有穷子集之集为 $\\mathcal{F}(A) = \\bigcup_{n=0}^{\\infty} F_n$。\n- $F_0 = \\{\\varnothing\\}$ 为有限集；\n- 对每个 $n \\ge 1$，将可数集 $A$ 记为 $\\{a_1, a_2, \\dots\\}$，把 $F_n$ 中每个子集 $\\{a_{i_1}, a_{i_2}, \\dots, a_{i_n}\\}$（$i_1 < i_2 < \\dots < i_n$）映到 $n$ 元组 $(a_{i_1}, a_{i_2}, \\dots, a_{i_n}) \\in A^n$，该映射是单射。因可数集的有限次笛卡尔积 $A^n$ 可数，故 $F_n$ 至多可数；又显然 $F_n$ 含无穷多元素（如 $\\{a_1, \\dots, a_{n-1}, a_k\\}$，$k \\ge n$），故每个 $F_n$ 都是可数集。\n因为两两不相交的可数个可数集之并仍是可数集，所以 $\\mathcal{F}(A) = \\bigcup_{n=0}^{\\infty} F_n$ 为可数集。",
      "note": ""
    },
    {
      "id": "ppt_ch04_04",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第4章PPT 4.6习题选解第4题（P130例4.35）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "连续统基数",
        "Cantor-Bernstein定理",
        "基数运算"
      ],
      "question": "证明：$c^c = 2^c$（即证明定义在 $[0,1]$ 上的全体实值函数之集——全体几何曲线之集的基数为 $2^c$）。",
      "answer": "【参考解答】令 $F = \\{f \\mid f: [0,1] \\to \\mathbb{R}\\}$ 为 $[0,1]$ 到 $\\mathbb{R}$ 的全体函数之集，因为 $|[0,1]| = |\\mathbb{R}| = c$，故 $|F| = c^c$。\n1) 证明 $2^c \\le c^c$：令 $\\operatorname{Ch}([0,1]) = \\{f \\in F \\mid f([0,1]) \\subseteq \\{0,1\\}\\}$ 为 $[0,1]$ 上的全体特征函数之集，显然 $\\operatorname{Ch}([0,1]) \\subseteq F$。对任意子集 $A \\subseteq [0,1]$，定义 $\\varphi(A) = \\chi_A \\in \\operatorname{Ch}([0,1])$，易知 $\\varphi: 2^{[0,1]} \\to \\operatorname{Ch}([0,1])$ 是双射，因此 $2^c = |2^{[0,1]}| = |\\operatorname{Ch}([0,1])| \\le |F| = c^c$。\n2) 证明 $c^c \\le 2^c$：每个函数 $f \\in F$ 由其图像 $G_f = \\{(t, f(t)) \\mid t \\in [0,1]\\} \\subseteq \\mathbb{R} \\times \\mathbb{R}$ 唯一确定，于是映射 $\\psi: F \\to 2^{\\mathbb{R} \\times \\mathbb{R}}$（$\\psi(f) = G_f$）是单射。又因 $\\mathbb{R} \\times \\mathbb{R} \\sim [0,1]$（基数为 $c$），有 $2^{\\mathbb{R} \\times \\mathbb{R}} \\sim 2^{[0,1]}$，从而 $c^c = |F| \\le |2^{\\mathbb{R} \\times \\mathbb{R}}| = 2^c$。\n由 Cantor-Bernstein 定理，即得 $c^c = 2^c$。",
      "note": ""
    },
    {
      "id": "ppt_ch04_05",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第4章PPT 4.6习题选解第5题（P129例4.33）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "连续统基数",
        "Cantor-Bernstein定理",
        "连续函数"
      ],
      "question": "证明：闭区间 $[0,1]$ 上的连续函数之集 $C$ 与 $[0,1]$ 对等。",
      "answer": "【参考解答】利用 Cantor-Bernstein 定理分两步证明 $|C| = c$：\n1) 构造单射 $\\varphi: \\mathbb{R} \\to C$：对每个 $r \\in \\mathbb{R}$，令 $\\varphi(r)$ 为常值函数 $f_r(x) \\equiv r$（$x \\in [0,1]$）。显然 $f_r \\in C$ 且 $r_1 \\neq r_2 \\implies f_{r_1} \\neq f_{r_2}$，故 $c = |\\mathbb{R}| \\le |C|$。\n2) 构造从 $C$ 到基数为 $c$ 的集合的单射（两种常见构造）：\n   - 方法一（利用实数无穷序列）：将 $[0,1]$ 中的全体有理数排成序列 $r_1, r_2, \\dots$，定义 $\\psi: C \\to \\mathbb{R}^{\\infty}$ 为 $\\psi(f) = (f(r_1), f(r_2), \\dots)$。由有理数的稠密性与函数连续性，若两个连续函数在所有有理点处取值相同，则它们在整个 $[0,1]$ 上相等，故 $\\psi$ 是单射。因为 $|\\mathbb{R}^{\\infty}| = c$，故 $|C| \\le c$。\n   - 方法二（利用图像下方的有理点域）：定义 $\\psi: C \\to 2^{\\mathbb{Q} \\times \\mathbb{Q}}$ 为 $\\psi(f) = \\{(s,t) \\in \\mathbb{Q} \\times \\mathbb{Q} \\mid s \\in [0,1],\\, t \\le f(s)\\}$。若 $f \\neq g$，存在 $x_0 \\in [0,1]$ 使 $f(x_0) \\neq g(x_0)$，不妨设 $f(x_0) < g(x_0)$；由连续性和有理数稠密性，存在 $s \\in \\mathbb{Q} \\cap [0,1]$ 与 $t \\in \\mathbb{Q}$ 使得 $f(s) < t < g(s)$，于是 $(s,t) \\in \\psi(g) \\setminus \\psi(f)$，故 $\\psi$ 是单射。因 $|\\mathbb{Q} \\times \\mathbb{Q}| = \\aleph_0$，故 $|C| \\le |2^{\\mathbb{Q} \\times \\mathbb{Q}}| = 2^{\\aleph_0} = c$。\n由 Cantor-Bernstein 定理，得 $|C| = c$，即 $C \\sim [0,1]$。",
      "note": "极高价值证明题！方法一依赖例4.34（$\\mathbb{R}^\\infty \\sim \\mathbb{R}$），方法二直接利用 $2^{\\aleph_0} = c$。"
    },
    {
      "id": "ppt_ch04_06",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第4章PPT 4.6习题选解第6题（P129例4.34）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "连续统基数",
        "Cantor-Bernstein定理",
        "十进制交错"
      ],
      "question": "证明：实数的无穷序列的全体构成的集合是连续统。",
      "answer": "【参考解答】因 $\\mathbb{R} \\sim (0,1)$，实数无穷序列全体对等于 $B = \\{(x_1, x_2, \\dots) \\mid 0 < x_i < 1,\\ i \\in \\mathbb{N}^+\\}$，只需证 $B \\sim (0,1)$。\n1) 构造单射 $\\varphi: (0,1) \\to B$：令 $\\varphi(x) = (x, x, \\dots)$，显然为单射。\n2) 构造单射 $\\psi: B \\to (0,1)$：把每个 $x_i \\in (0,1)$ 唯一写成十进制无限小数（约定所有有限小数改写为以 $9$ 循环的无限小数，如 $0.5 = 0.4999\\dots$）：\n$$x_1 = 0.x_{11}x_{12}x_{13}\\dots,\\quad x_2 = 0.x_{21}x_{22}x_{23}\\dots,\\quad \\dots$$\n按对角线顺序交错排列所有数字，定义\n$$\\psi(x_1, x_2, \\dots) = 0.x_{11}x_{21}x_{12}x_{31}x_{22}x_{13}\\dots$$\n由于 $0 < x_i < 1$，每个 $x_i$ 均含无穷多个非零数字且不能全为 $9$，从而像小数也含无穷多个非零数字且不全为 $9$，因此像必落入 $(0,1)$ 且不存在有限小数的双表示歧义。若两个无穷序列不相等，必在某一坐标的某一位上不同，从而像在该对应位置上数字也不同，故 $\\psi$ 是单射。\n由 Cantor-Bernstein 定理，得 $B \\sim (0,1)$，即实数的无穷序列全体是连续统。",
      "note": "必须说明“有限小数改写为以9循环”，否则无法避免十进制表示不唯一导致的非单射漏洞。"
    },
    {
      "id": "ppt_ch04_07",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第4章PPT 4.6习题选解第7题（P128例4.31）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "连续统基数",
        "基数比较",
        "平面点集"
      ],
      "question": "证明：如果 $|A \\cup B| = c$，则 $|A| = c$ 或 $|B| = c$。",
      "answer": "【参考解答】由于 $|A \\cup B| = c$ 且单位开正方形 $E = \\{(x,y) \\mid 0 < x < 1,\\, 0 < y < 1\\}$ 的基数 $|E| = c$，不妨令 $A \\cup B = E$。对每个 $x \\in (0,1)$，记垂直线段 $E_x = \\{(x,y) \\mid 0 < y < 1\\}$，显然 $|E_x| = c$。\n(1) 如果存在 $x \\in (0,1)$ 使得 $E_x \\subseteq A$，则由 $|E_x| = c$ 及 $E_x \\subseteq A \\subseteq E$，得 $c \\le |A| \\le c$，从而 $|A| = c$。\n(2) 如果对所有 $x \\in (0,1)$ 均有 $E_x \\not\\subseteq A$，则因 $E_x \\subseteq A \\cup B$，必有 $B \\cap E_x \\neq \\varnothing$，因而对每个 $x \\in (0,1)$ 均存在 $y_x \\in (0,1)$ 使得 $(x, y_x) \\in B$。于是 $\\{(x, y_x) \\mid 0 < x < 1\\} \\subseteq B \\subseteq E$，注意到左端集合与 $(0,1)$ 对等（基数为 $c$），故 $c \\le |B| \\le c$，从而 $|B| = c$。\n综上，$|A| = c$ 或 $|B| = c$。",
      "note": ""
    },
    {
      "id": "ppt_ch04_08",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第4章PPT 4.6习题选解第8题（P128例4.37）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "连续统基数",
        "基数比较",
        "差集基数"
      ],
      "question": "设 $A, B$ 为集合，$B \\subseteq A$，$a = |B| < |A| = c$，试证：$|A \\setminus B| = c$。",
      "answer": "【参考解答】由于 $B \\subseteq A$，可将 $A$ 分解为 $(A \\setminus B) \\cup B = A$，故 $|(A \\setminus B) \\cup B| = |A| = c$。\n由前题结论（若 $|X \\cup Y| = c$，则 $|X| = c$ 或 $|Y| = c$），必有 $|A \\setminus B| = c$ 或 $|B| = c$。\n因为已知 $|B| = a < c$，故 $|B| \\neq c$，从而必有 $|A \\setminus B| = c$。",
      "note": "PPT 称为“以一当二”，即直接利用例4.31的结论两行完成证明。"
    },
    {
      "id": "old_2020gt_05",
      "chapter": 4,
      "chapter_name": "第4章 无穷集合及其基数",
      "source_type": "exam_old",
      "source_detail": "2020春哈工大《集合论与图论》期末试题 第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "可数集",
        "幂集",
        "康托对角线法",
        "不可数集"
      ],
      "question": "设 $A$ 为可数集，利用康托对角线法证明 $2^A$ 是不可数集。（6分）",
      "answer": "【参考解答】\n由于 $A$ 是可数集（在《集合论与图论》语境中“可数集”通常指可数无穷集，若含有限集则 $2^A$ 有限；此处对可数无穷集 $A$ 证明 $2^A$ 不可数）：记 $A = \\{a_1, a_2, a_3, \\dots\\}$。\n假设 $2^A$ 是可数集，则 $2^A$ 的所有元素可以排成一个无穷序列（至多可数时亦可列）：\n$$S_1,\\ S_2,\\ S_3,\\ \\dots$$\n构造 $A$ 的一个子集 $D \\in 2^A$ 如下：\n$$D = \\{a_n \\in A \\mid a_n \\notin S_n\\}.$$\n（即对角线构造：对每个 $n \\ge 1$，$a_n \\in D \\iff a_n \\notin S_n$。）\n因为 $D \\subseteq A$，所以 $D \\in 2^A$，从而在假设下必存在某个下标 $k \\in \\mathbb{Z}^+$ 使得 $D = S_k$。\n现考察元素 $a_k$ 是否属于 $D$：\n- 若 $a_k \\in D$，由 $D = S_k$ 得 $a_k \\in S_k$，但由 $D$ 的定义又有 $a_k \\notin S_k$，矛盾；\n- 若 $a_k \\notin D$，由 $D = S_k$ 得 $a_k \\notin S_k$，但由 $D$ 的定义又应有 $a_k \\in D$，矛盾。\n无论哪种情况皆导出了矛盾，故假设不成立，$2^A$ 是不可数集。",
      "note": ""
    },
    {
      "id": "exam_2023a_f03",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》二、填空题第3题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "命题逻辑",
        "真值推理"
      ],
      "question": "根据 $p \\lor q$ 和 $\\neg q$ 为真可知 $p$ 的真值为________。",
      "answer": "真（$T$ 或 $1$）。",
      "note": ""
    },
    {
      "id": "exam_2023a_p02",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》四、证明题第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "命题演算PC",
        "形式推演",
        "公理系统"
      ],
      "question": "在 PC 中证明下面的事实，要求不能用三段论和演绎定理：\n$$\\vdash ((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C)).$$",
      "answer": "【证明】\n① $B \\to (A \\to B)$　($A_1$)\n② $(B \\to (A \\to B)) \\to (((A \\to B) \\to C) \\to (B \\to C))$　($T_7$)\n③ $((A \\to B) \\to C) \\to (B \\to C)$　(①+② $r_{mp}$)\n④ $(((A \\to B) \\to C) \\to (B \\to C)) \\to ((A \\to ((A \\to B) \\to C)) \\to (A \\to (B \\to C)))$　($T_5$)\n⑤ $(A \\to ((A \\to B) \\to C)) \\to (A \\to (B \\to C))$　(③+④ $r_{mp}$)\n⑥ $((A \\to B) \\to (A \\to C)) \\to (A \\to ((A \\to B) \\to C))$　($T_6$)\n⑦ $(((A \\to B) \\to (A \\to C)) \\to (A \\to ((A \\to B) \\to C))) \\to (((A \\to ((A \\to B) \\to C)) \\to (A \\to (B \\to C))) \\to (((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))))$　($T_7$)\n⑧ $((A \\to ((A \\to B) \\to C)) \\to (A \\to (B \\to C))) \\to (((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C)))$　(⑥+⑦ $r_{mp}$)\n⑨ $((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))$　(⑤+⑧ $r_{mp}$)",
      "note": ""
    },
    {
      "id": "exam_2024sim_f02",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》二、填空题第2题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "联结词完备集",
        "命题逻辑"
      ],
      "question": "给出任意一个完备的联结词集合________。",
      "answer": "$\\{\\land, \\lor, \\neg\\}$（答案不唯一，如 $\\{\\neg, \\to\\}$、$\\{\\uparrow\\}$ 等均可）。",
      "note": ""
    },
    {
      "id": "exam_2024sim_f05",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》二、填空题第5题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "合取范式",
        "命题公式等值演算"
      ],
      "question": "公式 $(A \\land B) \\to (\\neg B \\land C)$ 的一个合取范式为________。",
      "answer": "$(\\neg A \\lor \\neg B) \\land (\\neg A \\lor \\neg B \\lor C)$（亦可化简为 $\\neg A \\lor \\neg B$）。",
      "note": ""
    },
    {
      "id": "exam_2024sim_p02",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》四、证明题第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "命题演算PC",
        "形式推演",
        "公理系统"
      ],
      "question": "在 PC 中证明下面的事实，要求不能用演绎定理：\n$$\\vdash ((A \\to B) \\to C) \\to ((A \\to C) \\to C).$$",
      "answer": "【证明】\n1. $(C \\to B) \\to ((A \\to C) \\to (A \\to B))$　($T_5$)\n2. $((C \\to B) \\to ((A \\to C) \\to (A \\to B))) \\to ((\\neg C \\to (C \\to B)) \\to (\\neg C \\to ((A \\to C) \\to (A \\to B))))$　($T_5$)\n3. $(\\neg C \\to (C \\to B)) \\to (\\neg C \\to ((A \\to C) \\to (A \\to B)))$　($1, 2\\ r_{mp}$)\n4. $\\neg C \\to (C \\to B)$　($T_3$)\n5. $\\neg C \\to ((A \\to C) \\to (A \\to B))$　($3, 4\\ r_{mp}$)\n6. $((A \\to C) \\to (A \\to B)) \\to (\\neg C \\to ((A \\to C) \\to (A \\to B)))$　($A_1$)\n7. $(((A \\to C) \\to (A \\to B)) \\to (\\neg C \\to ((A \\to C) \\to (A \\to B)))) \\to ((((A \\to C) \\to (A \\to B)) \\to (((A \\to B) \\to C) \\to ((A \\to C) \\to C))) \\to ((\\neg C \\to ((A \\to C) \\to (A \\to B))) \\to (((A \\to B) \\to C) \\to ((A \\to C) \\to C))))$　($T_7$)\n8. $(((A \\to C) \\to (A \\to B)) \\to (((A \\to B) \\to C) \\to ((A \\to C) \\to C))) \\to ((\\neg C \\to ((A \\to C) \\to (A \\to B))) \\to (((A \\to B) \\to C) \\to ((A \\to C) \\to C)))$　($6, 7\\ r_{mp}$)\n9. $((A \\to C) \\to (A \\to B)) \\to (((A \\to B) \\to C) \\to ((A \\to C) \\to C))$　($T_7$)\n10. $(\\neg C \\to ((A \\to C) \\to (A \\to B))) \\to (((A \\to B) \\to C) \\to ((A \\to C) \\to C))$　($8, 9\\ r_{mp}$)\n11. $((A \\to B) \\to C) \\to ((A \\to C) \\to C)$　($5, 10\\ r_{mp}$)",
      "note": "注：原卷第 11 步将依据误印为“5,11 rmp”，实为“5,10 rmp”，且第 7、8 步补全了丢失的括号；此外第 10 步到第 11 步若要按严格“不使用三段论”只用 $T_7$，其实直接从第 5 步和第 10 步做 $r_{mp}$ 即可得到，完全合法！"
    },
    {
      "id": "exam_2025a_05",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_main",
      "source_detail": "《2025秋离散数学A卷回忆题》第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "命题演算PC",
        "假言三段论",
        "形式推演"
      ],
      "question": "在命题演算公理系统 PC 中，仅使用公理模式 $A_1: P \\to (Q \\to P)$、$A_2: (P \\to (Q \\to R)) \\to ((P \\to Q) \\to (P \\to R))$ 和分离规则 $r_{mp}$（不额外假设可使用演绎定理），证明：\n$$\\vdash (A \\to B) \\to ((B \\to C) \\to (A \\to C)).$$",
      "answer": "【证明】先证可展开的串接引理：若已得 $\\vdash P \\to Q$ 与 $\\vdash Q \\to R$，则由 $A_1$ 得 $(Q \\to R) \\to (P \\to (Q \\to R))$，经 $r_{mp}$ 得 $P \\to (Q \\to R)$；套用 $A_2$ 并两次使用 $r_{mp}$，即得 $\\vdash P \\to R$。\n令 $D \\equiv A \\to B$，$E \\equiv B \\to C$，$F \\equiv A \\to C$，下面展开证明（并按每行仅用 $A_1, A_2, r_{mp}$ 给出）：\n1. $E \\to (A \\to E)$　($A_1$)\n2. $(A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))$，即 $(A \\to E) \\to (D \\to F)$　($A_2$)\n3. $((A \\to E) \\to (D \\to F)) \\to (E \\to ((A \\to E) \\to (D \\to F)))$　($A_1$)\n4. $E \\to ((A \\to E) \\to (D \\to F))$　($2, 3\\ r_{mp}$)\n5. $(E \\to ((A \\to E) \\to (D \\to F))) \\to ((E \\to (A \\to E)) \\to (E \\to (D \\to F)))$　($A_2$)\n6. $(E \\to (A \\to E)) \\to (E \\to (D \\to F))$　($4, 5\\ r_{mp}$)\n7. $E \\to (D \\to F)$　($1, 6\\ r_{mp}$)\n8. $(E \\to (D \\to F)) \\to ((E \\to D) \\to (E \\to F))$　($A_2$)\n9. $(E \\to D) \\to (E \\to F)$　($7, 8\\ r_{mp}$)\n10. $D \\to (E \\to D)$　($A_1$)\n11. $((E \\to D) \\to (E \\to F)) \\to (D \\to ((E \\to D) \\to (E \\to F)))$　($A_1$)\n12. $D \\to ((E \\to D) \\to (E \\to F))$　($9, 11\\ r_{mp}$)\n13. $(D \\to ((E \\to D) \\to (E \\to F))) \\to ((D \\to (E \\to D)) \\to (D \\to (E \\to F)))$　($A_2$)\n14. $(D \\to (E \\to D)) \\to (D \\to (E \\to F))$　($12, 13\\ r_{mp}$)\n15. $D \\to (E \\to F)$，即 $(A \\to B) \\to ((B \\to C) \\to (A \\to C))$　($10, 14\\ r_{mp}$)。",
      "note": ""
    },
    {
      "id": "exam_2025wt_03",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_main",
      "source_detail": "《2025秋问天讲师团模拟试题》一、解答题第3题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "最小联结词完备集",
        "主析取范式",
        "合取范式",
        "主合取范式"
      ],
      "question": "I. 在 $\\{\\uparrow, \\downarrow, \\neg, \\land, \\lor, \\to\\}$ 中选出几个联结词，构成最小联结词完备集，要求：\n(a) 写出只由一个联结词构成的最小联结词完备集（写全）；\n(b) 写出由两个联结词构成的最小联结词完备集（写出三个即可）。\nII. 求 $p \\to q$ 的主析取范式；\nIII. 求 $(P \\land Q) \\to (\\neg Q \\land R)$ 的合取范式，并在合取范式的基础上求出主合取范式。",
      "answer": "【参考解答】\nI.\n(a) 只由一个联结词构成的最小联结词完备集共有两个：$\\{\\uparrow\\}$ 和 $\\{\\downarrow\\}$。\n(b) 由两个联结词构成的最小联结词完备集有：$\\{\\neg, \\land\\}$、$\\{\\neg, \\lor\\}$、$\\{\\neg, \\to\\}$（写出这三个即可）。\n\nII. $p \\to q \\iff \\neg p \\lor q$，将极大/极小项补全变元：\n$$p \\to q \\iff (\\neg p \\land \\neg q) \\lor (\\neg p \\land q) \\lor (p \\land q),$$\n即主析取范式为 $(\\neg p \\land \\neg q) \\lor (\\neg p \\land q) \\lor (p \\land q)$（极小项编码 $\\sum m(0, 1, 3)$）。\n\nIII. 先化为合取范式：\n$$\n\\begin{aligned}\n(P \\land Q) \\to (\\neg Q \\land R) &\\iff \\neg(P \\land Q) \\lor (\\neg Q \\land R) \\\\\n&\\iff (\\neg P \\lor \\neg Q) \\lor (\\neg Q \\land R) \\\\\n&\\iff (\\neg P \\lor \\neg Q \\lor \\neg Q) \\land (\\neg P \\lor \\neg Q \\lor R) \\\\\n&\\iff (\\neg P \\lor \\neg Q) \\land (\\neg P \\lor \\neg Q \\lor R) \\\\\n&\\iff \\neg P \\lor \\neg Q \\quad (\\text{吸收律化简得最简合取范式}).\n\\end{aligned}\n$$\n在合取范式 $(\\neg P \\lor \\neg Q)$（或 $(\\neg P \\lor \\neg Q) \\land (\\neg P \\lor \\neg Q \\lor R)$）基础上补全缺少的变元 $R$（利用 $A \\iff (A \\lor R) \\land (A \\lor \\neg R)$）：\n$$\\neg P \\lor \\neg Q \\iff (\\neg P \\lor \\neg Q \\lor R) \\land (\\neg P \\lor \\neg Q \\lor \\neg R).$$\n故主合取范式为 $(\\neg P \\lor \\neg Q \\lor R) \\land (\\neg P \\lor \\neg Q \\lor \\neg R)$（极大项编码 $\\prod M(6, 7)$）。",
      "note": ""
    },
    {
      "id": "exam_2025wt_07",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_main",
      "source_detail": "《2025秋问天讲师团模拟试题》二、证明题第1题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "命题演算PC",
        "一阶谓词演算FC",
        "形式推演"
      ],
      "question": "证明下列几个命题（第一问 $2$ 分，后两问每一问 $3$ 分）：\nI. 证明：$\\vdash_{PC} (A \\to (B \\to C)) \\to (B \\to (A \\to C))$，只允许使用公理 $A_1, A_2, A_3$ 以及分离规则 $r_{mp}$；\nII. 证明：$\\vdash_{PC} ((A \\to B) \\to C) \\to ((C \\to A) \\to A)$，允许使用课上讲过的常用定理和公理，但是不允许使用三段论和演绎定理；\nIII. 证明：$\\forall x \\neg\\mathcal{A} \\to \\exists x \\mathcal{B} \\vdash_{FC} \\exists x(\\neg\\mathcal{A} \\to \\mathcal{B})$，允许使用掌握的所有方法。",
      "answer": "【参考解答】\nI. 【证明】令 $X \\equiv A \\to (B \\to C)$，$U \\equiv A \\to B$，$V \\equiv A \\to C$。仅用 $A_1, A_2$ 与 $r_{mp}$ 推演如下：\n1. $X \\to (U \\to V)$　($A_2$)\n2. $(U \\to V) \\to (B \\to (U \\to V))$　($A_1$)\n3. $(B \\to (U \\to V)) \\to ((B \\to U) \\to (B \\to V))$　($A_2$)\n4. $((B \\to (U \\to V)) \\to ((B \\to U) \\to (B \\to V))) \\to ((U \\to V) \\to ((B \\to (U \\to V)) \\to ((B \\to U) \\to (B \\to V))))$　($A_1$)\n5. $(U \\to V) \\to ((B \\to (U \\to V)) \\to ((B \\to U) \\to (B \\to V)))$　($3, 4\\ r_{mp}$)\n6. $((U \\to V) \\to ((B \\to (U \\to V)) \\to ((B \\to U) \\to (B \\to V)))) \\to (((U \\to V) \\to (B \\to (U \\to V))) \\to ((U \\to V) \\to ((B \\to U) \\to (B \\to V))))$　($A_2$)\n7. $((U \\to V) \\to (B \\to (U \\to V))) \\to ((U \\to V) \\to ((B \\to U) \\to (B \\to V)))$　($5, 6\\ r_{mp}$)\n8. $(U \\to V) \\to ((B \\to U) \\to (B \\to V))$　($2, 7\\ r_{mp}$)\n9. $B \\to U$（即 $B \\to (A \\to B)$）　($A_1$)\n10. $(B \\to U) \\to ((U \\to V) \\to (B \\to U))$　($A_1$)\n11. $(U \\to V) \\to (B \\to U)$　($9, 10\\ r_{mp}$)\n12. $((U \\to V) \\to ((B \\to U) \\to (B \\to V))) \\to (((U \\to V) \\to (B \\to U)) \\to ((U \\to V) \\to (B \\to V)))$　($A_2$)\n13. $((U \\to V) \\to (B \\to U)) \\to ((U \\to V) \\to (B \\to V))$　($8, 12\\ r_{mp}$)\n14. $(U \\to V) \\to (B \\to V)$　($11, 13\\ r_{mp}$)\n15. $((U \\to V) \\to (B \\to V)) \\to (X \\to ((U \\to V) \\to (B \\to V)))$　($A_1$)\n16. $X \\to ((U \\to V) \\to (B \\to V))$　($14, 15\\ r_{mp}$)\n17. $(X \\to ((U \\to V) \\to (B \\to V))) \\to ((X \\to (U \\to V)) \\to (X \\to (B \\to V)))$　($A_2$)\n18. $(X \\to (U \\to V)) \\to (X \\to (B \\to V))$　($16, 17\\ r_{mp}$)\n19. $X \\to (B \\to V)$，即 $(A \\to (B \\to C)) \\to (B \\to (A \\to C))$　($1, 18\\ r_{mp}$)。\n\nII. 【证明】设 $H_1 \\equiv (A \\to B) \\to C$，$H_2 \\equiv C \\to A$，$P \\equiv \\neg A \\to A$。先由课上常用定理 $T_1: P \\to P$、$T_3: \\neg X \\to (X \\to Y)$、$T_5: (Y \\to Z) \\to ((X \\to Y) \\to (X \\to Z))$、$T_6: (X \\to (Y \\to Z)) \\to (Y \\to (X \\to Z))$、$T_7: (X \\to Y) \\to ((Y \\to Z) \\to (X \\to Z))$ 及 $A_2, A_3$ 证 $\\vdash (\\neg A \\to A) \\to A$（若教材已将其列为定理 $T_4$ 亦可直接引用，此处完整给出）：\n1. $\\neg A \\to (A \\to \\neg P)$　($T_3$)\n2. $(\\neg A \\to (A \\to \\neg P)) \\to ((\\neg A \\to A) \\to (\\neg A \\to \\neg P))$　($A_2$)\n3. $P \\to (\\neg A \\to \\neg P)$　($1, 2\\ r_{mp}$)\n4. $(\\neg A \\to \\neg P) \\to (P \\to A)$　($A_3$)\n5. $(P \\to (\\neg A \\to \\neg P)) \\to (((\\neg A \\to \\neg P) \\to (P \\to A)) \\to (P \\to (P \\to A)))$　($T_7$)\n6. $((\\neg A \\to \\neg P) \\to (P \\to A)) \\to (P \\to (P \\to A))$　($3, 5\\ r_{mp}$)\n7. $P \\to (P \\to A)$　($4, 6\\ r_{mp}$)\n8. $(P \\to (P \\to A)) \\to ((P \\to P) \\to (P \\to A))$　($A_2$)\n9. $(P \\to P) \\to (P \\to A)$　($7, 8\\ r_{mp}$)\n10. $P \\to P$　($T_1$)\n11. $P \\to A$（即 $(\\neg A \\to A) \\to A$）　($9, 10\\ r_{mp}$)\n\n再推导目标公式：\n12. $\\neg A \\to (A \\to B)$　($T_3$)\n13. $(\\neg A \\to (A \\to B)) \\to (H_1 \\to (\\neg A \\to C))$　($T_7$)\n14. $H_1 \\to (\\neg A \\to C)$　($12, 13\\ r_{mp}$)\n15. $H_2 \\to ((\\neg A \\to C) \\to (\\neg A \\to A))$　($T_5$)\n16. $(H_2 \\to ((\\neg A \\to C) \\to (\\neg A \\to A))) \\to ((\\neg A \\to C) \\to (H_2 \\to (\\neg A \\to A)))$　($T_6$)\n17. $(\\neg A \\to C) \\to (H_2 \\to (\\neg A \\to A))$　($15, 16\\ r_{mp}$)\n18. $((\\neg A \\to A) \\to A) \\to ((H_2 \\to (\\neg A \\to A)) \\to (H_2 \\to A))$　($T_5$)\n19. $(H_2 \\to (\\neg A \\to A)) \\to (H_2 \\to A)$　($11, 18\\ r_{mp}$)\n20. $(H_1 \\to (\\neg A \\to C)) \\to (((\\neg A \\to C) \\to (H_2 \\to (\\neg A \\to A))) \\to (H_1 \\to (H_2 \\to (\\neg A \\to A))))$　($T_7$)\n21. $((\\neg A \\to C) \\to (H_2 \\to (\\neg A \\to A))) \\to (H_1 \\to (H_2 \\to (\\neg A \\to A)))$　($14, 20\\ r_{mp}$)\n22. $H_1 \\to (H_2 \\to (\\neg A \\to A))$　($17, 21\\ r_{mp}$)\n23. $(H_1 \\to (H_2 \\to (\\neg A \\to A))) \\to (((H_2 \\to (\\neg A \\to A)) \\to (H_2 \\to A)) \\to (H_1 \\to (H_2 \\to A)))$　($T_7$)\n24. $((H_2 \\to (\\neg A \\to A)) \\to (H_2 \\to A)) \\to (H_1 \\to (H_2 \\to A))$　($22, 23\\ r_{mp}$)\n25. $H_1 \\to (H_2 \\to A)$，即 $((A \\to B) \\to C) \\to ((C \\to A) \\to A)$　($19, 24\\ r_{mp}$)。\n\nIII. 【证明】在谓词演算系统 FC 中采用归谬法（反证法）：\n1. $\\forall x \\neg\\mathcal{A} \\to \\exists x \\mathcal{B}$　(前提)\n2. $\\neg \\exists x(\\neg\\mathcal{A} \\to \\mathcal{B})$　(附加反证假设)\n3. $\\forall x \\neg(\\neg\\mathcal{A} \\to \\mathcal{B})$　(由 2 及量词否定转换)\n4. $\\neg(\\neg\\mathcal{A}(x) \\to \\mathcal{B}(x))$　(由 3 用全称消去 US)\n5. $\\neg\\mathcal{A}(x) \\land \\neg\\mathcal{B}(x)$　(由 4 用命题等价替换)\n6. $\\neg\\mathcal{A}(x)$　(由 5 化简)\n7. $\\forall x \\neg\\mathcal{A}$　(由 6 用全称推广 UG，因前提 1, 2 中 $x$ 均不自由出现)\n8. $\\exists x \\mathcal{B}$　(由 1, 7 用 $r_{mp}$)\n9. $\\neg\\mathcal{B}(x)$　(由 5 化简)\n10. $\\forall x \\neg\\mathcal{B}$　(由 9 用全称推广 UG)\n11. $\\neg \\exists x \\mathcal{B}$　(由 10 及量词否定转换)\n第 8 步与第 11 步形成矛盾 $\\exists x \\mathcal{B} \\land \\neg\\exists x \\mathcal{B}$，因此由归谬律（结合演绎定理）得 $\\forall x \\neg\\mathcal{A} \\to \\exists x \\mathcal{B} \\vdash_{FC} \\exists x(\\neg\\mathcal{A} \\to \\mathcal{B})$。",
      "note": ""
    },
    {
      "id": "hw_ch05_01",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "hw_26fall",
      "source_detail": "26秋第5章作业第1题",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "命题逻辑",
        "重言式",
        "真值表"
      ],
      "question": "证明 $A \\to (B \\to A)$ 是重言式。",
      "answer": "【证明】\n列出公式 $A \\to (B \\to A)$ 的真值表：\n$$\\begin{array}{cc|c|c}\nA & B & B \\to A & A \\to (B \\to A) \\\\ \\hline\n0 & 0 & 1 & 1 \\\\\n0 & 1 & 0 & 1 \\\\\n1 & 0 & 1 & 1 \\\\\n1 & 1 & 1 & 1\n\\end{array}$$\n由上表可以看出，公式 $A \\to (B \\to A)$ 对任一真值指派的真值均为 $1$（真），所以 $A \\to (B \\to A)$ 是重言式。",
      "note": ""
    },
    {
      "id": "hw_ch05_02",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "hw_26fall",
      "source_detail": "26秋第5章作业第2题",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "逻辑蕴涵",
        "等价变换",
        "主析取范式",
        "主合取范式"
      ],
      "question": "证明 $A \\to (B \\to C) \\Rightarrow A \\land B \\to C$ 并求出 $A \\to (B \\to C)$ 的主范式。",
      "answer": "【证明与参考解答】\n一、**证明 $A \\to (B \\to C) \\Rightarrow A \\land B \\to C$**：\n【证法一（真值表法）】\n$$\\begin{array}{ccc|c|c}\nA & B & C & A \\to (B \\to C) & A \\land B \\to C \\\\ \\hline\n0 & 0 & 0 & 1 & 1 \\\\\n0 & 0 & 1 & 1 & 1 \\\\\n0 & 1 & 0 & 1 & 1 \\\\\n0 & 1 & 1 & 1 & 1 \\\\\n1 & 0 & 0 & 1 & 1 \\\\\n1 & 0 & 1 & 1 & 1 \\\\\n1 & 1 & 0 & 0 & 0 \\\\\n1 & 1 & 1 & 1 & 1\n\\end{array}$$\n由上表可以看出，弄真 $A \\to (B \\to C)$ 的指派也弄真 $A \\land B \\to C$（事实上二者真值列完全相同，逻辑等价），所以 $A \\to (B \\to C) \\Rightarrow A \\land B \\to C$。\n\n【证法二（等价变换法）】\n利用替换原理进行等价变换：\n$$A \\to (B \\to C) \\Leftrightarrow \\neg A \\lor (\\neg B \\lor C) \\Leftrightarrow (\\neg A \\lor \\neg B) \\lor C \\Leftrightarrow \\neg(A \\land B) \\lor C \\Leftrightarrow A \\land B \\to C.$$\n由于两式等价，自然有 $A \\to (B \\to C) \\Rightarrow A \\land B \\to C$。\n\n二、**求 $A \\to (B \\to C)$ 的主范式【补充参考解答】**：\n1. **主合取范式**：\n   由上述等价变换，$A \\to (B \\to C) \\Leftrightarrow \\neg A \\lor \\neg B \\lor C$，它已是含全部变元 $A, B, C$ 的极大项 $M_6$，故主合取范式为：\n   $$\\neg A \\lor \\neg B \\lor C = M_6 = \\prod(6).$$\n2. **主析取范式**：\n   由真值表可见，除指派 $(1, 1, 0)$ 外其余 $7$ 组指派均使公式为真，故主析取范式为：\n   $$\\begin{aligned}\n   A \\to (B \\to C) &\\Leftrightarrow (\\neg A \\land \\neg B \\land \\neg C) \\lor (\\neg A \\land \\neg B \\land C) \\lor (\\neg A \\land B \\land \\neg C) \\lor (\\neg A \\land B \\land C) \\\\\n   &\\quad \\lor (A \\land \\neg B \\land \\neg C) \\lor (A \\land \\neg B \\land C) \\lor (A \\land B \\land C) \\\\\n   &= m_0 \\lor m_1 \\lor m_2 \\lor m_3 \\lor m_4 \\lor m_5 \\lor m_7 = \\sum(0, 1, 2, 3, 4, 5, 7).\n   \\end{aligned}$$",
      "note": "主范式通常包括主析取范式和主合取范式两种，建议考试时同时写出以便覆盖全部采分点。"
    },
    {
      "id": "hw_ch05_03",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "hw_26fall",
      "source_detail": "26秋第5章作业第3题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "命题演算PC",
        "形式证明",
        "公理系统"
      ],
      "question": "在 PC 中证明下列事实：\n(1) $\\vdash (A \\to B) \\to ((A \\to \\neg B) \\to \\neg A)$\n(2) $\\vdash ((A \\to B) \\to A) \\to A$\n(3) $\\vdash ((A \\to B) \\to C) \\to ((C \\to A) \\to A)$\n(4) $\\vdash (\\neg C \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C))$",
      "answer": "【证明与参考解答】\n(1) **$\\vdash (A \\to B) \\to ((A \\to \\neg B) \\to \\neg A)$【参考解答】**：\n【证法一（直接基于 PC 公理与定理）】\n$$\\begin{aligned}\n&\\text{① } (A \\to \\neg B) \\to (B \\to \\neg A) && T11 \\\\\n&\\text{② } ((A \\to \\neg B) \\to (B \\to \\neg A)) \\to (((B \\to \\neg A) \\to (A \\to \\neg A)) \\to ((A \\to \\neg B) \\to (A \\to \\neg A))) && T7 \\\\\n&\\text{③ } ((B \\to \\neg A) \\to (A \\to \\neg A)) \\to ((A \\to \\neg B) \\to (A \\to \\neg A)) && \\text{①}+\\text{②}\\, r_{mp} \\\\\n&\\text{④ } (A \\to B) \\to ((B \\to \\neg A) \\to (A \\to \\neg A)) && T7 \\\\\n&\\text{⑤ } (A \\to B) \\to ((A \\to \\neg B) \\to (A \\to \\neg A)) && \\text{④}+\\text{③}\\, T7\\, r_{mp} \\\\\n&\\text{⑥ } \\neg\\neg A \\to A && T9 \\\\\n&\\text{⑦ } (A \\to \\neg A) \\to (\\neg\\neg A \\to \\neg A) && \\text{⑥}+T7\\, r_{mp} \\\\\n&\\text{⑧ } (\\neg\\neg A \\to \\neg A) \\to \\neg A && T8 \\\\\n&\\text{⑨ } (A \\to \\neg A) \\to \\neg A && \\text{⑦}+\\text{⑧}\\, T7\\, r_{mp} \\\\\n&\\text{⑩ } ((A \\to \\neg B) \\to (A \\to \\neg A)) \\to (((A \\to \\neg A) \\to \\neg A) \\to ((A \\to \\neg B) \\to \\neg A)) && T7 \\\\\n&\\text{⑪ } ((A \\to \\neg A) \\to \\neg A) \\to (((A \\to \\neg B) \\to (A \\to \\neg A)) \\to ((A \\to \\neg B) \\to \\neg A)) && \\text{⑩}\\, T6\\, r_{mp} \\\\\n&\\text{⑫ } ((A \\to \\neg B) \\to (A \\to \\neg A)) \\to ((A \\to \\neg B) \\to \\neg A) && \\text{⑨}+\\text{⑪}\\, r_{mp} \\\\\n&\\text{⑬ } (A \\to B) \\to ((A \\to \\neg B) \\to \\neg A) && \\text{⑤}+\\text{⑫}\\, T7\\, r_{mp}\n\\end{aligned}$$\n【证法二（演绎定理与反证法）】\n由演绎定理，只需证 $\\{A \\to B,\\; A \\to \\neg B,\\; A\\} \\vdash \\varnothing$ 推出矛盾（即 $\\{A \\to B,\\; A \\to \\neg B\\} \\vdash \\neg A$）：\n$$\\begin{aligned}\n&\\text{① } \\{A \\to B,\\; A \\to \\neg B,\\; A\\} \\vdash A && \\text{前提} \\\\\n&\\text{② } \\{A \\to B,\\; A \\to \\neg B,\\; A\\} \\vdash A \\to B && \\text{前提} \\\\\n&\\text{③ } \\{A \\to B,\\; A \\to \\neg B,\\; A\\} \\vdash B && \\text{①}+\\text{②}\\, r_{mp} \\\\\n&\\text{④ } \\{A \\to B,\\; A \\to \\neg B,\\; A\\} \\vdash A \\to \\neg B && \\text{前提} \\\\\n&\\text{⑤ } \\{A \\to B,\\; A \\to \\neg B,\\; A\\} \\vdash \\neg B && \\text{①}+\\text{④}\\, r_{mp} \\\\\n&\\text{⑥ } \\{A \\to B,\\; A \\to \\neg B\\} \\vdash \\neg A && \\text{③}+\\text{⑤}\\,\\text{反证法} \\\\\n&\\text{⑦ } \\vdash (A \\to B) \\to ((A \\to \\neg B) \\to \\neg A) && \\text{⑥}\\,\\text{两次应用演绎定理}\n\\end{aligned}$$\n\n(2) **$\\vdash ((A \\to B) \\to A) \\to A$**：\n$$\\begin{aligned}\n&\\text{① } (\\neg A \\to (A \\to B)) \\to (((A \\to B) \\to A) \\to (\\neg A \\to A)) && T7 \\\\\n&\\text{② } \\neg A \\to (A \\to B) && T3 \\\\\n&\\text{③ } ((A \\to B) \\to A) \\to (\\neg A \\to A) && \\text{①}+\\text{②}\\, r_{mp} \\\\\n&\\text{④ } (\\neg A \\to A) \\to A && T8 \\\\\n&\\text{⑤ } ((A \\to B) \\to A) \\to A && \\text{③}+\\text{④}\\, T7\\, r_{mp}\n\\end{aligned}$$\n\n(3) **$\\vdash ((A \\to B) \\to C) \\to ((C \\to A) \\to A)$**：\n$$\\begin{aligned}\n&\\text{① } (\\neg A \\to (A \\to B)) \\to (((A \\to B) \\to C) \\to (\\neg A \\to C)) && T7 \\\\\n&\\text{② } \\neg A \\to (A \\to B) && T3 \\\\\n&\\text{③ } ((A \\to B) \\to C) \\to (\\neg A \\to C) && \\text{①}+\\text{②}\\, r_{mp} \\\\\n&\\text{④ } (C \\to A) \\to (\\neg A \\to \\neg C) && T12 \\\\\n&\\text{⑤ } ((C \\to A) \\to (\\neg A \\to \\neg C)) \\to (\\neg A \\to ((C \\to A) \\to \\neg C)) && T6 \\\\\n&\\text{⑥ } \\neg A \\to ((C \\to A) \\to \\neg C) && \\text{④}+\\text{⑤}\\, r_{mp} \\\\\n&\\text{⑦ } ((C \\to A) \\to \\neg C) \\to (C \\to \\neg(C \\to A)) && T11 \\\\\n&\\text{⑧ } \\neg A \\to (C \\to \\neg(C \\to A)) && \\text{⑥}+\\text{⑦}\\, T7\\, r_{mp} \\\\\n&\\text{⑨ } (\\neg A \\to (C \\to \\neg(C \\to A))) \\to ((\\neg A \\to C) \\to (\\neg A \\to \\neg(C \\to A))) && A2 \\\\\n&\\text{⑩ } (\\neg A \\to C) \\to (\\neg A \\to \\neg(C \\to A)) && \\text{⑧}+\\text{⑨}\\, r_{mp} \\\\\n&\\text{⑪ } (\\neg A \\to \\neg(C \\to A)) \\to ((C \\to A) \\to A) && A3 \\\\\n&\\text{⑫ } (\\neg A \\to C) \\to ((C \\to A) \\to A) && \\text{⑩}+\\text{⑪}\\, T7\\, r_{mp} \\\\\n&\\text{⑬ } ((A \\to B) \\to C) \\to ((C \\to A) \\to A) && \\text{③}+\\text{⑫}\\, T7\\, r_{mp}\n\\end{aligned}$$\n\n(4) **$\\vdash (\\neg C \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C))$（即 $T7'$）**：\n$$\\begin{aligned}\n&\\text{① } (A \\to B) \\to (\\neg B \\to \\neg A) && T12 \\\\\n&\\text{② } \\neg C \\to ((A \\to B) \\to (\\neg B \\to \\neg A)) && T2 \\\\\n&\\text{③ } (\\neg C \\to ((A \\to B) \\to (\\neg B \\to \\neg A))) \\to ((\\neg C \\to (A \\to B)) \\to (\\neg C \\to (\\neg B \\to \\neg A))) && A2 \\\\\n&\\text{④ } (\\neg C \\to (A \\to B)) \\to (\\neg C \\to (\\neg B \\to \\neg A)) && \\text{②}+\\text{③}\\, r_{mp} \\\\\n&\\text{⑤ } (\\neg C \\to (\\neg B \\to \\neg A)) \\to ((\\neg C \\to \\neg B) \\to (\\neg C \\to \\neg A)) && A2 \\\\\n&\\text{⑥ } (\\neg C \\to (A \\to B)) \\to ((\\neg C \\to \\neg B) \\to (\\neg C \\to \\neg A)) && \\text{④}+\\text{⑤}\\, T7\\, r_{mp} \\\\\n&\\text{⑦ } ((\\neg C \\to \\neg B) \\to (\\neg C \\to \\neg A)) \\to (((\\neg C \\to \\neg A) \\to (A \\to C)) \\to ((\\neg C \\to \\neg B) \\to (A \\to C))) && T7 \\\\\n&\\text{⑧ } (\\neg C \\to (A \\to B)) \\to (((\\neg C \\to \\neg A) \\to (A \\to C)) \\to ((\\neg C \\to \\neg B) \\to (A \\to C))) && \\text{⑥}+\\text{⑦}\\, T7\\, r_{mp} \\\\\n&\\text{⑨ } ((\\neg C \\to \\neg A) \\to (A \\to C)) \\to ((\\neg C \\to (A \\to B)) \\to ((\\neg C \\to \\neg B) \\to (A \\to C))) && T6 \\\\\n&\\text{⑩ } (\\neg C \\to \\neg A) \\to (A \\to C) && A3 \\\\\n&\\text{⑪ } (\\neg C \\to (A \\to B)) \\to ((\\neg C \\to \\neg B) \\to (A \\to C)) && \\text{⑨}+\\text{⑩}\\, r_{mp} \\\\\n&\\text{⑫ } (\\neg C \\to \\neg B) \\to ((\\neg C \\to (A \\to B)) \\to (A \\to C)) && T6 \\\\\n&\\text{⑬ } (B \\to C) \\to (\\neg C \\to \\neg B) && T12 \\\\\n&\\text{⑭ } (B \\to C) \\to ((\\neg C \\to (A \\to B)) \\to (A \\to C)) && \\text{⑫}+\\text{⑬}\\, T7\\, r_{mp} \\\\\n&\\text{⑮ } (\\neg C \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C)) && T6\n\\end{aligned}$$",
      "note": "【真题复现提示】本题与第 4 题为哈工大 25 秋期末原题！注意 26 秋第 (1) 问为 $\\vdash (A\\to B)\\to((A\\to \\neg B)\\to \\neg A)$，而 23 级答案 PDF 中为 $\\vdash (A\\to(A\\to B))\\to(A\\to B)$；使用教材 PC 系统公理 $A1$–$A3$ 与定理 $T1$–$T14$ 时务必写清每一步所用定理号与 $r_{mp}$。"
    },
    {
      "id": "hw_ch05_04",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "hw_26fall",
      "source_detail": "26秋第5章作业第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "命题演算PC",
        "演绎定理",
        "形式证明"
      ],
      "question": "利用演绎定理在 PC 中证明：\n(1) $\\vdash (B \\to A) \\to (\\neg A \\to \\neg B)$\n(2) $\\vdash (A \\to B) \\to ((B \\to C) \\to (A \\to C))$",
      "answer": "【证明】\n(1) **$\\vdash (B \\to A) \\to (\\neg A \\to \\neg B)$**：\n【分析】由演绎定理，只需证 $B \\to A \\vdash \\neg A \\to \\neg B$；再由逆否律只需证 $B \\to A \\vdash \\neg\\neg B \\to \\neg\\neg A$（或直接用反证法）；再次应用演绎定理，只需证 $\\{B \\to A,\\, \\neg\\neg B\\} \\vdash \\neg\\neg A$。\n【证明】\n$$\\begin{aligned}\n&\\text{① } \\neg\\neg B && \\text{前提} \\\\\n&\\text{② } B && \\text{①}+T9\\, r_{mp} \\text{（或 } T4\\text{）} \\\\\n&\\text{③ } B \\to A && \\text{前提} \\\\\n&\\text{④ } A && \\text{②}+\\text{③}\\, r_{mp} \\\\\n&\\text{⑤ } \\neg\\neg A && \\text{④}+T10\\, r_{mp}\n\\end{aligned}$$\n从而 $\\{B \\to A,\\, \\neg\\neg B\\} \\vdash \\neg\\neg A$。由演绎定理得 $B \\to A \\vdash \\neg\\neg B \\to \\neg\\neg A$；结合 $(\\neg\\neg B \\to \\neg\\neg A) \\to (\\neg A \\to \\neg B)$（或由 $T9, T10, T7$ 推得）即得 $B \\to A \\vdash \\neg A \\to \\neg B$，再次使用演绎定理即证 $\\vdash (B \\to A) \\to (\\neg A \\to \\neg B)$。\n\n(2) **$\\vdash (A \\to B) \\to ((B \\to C) \\to (A \\to C))$**：\n【分析】连续应用两次演绎定理，只需证 $\\{A \\to B,\\, B \\to C\\} \\vdash A \\to C$（若再应用一次演绎定理，则只需证 $\\{A \\to B,\\, B \\to C,\\, A\\} \\vdash C$）。\n【证明】\n$$\\begin{aligned}\n&\\text{① } A \\to B && \\text{前提} \\\\\n&\\text{② } B \\to C && \\text{前提} \\\\\n&\\text{③ } A \\to C && \\text{①}+\\text{②}\\, T7\\, r_{mp}\n\\end{aligned}$$\n（注：若不直接调用 $T7$，也可继续假设前提 $A$：由 $A$ 与 $A \\to B$ 经 $r_{mp}$ 得 $B$，再与 $B \\to C$ 经 $r_{mp}$ 得 $C$，然后连续三次应用演绎定理，完全仅用 $r_{mp}$ 即可得证。）\n由此 $\\{A \\to B,\\, B \\to C\\} \\vdash A \\to C$，连续应用两次演绎定理即得 $\\vdash (A \\to B) \\to ((B \\to C) \\to (A \\to C))$。",
      "note": "【真题复现提示】本题与第 3 题同为哈工大 25 秋期末原题！使用演绎定理时，如题干未要求不用 $T7$，可直接用 $T7$；但第 (2) 问正是教材中的 $T7$，考试中若为避免循环论证，建议再加一步前提 $A$ 连续用两次 $r_{mp}$ 和三次演绎定理，更为稳妥。"
    },
    {
      "id": "hw_ch05_05",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "hw_26fall",
      "source_detail": "26秋第5章作业第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "一阶演算FC",
        "量词辖域收缩与扩张",
        "反证法",
        "全称推广"
      ],
      "question": "设 $A, B$ 为 FC 中任意公式，$v$ 在 $A$ 中无自由出现，试证：\n(1) $\\vdash (A \\to \\exists v B) \\to \\exists v (A \\to B)$\n(2) $\\vdash \\exists v (A \\to B) \\to (A \\to \\exists v B)$",
      "answer": "【证明】\n(1) **$\\vdash (A \\to \\exists v B) \\to \\exists v (A \\to B)$**：\n【分析】由 $\\exists v X \\equiv \\neg \\forall v \\neg X$ 及演绎定理，只需证 $A \\to \\neg \\forall v \\neg B \\vdash \\neg \\forall v \\neg(A \\to B)$。\n【证明】采用反证法：\n$$\\begin{aligned}\n&\\text{① } \\{A \\to \\neg\\forall v \\neg B,\\; \\forall v \\neg(A \\to B)\\} \\vdash \\forall v \\neg(A \\to B) && \\text{前提} \\\\\n&\\text{② } \\forall v \\neg(A \\to B) \\to \\neg(A \\to B) && T_{FC}1 \\\\\n&\\text{③ } \\{A \\to \\neg\\forall v \\neg B,\\; \\forall v \\neg(A \\to B)\\} \\vdash \\neg(A \\to B) && \\text{①}+\\text{②}\\, r_{mp} \\\\\n&\\text{④ } \\neg A \\to (A \\to B) && T3 \\\\\n&\\text{⑤ } \\neg(A \\to B) \\to A && \\text{④}+T13\\, r_{mp} \\\\\n&\\text{⑥ } \\{A \\to \\neg\\forall v \\neg B,\\; \\forall v \\neg(A \\to B)\\} \\vdash A && \\text{③}+\\text{⑤}\\, r_{mp} \\\\\n&\\text{⑦ } \\{A \\to \\neg\\forall v \\neg B,\\; \\forall v \\neg(A \\to B)\\} \\vdash A \\to \\neg\\forall v \\neg B && \\text{前提} \\\\\n&\\text{⑧ } \\{A \\to \\neg\\forall v \\neg B,\\; \\forall v \\neg(A \\to B)\\} \\vdash \\neg\\forall v \\neg B && \\text{⑥}+\\text{⑦}\\, r_{mp} \\\\\n&\\text{⑨ } B \\to (A \\to B) && A1 \\\\\n&\\text{⑩ } \\neg(A \\to B) \\to \\neg B && \\text{⑨}+T12\\, r_{mp} \\\\\n&\\text{⑪ } \\{A \\to \\neg\\forall v \\neg B,\\; \\forall v \\neg(A \\to B)\\} \\vdash \\neg B && \\text{③}+\\text{⑩}\\, r_{mp} \\\\\n&\\text{⑫ } \\{A \\to \\neg\\forall v \\neg B,\\; \\forall v \\neg(A \\to B)\\} \\vdash \\forall v \\neg B && \\text{⑪}\\,\\text{全称推广（因 } v \\text{ 在各前提中均无自由出现）} \\\\\n&\\text{⑬ } A \\to \\neg\\forall v \\neg B \\vdash \\neg\\forall v \\neg(A \\to B) && \\text{⑧}+\\text{⑫}\\,\\text{反证法}\n\\end{aligned}$$\n由演绎定理，得 $\\vdash (A \\to \\exists v B) \\to \\exists v (A \\to B)$。\n\n(2) **$\\vdash \\exists v (A \\to B) \\to (A \\to \\exists v B)$**：\n【分析】利用 $T6$（前提交换），只需证 $\\vdash A \\to (\\exists v(A \\to B) \\to \\exists v B)$，即 $\\vdash A \\to (\\neg\\forall v \\neg(A \\to B) \\to \\neg\\forall v \\neg B)$。\n【证明】\n$$\\begin{aligned}\n&\\text{① } (A \\to B) \\to (A \\to B) && T1 \\\\\n&\\text{② } A \\to ((A \\to B) \\to B) && \\text{①}+T6\\, r_{mp} \\\\\n&\\text{③ } ((A \\to B) \\to B) \\to (\\neg B \\to \\neg(A \\to B)) && T12 \\\\\n&\\text{④ } A \\to (\\neg B \\to \\neg(A \\to B)) && \\text{②}+\\text{③}\\, T7\\, r_{mp} \\\\\n&\\text{⑤ } \\forall v(A \\to (\\neg B \\to \\neg(A \\to B))) && \\text{④}\\,\\text{全称推广} \\\\\n&\\text{⑥ } \\forall v A \\to \\forall v(\\neg B \\to \\neg(A \\to B)) && \\text{⑤}+AX3\\, r_{mp} \\\\\n&\\text{⑦ } A \\to \\forall v A && AX4\\text{（}v \\text{ 在 } A \\text{ 中无自由出现）} \\\\\n&\\text{⑧ } A \\to \\forall v(\\neg B \\to \\neg(A \\to B)) && \\text{⑥}+\\text{⑦}\\, T7\\, r_{mp} \\\\\n&\\text{⑨ } \\forall v(\\neg B \\to \\neg(A \\to B)) \\to (\\forall v \\neg B \\to \\forall v \\neg(A \\to B)) && AX3 \\\\\n&\\text{⑩ } A \\to (\\forall v \\neg B \\to \\forall v \\neg(A \\to B)) && \\text{⑧}+\\text{⑨}\\, T7\\, r_{mp} \\\\\n&\\text{⑪ } (\\forall v \\neg B \\to \\forall v \\neg(A \\to B)) \\to (\\neg\\forall v \\neg(A \\to B) \\to \\neg\\forall v \\neg B) && T12 \\\\\n&\\text{⑫ } A \\to (\\neg\\forall v \\neg(A \\to B) \\to \\neg\\forall v \\neg B) && \\text{⑩}+\\text{⑪}\\, T7\\, r_{mp}\n\\end{aligned}$$\n最后对 ⑫ 应用 $T6$（即 $(X \\to (Y \\to Z)) \\to (Y \\to (X \\to Z))$），即得 $\\vdash \\exists v(A \\to B) \\to (A \\to \\exists v B)$。",
      "note": "应用全称推广规则和公理 $AX4$（$A \\to \\forall v A$）时，必须显式说明“$v$ 在 $A$（或相应前提集合）中无自由出现”。"
    },
    {
      "id": "tbex_ch05_01",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.1节例5.1（P133）",
      "q_type": "简答题",
      "importance": 1,
      "tags": [
        "命题公式",
        "永真式",
        "指派与语义"
      ],
      "question": "假设 $A, B, C$ 为命题公式，则 $A \\lor \\neg A$ 是永真式，$A \\land \\neg A$ 是永假式，$A \\to (B \\to C)$ 是可满足式。问：$(A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))$ 是否为永真式？如何判定一般命题公式 $A$ 是否为永真式？",
      "answer": "$(A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))$ 是永真式（证明见例5.3）。设 $A \\in F$，如果 $A$ 中出现的命题变量只有 $n$ 个，则与 $A$ 的语义有关的指派只有 $2^n$ 个，因此判断 $A$ 是否为永真式只需讨论这 $2^n$ 个指派即可；每个指派是一个由 $0, 1$ 组成的 $n$ 元组，可以通过列出真值表或使用真值递归计算公式来判定 $A$ 的语义。",
      "note": ""
    },
    {
      "id": "tbex_ch05_02",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.1节例5.2（P133）",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "递归计算公式",
        "永真式判定",
        "指派"
      ],
      "question": "假设 $A, B$ 为命题公式，请用计算公式法判定 $B \\to (A \\to B)$ 是否为永真式。",
      "answer": "【解】$\\forall \\alpha \\in \\{\\alpha \\mid \\alpha : P \\to \\{0, 1\\}\\}$，利用语义递归计算公式：\n$$\\begin{aligned}\n\\alpha(B \\to (A \\to B)) &= 1 - \\alpha(B) + \\alpha(B)\\bigl(1 - \\alpha(A) + \\alpha(A) \\cdot \\alpha(B)\\bigr) \\\\\n&= 1 - \\alpha(B) \\cdot \\alpha(A) + \\alpha^2(B) \\cdot \\alpha(A) \\\\\n&= 1 - \\alpha(B) \\cdot \\alpha(A) + \\alpha(B) \\cdot \\alpha(A) = 1\n\\end{aligned}$$\n（注：因 $\\alpha(B) \\in \\{0, 1\\}$，故 $\\alpha^2(B) = \\alpha(B)$。）因此，$B \\to (A \\to B)$ 为永真式。",
      "note": ""
    },
    {
      "id": "tbex_ch05_03",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.1节例5.3（P133-134）",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "真值表法",
        "永真式判定",
        "逻辑蕴含"
      ],
      "question": "假设 $A, B, C$ 为命题公式，请用真值表法判定 $(A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))$ 是否为永真式。",
      "answer": "【解】先列出 $A \\to B$、$A \\to C$ 与 $(A \\to B) \\to (A \\to C)$ 的真值表（见原书图5.1）：\n- $(A, B, C) = (0,0,0), (0,0,1), (0,1,0), (0,1,1)$ 时：$A \\to B = 1$，$A \\to C = 1$，$(A \\to B) \\to (A \\to C) = 1$；\n- $(A, B, C) = (1,0,0), (1,0,1)$ 时：$A \\to B = 0$，$A \\to C$ 分别为 $0, 1$，$(A \\to B) \\to (A \\to C) = 1$；\n- $(A, B, C) = (1,1,0)$ 时：$A \\to B = 1$，$A \\to C = 0$，$(A \\to B) \\to (A \\to C) = 0$；\n- $(A, B, C) = (1,1,1)$ 时：$A \\to B = 1$，$A \\to C = 1$，$(A \\to B) \\to (A \\to C) = 1$。\n\n由真值表可知，除指派 $110$ 外的所有指派均弄真 $(A \\to B) \\to (A \\to C)$，只有指派 $110$ 弄假 $(A \\to B) \\to (A \\to C)$。若公式 $D$ 被指派 $110$ 弄假，则指派 $110$ 必弄真 $D \\to ((A \\to B) \\to (A \\to C))$，且其余指派也均弄真该公式，从而 $D \\to ((A \\to B) \\to (A \\to C))$ 为永真式。显然指派 $110$ 弄假 $A \\to (B \\to C)$，因此 $(A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))$ 为永真式。",
      "note": "原书同时列举了其余在指派 110 下为假从而能与 $((A\\to B)\\to(A\\to C))$ 构成永真蕴含的常见公式（如 $\\neg A$, $\\neg B$, $C$, $B\\to C$, $A\\to C$ 等）。"
    },
    {
      "id": "tbex_ch05_04",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.1节例5.4（P135）",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "谓词公式",
        "解释",
        "真值计算"
      ],
      "question": "合式公式 $A = \\forall x\\bigl(P(x) \\to (P(a) \\to Q(x))\\bigr) \\to \\bigl((P(b) \\to \\forall x P(x)) \\to Q(a)\\bigr)$，给定解释 $I = (D, C, a, \\mathcal{F}, \\delta_f, \\mathcal{P}, \\delta_P, V, \\sigma)$，其中 $D$ 是与自然数有关的论域，$C = \\{a, b\\}$，$a(a) = 3$，$a(b) = 8$，$\\mathcal{F} = \\varnothing$，$\\mathcal{P} = \\{P, Q\\}$，$\\delta_P(P(x)) = \\text{“}x > 2\\text{”}$，$\\delta_P(Q(x)) = \\text{“}\\exists y \\in D, x = y^2\\text{”}$，$V = \\{x\\}$，$\\sigma(x) = d$。求 $A_I$ 的真值。",
      "answer": "【解】将解释 $I$ 代入公式 $A$ 得：\n$$\\begin{aligned}\nA_I &= \\bigl(\\forall d \\in D\\bigr)\\bigl(P(d) \\to (P(3) \\to Q(d))\\bigr) \\to \\bigl((P(8) \\to (\\forall d \\in D)P(d)) \\to Q(3)\\bigr) \\\\\n&= \\bigl(\\forall d \\in D\\bigr)\\bigl(P(d) \\to (1 \\to Q(d))\\bigr) \\to \\bigl((1 \\to (\\forall d \\in D)P(d)) \\to 0\\bigr) \\\\\n&= \\bigl(\\forall d \\in D\\bigr)\\bigl(P(d) \\to (0 \\lor Q(d))\\bigr) \\to \\bigl((0 \\lor (\\forall d \\in D)P(d)) \\to 0\\bigr) \\\\\n&= \\bigl(\\forall d \\in D\\bigr)\\bigl(P(d) \\to Q(d)\\bigr) \\to \\bigl((\\forall d \\in D)P(d) \\to 0\\bigr) \\\\\n&= \\bigl(\\forall d \\in D\\bigr)\\bigl(P(d) \\to Q(d)\\bigr) \\to \\neg(\\forall d \\in D)P(d) \\\\\n&= 0 \\to 1 = 1\n\\end{aligned}$$",
      "note": ""
    },
    {
      "id": "tbex_ch05_05",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.1节例5.5（P135-136）",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "逻辑蕴含",
        "逻辑等价",
        "假言易位"
      ],
      "question": "设 $A, B, C$ 为命题公式，$\\Gamma = \\{A \\to (B \\to C), B\\}$，说明为何有 $\\neg A \\Rightarrow A \\to B$，$\\Gamma \\Rightarrow A \\to C$，以及 $A \\to \\neg B \\Leftrightarrow B \\to \\neg A$。",
      "answer": "【解】\n1. 任何弄真 $\\neg A$ 的指派必弄假 $A$，从而必弄真 $A \\to B$，故 $\\neg A \\Rightarrow A \\to B$；\n2. 任何同时弄真 $A \\to (B \\to C)$ 与 $B$ 的指派：若弄假 $A$，则弄真 $A \\to C$；若弄真 $A$，则由 $A \\to (B \\to C)$ 为真得 $B \\to C$ 为真，再由 $B$ 为真得 $C$ 为真，故 $A \\to C$ 亦为真。因此 $\\Gamma \\Rightarrow A \\to C$；\n3. $A \\to \\neg B \\Leftrightarrow \\neg A \\lor \\neg B \\Leftrightarrow \\neg B \\lor \\neg A \\Leftrightarrow B \\to \\neg A$，故二者在所有指派下真值相同，即 $A \\to \\neg B \\Leftrightarrow B \\to \\neg A$。",
      "note": ""
    },
    {
      "id": "tbex_ch05_06",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.1节例5.6（P137）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "等值演算",
        "永真式",
        "吸收律"
      ],
      "question": "用等值演算法证明 $(A \\land (A \\to B)) \\to B$ 是永真式。",
      "answer": "【证明】\n$$\\begin{aligned}\n(A \\land (A \\to B)) \\to B &\\Leftrightarrow (A \\land (\\neg A \\lor B)) \\to B \\\\\n&\\Leftrightarrow \\bigl((A \\land \\neg A) \\lor (A \\land B)\\bigr) \\to B \\\\\n&\\Leftrightarrow (A \\land B) \\to B \\\\\n&\\Leftrightarrow \\neg(A \\land B) \\lor B \\\\\n&\\Leftrightarrow (\\neg A \\lor \\neg B) \\lor B \\\\\n&\\Leftrightarrow \\neg A \\lor (\\neg B \\lor B) \\Leftrightarrow \\neg A \\lor 1 \\Leftrightarrow 1\n\\end{aligned}$$\n故 $(A \\land (A \\to B)) \\to B$ 是永真式。",
      "note": ""
    },
    {
      "id": "tbex_ch05_07",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.1节例5.7（P137）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "等值演算",
        "逻辑等价",
        "分配律"
      ],
      "question": "用等值演算法证明 $(A \\lor B) \\land (A \\to C) \\land (B \\to C) \\Leftrightarrow C$。",
      "answer": "【证明】\n$$\\begin{aligned}\n&(A \\lor B) \\land (A \\to C) \\land (B \\to C) \\\\\n&\\Leftrightarrow (A \\lor B) \\land (\\neg A \\lor C) \\land (\\neg B \\lor C) \\\\\n&\\Leftrightarrow (A \\lor B) \\land \\bigl((\\neg A \\land \\neg B) \\lor C\\bigr) \\\\\n&\\Leftrightarrow (A \\lor B) \\land \\bigl(\\neg(A \\lor B) \\lor C\\bigr) \\\\\n&\\Leftrightarrow \\bigl((A \\lor B) \\land \\neg(A \\lor B)\\bigr) \\lor \\bigl((A \\lor B) \\land C\\bigr) \\\\\n&\\Leftrightarrow 0 \\lor \\bigl((A \\lor B) \\land C\\bigr) \\Leftrightarrow (A \\lor B) \\land C\n\\end{aligned}$$\n注意：由真值验证（$A=B=0, C=1$ 时左边为 $0$，而右边 $C=1$），原题结论应当加上前提条件 $A \\lor B$，或改为 $(A \\lor B) \\land (A \\to C) \\land (B \\to C) \\Leftrightarrow (A \\lor B) \\land C$；原书 P137 末两步错将 $(A \\lor B) \\land (\\neg(A \\lor B) \\lor C)$ 化简成 $C$，特此勘误。",
      "note": "重要勘误：原书 P137 例5.7 中 $((A\\lor B)\\land(A\\to C)\\land(B\\to C))$ 在 $A=0,B=0,C=1$ 时取值为 $0 \\neq C$，正确等值结果为 $(A\\lor B)\\land C$（仅当补充前提 $A\\lor B$ 或改为蕴含式 $((A\\lor B)\\land(A\\to C)\\land(B\\to C))\\to C$ 时才成立）。"
    },
    {
      "id": "tbex_ch05_08",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.1节例5.8（P138）",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "对偶式",
        "内否式"
      ],
      "question": "设 $A = \\neg\\bigl((B \\lor C) \\land \\neg D\\bigr)$，求 $A$ 的对偶式 $A^*$ 和内否式 $A^-$。",
      "answer": "【解】将 $\\lor$ 与 $\\land$ 互换（$0$ 与 $1$ 互换，否定位置不变）得对偶式：\n$$A^* = \\neg\\bigl((B \\land C) \\lor \\neg D\\bigr)$$\n再将所有原子命题取否定得内否式：\n$$A^- = \\neg\\bigl((\\neg B \\lor \\neg C) \\land D\\bigr)$$",
      "note": ""
    },
    {
      "id": "tbex_ch05_09",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.1节例5.10（P139）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "联结词完备集",
        "数学归纳法",
        "等值演算"
      ],
      "question": "证明 $\\Omega = \\{\\land, \\lor, \\neg\\}$ 是一个联结词完备集。",
      "answer": "【证明】对任意 $n$ 元真值函数 $f(P_1, P_2, \\dots, P_n)$ 的变元个数 $n$ 施数学归纳法：\n1. 当 $n = 1$ 时，$1$ 元真值函数共 $4$ 个，即 $0 = P_1 \\land \\neg P_1$，$1 = P_1 \\lor \\neg P_1$，$P_1$ 与 $\\neg P_1$，均可由 $\\{\\land, \\lor, \\neg\\}$ 表示。\n2. 假设对 $n-1$ 元真值函数结论成立。对任意 $n$ 元真值函数 $f(P_1, \\dots, P_{n-1}, P_n)$，固定 $P_n=1$ 与 $P_n=0$ 分别得到 $n-1$ 元真值函数 $g_1, g_0$，由归纳假设可分别用 $\\{\\land, \\lor, \\neg\\}$ 中的公式 $G_1, G_0$ 表示，于是\n$$f(P_1, \\dots, P_n) = (P_n \\land G_1) \\lor (\\neg P_n \\land G_0)$$\n亦仅用 $\\{\\land, \\lor, \\neg\\}$ 表示。故 $\\Omega = \\{\\land, \\lor, \\neg\\}$ 是联结词完备集。",
      "note": "原书 P139 仅提示“采用数学归纳法可以证明”，此处按标准归纳法补全完整参考证明。"
    },
    {
      "id": "tbex_ch05_10",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.2节例5.11（P139-140）",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "析取范式",
        "合取范式",
        "等值演算"
      ],
      "question": "求下列命题公式的析取范式和合取范式：\n(1) $(A \\land B) \\to C$（原书写作 $A \\land B \\to C$）；\n(2) $(\\neg A \\to B) \\land (A \\to C)$。",
      "answer": "【解】\n(1) $A \\land B \\to C \\Leftrightarrow \\neg(A \\land B) \\lor C \\Leftrightarrow \\neg A \\lor \\neg B \\lor C$。因为单个简单析取式本身既是合取范式，也是每个析取项为单文字的析取范式，所以 $\\neg A \\lor \\neg B \\lor C$ 既是 $A \\land B \\to C$ 的合取范式，也是其析取范式。\n(2) 先消去蕴含联结词：$(\\neg A \\to B) \\land (A \\to C) \\Leftrightarrow (A \\lor B) \\land (\\neg A \\lor C)$，故其合取范式为 $(A \\lor B) \\land (\\neg A \\lor C)$。再用分配律展开求析取范式：\n$$\\begin{aligned}\n(\\neg A \\to B) \\land (A \\to C) &\\Leftrightarrow (A \\lor B) \\land (\\neg A \\lor C) \\\\\n&\\Leftrightarrow (A \\land \\neg A) \\lor (A \\land C) \\lor (\\neg A \\land B) \\lor (B \\land C) \\\\\n&\\Leftrightarrow (A \\land C) \\lor (\\neg A \\land B) \\lor (B \\land C)\n\\end{aligned}$$\n所以其析取范式为 $(A \\land C) \\lor (\\neg A \\land B) \\lor (B \\land C)$。",
      "note": "原书勘误：P140 顶部总结句“所以 $(\\neg A \\to B) \\land (A \\to C)$ 的合取范式为 $(A \\land C) \\lor (\\neg A \\land B) \\lor (B \\land C)$”中的“合取范式”实为“析取范式”之印刷笔误。"
    },
    {
      "id": "tbex_ch05_11",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.2节例5.12（P141）",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "主合取范式",
        "主析取范式",
        "等值演算"
      ],
      "question": "求 $A \\land B$ 的主合取范式，求 $A \\to B$ 的主析取范式。",
      "answer": "【解】\n1. 求 $A \\land B$ 的主合取范式：\n$$\\begin{aligned}\nA \\land B &\\Leftrightarrow \\bigl(A \\lor (B \\land \\neg B)\\bigr) \\land \\bigl((A \\land \\neg A) \\lor B\\bigr) \\\\\n&\\Leftrightarrow (A \\lor B) \\land (A \\lor \\neg B) \\land (A \\lor B) \\land (\\neg A \\lor B) \\\\\n&\\Leftrightarrow (A \\lor B) \\land (A \\lor \\neg B) \\land (\\neg A \\lor B)\n\\end{aligned}$$\n2. 求 $A \\to B$ 的主析取范式：\n$$\\begin{aligned}\nA \\to B &\\Leftrightarrow \\neg A \\lor B \\\\\n&\\Leftrightarrow \\bigl(\\neg A \\land (B \\lor \\neg B)\\bigr) \\lor \\bigl((A \\lor \\neg A) \\land B\\bigr) \\\\\n&\\Leftrightarrow (\\neg A \\land B) \\lor (\\neg A \\land \\neg B) \\lor (A \\land B) \\lor (\\neg A \\land B) \\\\\n&\\Leftrightarrow (\\neg A \\land B) \\lor (\\neg A \\land \\neg B) \\lor (A \\land B)\n\\end{aligned}$$",
      "note": ""
    },
    {
      "id": "tbex_ch05_12",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.2节例5.13（P141）",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "主合取范式",
        "主析取范式",
        "极大项",
        "极小项"
      ],
      "question": "设有命题公式 $A = (P \\land Q) \\to (\\neg Q \\land R)$，求 $A$ 的主合取范式与主析取范式（利用主合取范式与主析取范式的互补转换公式）。",
      "answer": "【解】全部 $3$ 个命题变量 $\\{P, Q, R\\}$ 对应的全体极大项之集为：\n$$M_{\\max} = \\{P \\lor Q \\lor R,\\ P \\lor Q \\lor \\neg R,\\ P \\lor \\neg Q \\lor R,\\ P \\lor \\neg Q \\lor \\neg R,\\ \\neg P \\lor Q \\lor R,\\ \\neg P \\lor Q \\lor \\neg R,\\ \\neg P \\lor \\neg Q \\lor R,\\ \\neg P \\lor \\neg Q \\lor \\neg R\\}$$\n对公式 $A$ 作等值演算：\n$$\\begin{aligned}\n(P \\land Q) \\to (\\neg Q \\land R) &\\Leftrightarrow \\neg(P \\land Q) \\lor (\\neg Q \\land R) \\\\\n&\\Leftrightarrow (\\neg P \\lor \\neg Q) \\land (\\neg P \\lor \\neg Q \\lor R) \\\\\n&\\Leftrightarrow \\bigl(\\neg P \\lor \\neg Q \\lor (R \\land \\neg R)\\bigr) \\land (\\neg P \\lor \\neg Q \\lor R) \\\\\n&\\Leftrightarrow (\\neg P \\lor \\neg Q \\lor R) \\land (\\neg P \\lor \\neg Q \\lor \\neg R)\n\\end{aligned}$$\n因此，$A$ 的主合取范式为 $(\\neg P \\lor \\neg Q \\lor R) \\land (\\neg P \\lor \\neg Q \\lor \\neg R)$，即 $A_{\\max} = \\{\\neg P \\lor \\neg Q \\lor R,\\ \\neg P \\lor \\neg Q \\lor \\neg R\\}$，其补集 $A_{\\max}^c$ 包含其余 $6$ 个极大项。根据公式 (5.1) $\\bigvee_{i=1}^n A_i = \\neg\\Bigl(\\bigwedge_{B \\in A_{\\max}^c} B\\Bigr)$，可得 $A$ 的主析取范式为：\n$$(\\neg P \\land \\neg Q \\land \\neg R) \\lor (\\neg P \\land \\neg Q \\land R) \\lor (\\neg P \\land Q \\land \\neg R) \\lor (\\neg P \\land Q \\land R) \\lor (P \\land \\neg Q \\land \\neg R) \\lor (P \\land \\neg Q \\land R)$$",
      "note": ""
    },
    {
      "id": "tbex_ch05_13",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.2节例5.14（P142）",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "真值表法",
        "主析取范式",
        "主合取范式"
      ],
      "question": "设有命题公式 $A = P \\leftrightarrow Q$，利用真值表法求 $A$ 的主析取范式和主合取范式。",
      "answer": "【解】列出 $A = P \\leftrightarrow Q$ 的真值表（见原书图5.3）：$(0,0)\\mapsto 1,\\ (0,1)\\mapsto 0,\\ (1,0)\\mapsto 0,\\ (1,1)\\mapsto 1$。\n从真值表易得：\n- $A$ 的主析取范式为 $(P \\land Q) \\lor (\\neg P \\land \\neg Q)$；\n- $A$ 的主合取范式为 $\\neg\\bigl((\\neg P \\land Q) \\lor (P \\land \\neg Q)\\bigr) \\Leftrightarrow (P \\lor \\neg Q) \\land (\\neg P \\lor Q)$。",
      "note": ""
    },
    {
      "id": "tbex_ch05_14",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.2节例5.15（P142-143）",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "前束范式",
        "量词换名",
        "量词辖域扩张"
      ],
      "question": "求如下谓词公式的前束范式：\n$$\\forall x P(x, y) \\to \\bigl(\\forall x Q(x) \\to \\exists y P(y, z)\\bigr)$$",
      "answer": "【解】先对同名约束变量与自由变量进行换名，再利用量词提取等价式依次将量词移到公式最前端，最后将母式化为析取范式：\n$$\\begin{aligned}\n&\\forall x P(x, y) \\to \\bigl(\\forall x Q(x) \\to \\exists y P(y, z)\\bigr) \\\\\n&\\Leftrightarrow \\forall x P(x, u) \\to \\bigl(\\forall v Q(v) \\to \\exists y P(y, z)\\bigr) \\\\\n&\\Leftrightarrow \\forall x P(x, u) \\to \\exists v \\exists y\\bigl(Q(v) \\to P(y, z)\\bigr) \\\\\n&\\Leftrightarrow \\exists x \\exists v \\exists y\\bigl(P(x, u) \\to (Q(v) \\to P(y, z))\\bigr) \\\\\n&\\Leftrightarrow \\exists x \\exists v \\exists y\\bigl(\\neg P(x, u) \\lor \\neg Q(v) \\lor P(y, z)\\bigr)\n\\end{aligned}$$\n（注：若严格保持自由变量 $y$ 名称不变，可将内层约束变量 $\\exists y$ 换名为 $\\exists w$，得 $\\exists x \\exists v \\exists w(\\neg P(x, y) \\lor \\neg Q(v) \\lor P(w, z))$。）",
      "note": "注意易错点：严格按照约束变量换名规则，不应直接修改自由变量 $y$ 的名字，推荐改内层约束变量 $\\exists y$ 为 $\\exists w$。"
    },
    {
      "id": "tbex_ch05_15",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节定理5.15（T1）（P143-144）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T1自含",
        "公理A1与A2"
      ],
      "question": "在命题演算形式系统 PC 中证明定理 $T_1$（自含）：$\\vdash A \\to A$。",
      "answer": "【分析】将 $A_1: A \\to (B \\to A)$ 中的前件下沉可得 $(A \\to B) \\to (A \\to A)$，令 $B = B \\to A$ 代入上式即可消去中间前件。\n【证明】证明序列如下：\n(1) $(A \\to ((B \\to A) \\to A)) \\to ((A \\to (B \\to A)) \\to (A \\to A))$。 $\\quad A_2$\n(2) $A \\to ((B \\to A) \\to A)$。 $\\quad A_1$\n(3) $(A \\to (B \\to A)) \\to (A \\to A)$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $A \\to (B \\to A)$。 $\\quad A_1$\n(5) $A \\to A$。 $\\quad (3)+(4)\\mathrm{rmp}$",
      "note": "PC 公理：$A_1: A\\to(B\\to A)$（肯定后件）；$A_2: (A\\to(B\\to C))\\to((A\\to B)\\to(A\\to C))$（前件下沉）；$A_3: (\\neg A\\to\\neg B)\\to(B\\to A)$（前后反转）。推理规则：分离规则 rmp（$A, A\\to B \\vdash B$）。"
    },
    {
      "id": "tbex_ch05_16",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节定理5.16（T2）（P144）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T2前件引入",
        "公理A1"
      ],
      "question": "在 PC 中证明定理 $T_2$（前件引入）：如果 $\\vdash A$，则 $\\vdash B \\to A$。",
      "answer": "【证明】证明序列如下：\n(1) $A \\to (B \\to A)$。 $\\quad A_1$\n(2) $A$。 $\\quad \\text{已知}$\n(3) $B \\to A$。 $\\quad (1)+(2)\\mathrm{rmp}$",
      "note": "原书 P144 标题将本定理误印为 $(T_1)$，实为 $(T_2)$（后文均按 $T_2$ 引用）。"
    },
    {
      "id": "tbex_ch05_17",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节定理5.17（T3）（P144）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T3否定前件",
        "公理A3"
      ],
      "question": "在 PC 中证明定理 $T_3$（否定前件）：$\\vdash \\neg A \\to (A \\to B)$。",
      "answer": "【分析】由公理 $A_3: (\\neg B \\to \\neg A) \\to (A \\to B)$，利用定理 $T_2$ 引入前件 $\\neg A$，再利用 $A_2$ 将 $\\neg A$ 下沉即可。\n【证明】证明序列如下：\n(1) $(\\neg B \\to \\neg A) \\to (A \\to B)$。 $\\quad A_3$\n(2) $\\neg A \\to ((\\neg B \\to \\neg A) \\to (A \\to B))$。 $\\quad (1)+T_2$\n(3) $(\\neg A \\to ((\\neg B \\to \\neg A) \\to (A \\to B))) \\to ((\\neg A \\to (\\neg B \\to \\neg A)) \\to (\\neg A \\to (A \\to B)))$。 $\\quad A_2$\n(4) $(\\neg A \\to (\\neg B \\to \\neg A)) \\to (\\neg A \\to (A \\to B))$。 $\\quad (2)+(3)\\mathrm{rmp}$\n(5) $\\neg A \\to (\\neg B \\to \\neg A)$。 $\\quad A_1$\n(6) $\\neg A \\to (A \\to B)$。 $\\quad (4)+(5)\\mathrm{rmp}$",
      "note": "勘误：原书 P144 标题误印为 $(T_1)$，实为 $(T_3)$；第(6)步原书误印为 `(4)+(4)rmp`，实际应为 `(4)+(5)rmp`。"
    },
    {
      "id": "tbex_ch05_18",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节定理5.18（T4）（P144-145）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T4双重否定",
        "公理A3"
      ],
      "question": "在 PC 中证明定理 $T_4$（双重否定）：$\\neg\\neg A \\vdash A$。",
      "answer": "【分析】在前提 $\\neg\\neg A$ 下，欲证 $A$ 只需先证 $\\neg\\neg A \\to A$；由 $A_3$ 只需证 $\\neg A \\to \\neg\\neg\\neg A$，再由 $A_3$ 只需证 $\\neg\\neg\\neg\\neg A \\to \\neg\\neg A$，由前提 $\\neg\\neg A$ 与 $A_1$ 立得。\n【证明】证明序列如下：\n(1) $\\neg\\neg A$。 $\\quad \\text{前提}$\n(2) $\\neg\\neg A \\to (\\neg\\neg\\neg\\neg A \\to \\neg\\neg A)$。 $\\quad A_1$\n(3) $\\neg\\neg\\neg\\neg A \\to \\neg\\neg A$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $(\\neg\\neg\\neg\\neg A \\to \\neg\\neg A) \\to (\\neg A \\to \\neg\\neg\\neg A)$。 $\\quad A_3$\n(5) $\\neg A \\to \\neg\\neg\\neg A$。 $\\quad (3)+(4)\\mathrm{rmp}$\n(6) $(\\neg A \\to \\neg\\neg\\neg A) \\to (\\neg\\neg A \\to A)$。 $\\quad A_3$\n(7) $\\neg\\neg A \\to A$。 $\\quad (5)+(6)\\mathrm{rmp}$\n(8) $A$。 $\\quad (1)+(7)\\mathrm{rmp}$",
      "note": "勘误：原书 P144 标题误印为 $(T_1)$，实为 $(T_4)$；第(7)步原书印作 `(4)+(6)rmp`，实际应为 `(5)+(6)rmp`。"
    },
    {
      "id": "tbex_ch05_19",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节定理5.19（T5）（P145）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T5前件定理",
        "前件引入"
      ],
      "question": "在 PC 中证明定理 $T_5$（前件定理）：$\\vdash (B \\to C) \\to ((A \\to B) \\to (A \\to C))$。",
      "answer": "【分析】将 $A_2: (A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))$ 利用 $T_2$ 引入前件 $B \\to C$，再用 $A_2$ 下沉并结合 $A_1$ 即可。\n【证明】证明序列如下：\n(1) $(A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))$。 $\\quad A_2$\n(2) $(B \\to C) \\to ((A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C)))$。 $\\quad T_2$\n(3) $((B \\to C) \\to ((A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C)))) \\to (((B \\to C) \\to (A \\to (B \\to C))) \\to ((B \\to C) \\to ((A \\to B) \\to (A \\to C))))$。 $\\quad A_2$\n(4) $((B \\to C) \\to (A \\to (B \\to C))) \\to ((B \\to C) \\to ((A \\to B) \\to (A \\to C)))$。 $\\quad (2)+(3)\\mathrm{rmp}$\n(5) $(B \\to C) \\to (A \\to (B \\to C))$。 $\\quad A_1$\n(6) $(B \\to C) \\to ((A \\to B) \\to (A \\to C))$。 $\\quad (4)+(5)\\mathrm{rmp}$",
      "note": "勘误：第(6)步原书误印为 `(4)+(4)rmp`，实际应为 `(4)+(5)rmp`。"
    },
    {
      "id": "tbex_ch05_20",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节定理5.20（T6）（P145-146）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T6前件置换",
        "前件下沉"
      ],
      "question": "在 PC 中证明定理 $T_6$（前件置换）：$\\vdash (A \\to (B \\to C)) \\to (B \\to (A \\to C))$。",
      "answer": "【证明】证明序列如下：\n(1) $(A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))$。 $\\quad A_2$\n(2) $((A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))) \\to (((A \\to (B \\to C)) \\to (A \\to B)) \\to ((A \\to (B \\to C)) \\to (A \\to C)))$。 $\\quad A_2$\n(3) $((A \\to (B \\to C)) \\to (A \\to B)) \\to ((A \\to (B \\to C)) \\to (A \\to C))$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $(A \\to B) \\to (((A \\to (B \\to C)) \\to (A \\to B)) \\to ((A \\to (B \\to C)) \\to (A \\to C)))$。 $\\quad T_2$\n(5) $((A \\to B) \\to (((A \\to (B \\to C)) \\to (A \\to B)) \\to ((A \\to (B \\to C)) \\to (A \\to C)))) \\to (((A \\to B) \\to ((A \\to (B \\to C)) \\to (A \\to B))) \\to ((A \\to B) \\to ((A \\to (B \\to C)) \\to (A \\to C))))$。 $\\quad A_2$\n(6) $((A \\to B) \\to ((A \\to (B \\to C)) \\to (A \\to B))) \\to ((A \\to B) \\to ((A \\to (B \\to C)) \\to (A \\to C)))$。 $\\quad (4)+(5)\\mathrm{rmp}$\n(7) $(A \\to B) \\to ((A \\to (B \\to C)) \\to (A \\to B))$。 $\\quad A_1$\n(8) $(A \\to B) \\to ((A \\to (B \\to C)) \\to (A \\to C))$。 $\\quad (6)+(7)\\mathrm{rmp}$\n(9) $B \\to ((A \\to B) \\to ((A \\to (B \\to C)) \\to (A \\to C)))$。 $\\quad T_2$\n(10) $(B \\to ((A \\to B) \\to ((A \\to (B \\to C)) \\to (A \\to C)))) \\to ((B \\to (A \\to B)) \\to (B \\to ((A \\to (B \\to C)) \\to (A \\to C))))$。 $\\quad A_2$\n(11) $(B \\to (A \\to B)) \\to (B \\to ((A \\to (B \\to C)) \\to (A \\to C)))$。 $\\quad (9)+(10)\\mathrm{rmp}$\n(12) $B \\to (A \\to B)$。 $\\quad A_1$\n(13) $B \\to ((A \\to (B \\to C)) \\to (A \\to C))$。 $\\quad (11)+(12)\\mathrm{rmp}$\n(14) $(B \\to ((A \\to (B \\to C)) \\to (A \\to C))) \\to ((B \\to (A \\to (B \\to C))) \\to (B \\to (A \\to C)))$。 $\\quad A_2$\n(15) $(B \\to (A \\to (B \\to C))) \\to (B \\to (A \\to C))$。 $\\quad (13)+(14)\\mathrm{rmp}$\n(16) $(A \\to (B \\to C)) \\to ((B \\to (A \\to (B \\to C))) \\to (B \\to (A \\to C)))$。 $\\quad T_2$\n(17) $((A \\to (B \\to C)) \\to ((B \\to (A \\to (B \\to C))) \\to (B \\to (A \\to C)))) \\to (((A \\to (B \\to C)) \\to (B \\to (A \\to (B \\to C)))) \\to ((A \\to (B \\to C)) \\to (B \\to (A \\to C))))$。 $\\quad A_2$\n(18) $((A \\to (B \\to C)) \\to (B \\to (A \\to (B \\to C)))) \\to ((A \\to (B \\to C)) \\to (B \\to (A \\to C)))$。 $\\quad (16)+(17)\\mathrm{rmp}$\n(19) $(A \\to (B \\to C)) \\to (B \\to (A \\to (B \\to C)))$。 $\\quad A_1$\n(20) $(A \\to (B \\to C)) \\to (B \\to (A \\to C))$。 $\\quad (18)+(19)\\mathrm{rmp}$",
      "note": "勘误：第(6)步原书误印为 `(4)+(4)rmp`，实际应为 `(4)+(5)rmp`。"
    },
    {
      "id": "tbex_ch05_21",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节例5.16（T3'）（P146）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T3'否定前件",
        "T6前件置换"
      ],
      "question": "在 PC 中证明例5.16（$T_{3'}$，否定前件）：$\\vdash A \\to (\\neg A \\to B)$。",
      "answer": "【证明】证明序列如下：\n(1) $(\\neg A \\to (A \\to B)) \\to (A \\to (\\neg A \\to B))$。 $\\quad T_6$\n(2) $\\neg A \\to (A \\to B)$。 $\\quad T_3$\n(3) $A \\to (\\neg A \\to B)$。 $\\quad (1)+(2)\\mathrm{rmp}$",
      "note": ""
    },
    {
      "id": "tbex_ch05_22",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节定理5.21（T7）（P146-147）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T7后件定理",
        "传递定理"
      ],
      "question": "在 PC 中证明定理 $T_7$（后件定理/传递定理）：$\\vdash (A \\to B) \\to ((B \\to C) \\to (A \\to C))$。",
      "answer": "【证明方法一】证明序列如下：\n(1) $((B \\to C) \\to ((A \\to B) \\to (A \\to C))) \\to ((A \\to B) \\to ((B \\to C) \\to (A \\to C)))$。 $\\quad T_6$\n(2) $(B \\to C) \\to ((A \\to B) \\to (A \\to C))$。 $\\quad T_5$\n(3) $(A \\to B) \\to ((B \\to C) \\to (A \\to C))$。 $\\quad (1)+(2)\\mathrm{rmp}$\n\n【证明方法二】证明序列如下：\n(1) $(B \\to C) \\to ((A \\to B) \\to (A \\to C))$。 $\\quad T_5$\n(2) $((B \\to C) \\to ((A \\to B) \\to (A \\to C))) \\to (((B \\to C) \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C)))$。 $\\quad A_2$\n(3) $((B \\to C) \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C))$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $(A \\to B) \\to (((B \\to C) \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C)))$。 $\\quad T_2$\n(5) $((A \\to B) \\to (((B \\to C) \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C)))) \\to (((A \\to B) \\to ((B \\to C) \\to (A \\to B))) \\to ((A \\to B) \\to ((B \\to C) \\to (A \\to C))))$。 $\\quad A_2$\n(6) $((A \\to B) \\to ((B \\to C) \\to (A \\to B))) \\to ((A \\to B) \\to ((B \\to C) \\to (A \\to C)))$。 $\\quad (4)+(5)\\mathrm{rmp}$\n(7) $(A \\to B) \\to ((B \\to C) \\to (A \\to B))$。 $\\quad A_1$\n(8) $(A \\to B) \\to ((B \\to C) \\to (A \\to C))$。 $\\quad (6)+(7)\\mathrm{rmp}$",
      "note": "勘误：证明方法二第(6)步原书 P146 误印为 `(4)+(4)rmp`，实际应为 `(4)+(5)rmp`。"
    },
    {
      "id": "tbex_ch05_23",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节例5.17（P147）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T1自含",
        "T6前件置换"
      ],
      "question": "在 PC 中证明：$\\vdash (A \\to (A \\to B)) \\to (A \\to B)$。",
      "answer": "【分析】按照 $A_2$，欲证 $(A \\to (A \\to B)) \\to (A \\to B)$，只需证 $A \\to ((A \\to B) \\to B)$，根据 $T_6$，只需证 $(A \\to B) \\to (A \\to B)$，此式是 $T_1$ 显然成立。\n【证明】证明序列如下：\n(1) $(A \\to B) \\to (A \\to B)$。 $\\quad T_1$\n(2) $((A \\to B) \\to (A \\to B)) \\to (A \\to ((A \\to B) \\to B))$。 $\\quad T_6$\n(3) $A \\to ((A \\to B) \\to B)$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $(A \\to ((A \\to B) \\to B)) \\to ((A \\to (A \\to B)) \\to (A \\to B))$。 $\\quad A_2$\n(5) $(A \\to (A \\to B)) \\to (A \\to B)$。 $\\quad (3)+(4)\\mathrm{rmp}$",
      "note": ""
    },
    {
      "id": "tbex_ch05_24",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节例5.18（P147-148）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T5前件定理",
        "T6前件置换",
        "T7后件定理"
      ],
      "question": "在 PC 中证明：$\\vdash ((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))$。",
      "answer": "【证明方法一】证明序列如下：\n(1) $(B \\to (A \\to B)) \\to (((A \\to B) \\to (A \\to C)) \\to (B \\to (A \\to C)))$。 $\\quad T_7$\n(2) $B \\to (A \\to B)$。 $\\quad A_1$\n(3) $((A \\to B) \\to (A \\to C)) \\to (B \\to (A \\to C))$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $(B \\to (A \\to C)) \\to (A \\to (B \\to C))$。 $\\quad T_6$\n(5) $(((A \\to B) \\to (A \\to C)) \\to (B \\to (A \\to C))) \\to (((B \\to (A \\to C)) \\to (A \\to (B \\to C))) \\to (((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))))$。 $\\quad T_7$\n(6) $((B \\to (A \\to C)) \\to (A \\to (B \\to C))) \\to (((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C)))$。 $\\quad (3)+(5)\\mathrm{rmp}$\n(7) $((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))$。 $\\quad (4)+(6)\\mathrm{rmp}$\n\n【证明方法二】证明序列如下：\n(1) $B \\to (A \\to B)$。 $\\quad A_1$\n(2) $(B \\to (A \\to B)) \\to (((A \\to B) \\to C) \\to (B \\to C))$。 $\\quad T_7$\n(3) $((A \\to B) \\to C) \\to (B \\to C)$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $(((A \\to B) \\to C) \\to (B \\to C)) \\to ((A \\to ((A \\to B) \\to C)) \\to (A \\to (B \\to C)))$。 $\\quad T_5$\n(5) $(A \\to ((A \\to B) \\to C)) \\to (A \\to (B \\to C))$。 $\\quad (3)+(4)\\mathrm{rmp}$\n(6) $((A \\to B) \\to (A \\to C)) \\to (A \\to ((A \\to B) \\to C))$。 $\\quad T_6$\n(7) $(((A \\to B) \\to (A \\to C)) \\to (A \\to ((A \\to B) \\to C))) \\to (((A \\to ((A \\to B) \\to C)) \\to (A \\to (B \\to C))) \\to (((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))))$。 $\\quad T_7$\n(8) $((A \\to ((A \\to B) \\to C)) \\to (A \\to (B \\to C))) \\to (((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C)))$。 $\\quad (6)+(7)\\mathrm{rmp}$\n(9) $((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))$。 $\\quad (5)+(8)\\mathrm{rmp}$",
      "note": "勘误：方法一第(6)步原书 P147 误印为 `(3)+(4)rmp`，实际应为 `(3)+(5)rmp`；方法二第(9)步原书 P148 误印为 `(4)+(8)rmp`，实际应为 `(5)+(8)rmp`。"
    },
    {
      "id": "tbex_ch05_25",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节定理5.22（T8）（P148）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T8矛盾式肯定后件",
        "公理A3"
      ],
      "question": "在 PC 中证明定理 $T_8$（矛盾式肯定后件）：$\\vdash (\\neg A \\to A) \\to A$。",
      "answer": "【分析】根据反转公理 $A_3$，只需证 $\\neg A \\to \\neg(\\neg A \\to A)$；将 $A_2$ 施加于 $T_3$ 得 $(\\neg A \\to (A \\to B)) \\to ((\\neg A \\to A) \\to (\\neg A \\to B))$，令 $B = \\neg(\\neg A \\to A)$ 代入上式，再用 $A_3$ 反转即可。\n【证明】证明序列如下：\n(1) $\\neg A \\to (A \\to \\neg(\\neg A \\to A))$。 $\\quad T_3$\n(2) $(\\neg A \\to (A \\to \\neg(\\neg A \\to A))) \\to ((\\neg A \\to A) \\to (\\neg A \\to \\neg(\\neg A \\to A)))$。 $\\quad A_2$\n(3) $(\\neg A \\to A) \\to (\\neg A \\to \\neg(\\neg A \\to A))$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $(\\neg A \\to \\neg(\\neg A \\to A)) \\to ((\\neg A \\to A) \\to A)$。 $\\quad A_3$\n(5) $((\\neg A \\to A) \\to (\\neg A \\to \\neg(\\neg A \\to A))) \\to (((\\neg A \\to \\neg(\\neg A \\to A)) \\to ((\\neg A \\to A) \\to A)) \\to ((\\neg A \\to A) \\to ((\\neg A \\to A) \\to A)))$。 $\\quad T_7$\n(6) $((\\neg A \\to \\neg(\\neg A \\to A)) \\to ((\\neg A \\to A) \\to A)) \\to ((\\neg A \\to A) \\to ((\\neg A \\to A) \\to A))$。 $\\quad (3)+(5)\\mathrm{rmp}$\n(7) $(\\neg A \\to A) \\to ((\\neg A \\to A) \\to A)$。 $\\quad (4)+(6)\\mathrm{rmp}$\n(8) $((\\neg A \\to A) \\to ((\\neg A \\to A) \\to A)) \\to (((\\neg A \\to A) \\to (\\neg A \\to A)) \\to ((\\neg A \\to A) \\to A))$。 $\\quad A_2$\n(9) $((\\neg A \\to A) \\to (\\neg A \\to A)) \\to ((\\neg A \\to A) \\to A)$。 $\\quad (7)+(8)\\mathrm{rmp}$\n(10) $(\\neg A \\to A) \\to (\\neg A \\to A)$。 $\\quad T_1$\n(11) $(\\neg A \\to A) \\to A$。 $\\quad (9)+(10)\\mathrm{rmp}$",
      "note": "勘误：原书 P148 标题误印为 $(T_1)$，实为 $(T_8)$；第(6)步原书误印为 `(3)+(4)rmp`，实际应为 `(3)+(5)rmp`。"
    },
    {
      "id": "tbex_ch05_26",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节定理5.23（T9）（P148）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T9双重否定",
        "T8"
      ],
      "question": "在 PC 中证明定理 $T_9$（双重否定）：$\\vdash \\neg\\neg A \\to A$。",
      "answer": "【分析】将结论与 $T_8$ 对比，$T_8$ 引入 $\\neg\\neg A$ 即可。\n【证明】证明序列如下：\n(1) $(\\neg A \\to A) \\to A$。 $\\quad T_8$\n(2) $\\neg\\neg A \\to ((\\neg A \\to A) \\to A)$。 $\\quad T_2$\n(3) $(\\neg\\neg A \\to ((\\neg A \\to A) \\to A)) \\to ((\\neg\\neg A \\to (\\neg A \\to A)) \\to (\\neg\\neg A \\to A))$。 $\\quad A_2$\n(4) $(\\neg\\neg A \\to (\\neg A \\to A)) \\to (\\neg\\neg A \\to A)$。 $\\quad (2)+(3)\\mathrm{rmp}$\n(5) $\\neg\\neg A \\to (\\neg A \\to A)$。 $\\quad T_3$\n(6) $\\neg\\neg A \\to A$。 $\\quad (4)+(5)\\mathrm{rmp}$",
      "note": "勘误：第(6)步原书 P148 误印为 `(4)+(4)rmp`，实际应为 `(4)+(5)rmp`。"
    },
    {
      "id": "tbex_ch05_27",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节定理5.24（T10）（P148）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T10双重否定",
        "公理A3"
      ],
      "question": "在 PC 中证明定理 $T_{10}$（双重否定）：$\\vdash A \\to \\neg\\neg A$。",
      "answer": "【证明】证明序列如下：\n(1) $(\\neg\\neg\\neg A \\to \\neg A) \\to (A \\to \\neg\\neg A)$。 $\\quad A_3$\n(2) $\\neg\\neg\\neg A \\to \\neg A$。 $\\quad T_9$\n(3) $A \\to \\neg\\neg A$。 $\\quad (1)+(2)\\mathrm{rmp}$",
      "note": ""
    },
    {
      "id": "tbex_ch05_28",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节例5.19（T8'）（P148-149）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T8'矛盾式否定前件",
        "T8",
        "T9"
      ],
      "question": "在 PC 中证明例5.19（$T_{8'}$，矛盾式否定前件）：$\\vdash (A \\to \\neg A) \\to \\neg A$。",
      "answer": "【分析】根据 $T_8$ 可得 $(\\neg\\neg A \\to \\neg A) \\to \\neg A$，欲证 $(A \\to \\neg A) \\to \\neg A$，只需证 $((\\neg\\neg A \\to \\neg A) \\to \\neg A) \\to ((A \\to \\neg A) \\to \\neg A)$，根据后件定理只需证 $(A \\to \\neg A) \\to (\\neg\\neg A \\to \\neg A)$，再由后件定理只需证 $\\neg\\neg A \\to A$，此式是 $T_9$，显然成立。\n【证明】证明序列如下：\n(1) $\\neg\\neg A \\to A$。 $\\quad T_9$\n(2) $(\\neg\\neg A \\to A) \\to ((A \\to \\neg A) \\to (\\neg\\neg A \\to \\neg A))$。 $\\quad T_7$\n(3) $(A \\to \\neg A) \\to (\\neg\\neg A \\to \\neg A)$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $((A \\to \\neg A) \\to (\\neg\\neg A \\to \\neg A)) \\to (((\\neg\\neg A \\to \\neg A) \\to \\neg A) \\to ((A \\to \\neg A) \\to \\neg A))$。 $\\quad T_7$\n(5) $((\\neg\\neg A \\to \\neg A) \\to \\neg A) \\to ((A \\to \\neg A) \\to \\neg A)$。 $\\quad (3)+(4)\\mathrm{rmp}$\n(6) $(\\neg\\neg A \\to \\neg A) \\to \\neg A$。 $\\quad T_8$\n(7) $(A \\to \\neg A) \\to \\neg A$。 $\\quad (5)+(6)\\mathrm{rmp}$",
      "note": "勘误：第(7)步原书 P149 误印为 `(4)+(6)rmp`，实际应为 `(5)+(6)rmp`。"
    },
    {
      "id": "tbex_ch05_29",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节定理5.25（T11）（P149）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T11反转",
        "公理A3"
      ],
      "question": "在 PC 中证明定理 $T_{11}$（反转）：$\\vdash (A \\to \\neg B) \\to (B \\to \\neg A)$。",
      "answer": "【分析】根据 $A_3$ 可得 $(\\neg\\neg A \\to \\neg B) \\to (B \\to \\neg A)$，根据 $T_7$ 只需证 $(A \\to \\neg B) \\to (\\neg\\neg A \\to \\neg B)$，再根据后件定理只需证 $\\neg\\neg A \\to A$，此式是 $T_9$，显然成立。\n【证明】（依据上述分析补全证明序列）\n(1) $\\neg\\neg A \\to A$。 $\\quad T_9$\n(2) $(\\neg\\neg A \\to A) \\to ((A \\to \\neg B) \\to (\\neg\\neg A \\to \\neg B))$。 $\\quad T_7$\n(3) $(A \\to \\neg B) \\to (\\neg\\neg A \\to \\neg B)$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $(\\neg\\neg A \\to \\neg B) \\to (B \\to \\neg A)$。 $\\quad A_3$\n(5) $((A \\to \\neg B) \\to (\\neg\\neg A \\to \\neg B)) \\to (((\\neg\\neg A \\to \\neg B) \\to (B \\to \\neg A)) \\to ((A \\to \\neg B) \\to (B \\to \\neg A)))$。 $\\quad T_7$\n(6) $((\\neg\\neg A \\to \\neg B) \\to (B \\to \\neg A)) \\to ((A \\to \\neg B) \\to (B \\to \\neg A))$。 $\\quad (3)+(5)\\mathrm{rmp}$\n(7) $(A \\to \\neg B) \\to (B \\to \\neg A)$。 $\\quad (4)+(6)\\mathrm{rmp}$",
      "note": "原书 P149 给出完整【分析】，此处保留原文分析并按该思路补全标准 7 步证明序列。"
    },
    {
      "id": "tbex_ch05_30",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节定理5.26（T12）（P149）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T12反转",
        "T7",
        "T9",
        "T10"
      ],
      "question": "在 PC 中证明定理 $T_{12}$（反转）：$\\vdash (A \\to B) \\to (\\neg B \\to \\neg A)$。",
      "answer": "【分析】根据 $A_3$ 可得 $(\\neg\\neg A \\to \\neg\\neg B) \\to (\\neg B \\to \\neg A)$，根据 $T_7$ 只需证 $(A \\to B) \\to (\\neg\\neg A \\to \\neg\\neg B)$；由 $T_{10}: B \\to \\neg\\neg B$ 可得 $(\\neg\\neg A \\to B) \\to (\\neg\\neg A \\to \\neg\\neg B)$，因此只需证 $(A \\to B) \\to (\\neg\\neg A \\to B)$，根据后件定理只需证 $\\neg\\neg A \\to A$，此式是 $T_9$，显然成立。\n【证明】证明序列如下：\n(1) $(\\neg\\neg A \\to A) \\to ((A \\to B) \\to (\\neg\\neg A \\to B))$。 $\\quad T_7$\n(2) $\\neg\\neg A \\to A$。 $\\quad T_9$\n(3) $(A \\to B) \\to (\\neg\\neg A \\to B)$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $B \\to \\neg\\neg B$。 $\\quad T_{10}$\n(5) $(B \\to \\neg\\neg B) \\to ((\\neg\\neg A \\to B) \\to (\\neg\\neg A \\to \\neg\\neg B))$。 $\\quad T_5$\n(6) $(\\neg\\neg A \\to B) \\to (\\neg\\neg A \\to \\neg\\neg B)$。 $\\quad (4)+(5)\\mathrm{rmp}$\n(7) $(A \\to B) \\to (\\neg\\neg A \\to \\neg\\neg B)$。 $\\quad (3)+(6)T_7\\mathrm{rmp}$\n(8) $(\\neg\\neg A \\to \\neg\\neg B) \\to (\\neg B \\to \\neg A)$。 $\\quad A_3$\n(9) $(A \\to B) \\to (\\neg B \\to \\neg A)$。 $\\quad (7)+(8)T_7\\mathrm{rmp}$",
      "note": "勘误：第(6)步原书 P149 误印为 `(4)+(4)rmp`，实际应为 `(4)+(5)rmp`；第(7)步原书误印为 `(4)+(4)T_7rmp`，实际应为 `(3)+(6)T_7rmp`。"
    },
    {
      "id": "tbex_ch05_31",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节定理5.27（T13）（P149）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T13反转",
        "公理A3"
      ],
      "question": "在 PC 中证明定理 $T_{13}$（反转）：$\\vdash (\\neg A \\to B) \\to (\\neg B \\to A)$。",
      "answer": "【分析】根据 $A_3$ 可得 $(\\neg A \\to \\neg\\neg B) \\to (\\neg B \\to A)$，根据 $T_7$ 只需证 $(\\neg A \\to B) \\to (\\neg A \\to \\neg\\neg B)$，根据前件定理 $T_5$ 只需证 $B \\to \\neg\\neg B$，此式是 $T_{10}$，显然成立。\n【证明】（依据上述分析补全证明序列）\n(1) $B \\to \\neg\\neg B$。 $\\quad T_{10}$\n(2) $(B \\to \\neg\\neg B) \\to ((\\neg A \\to B) \\to (\\neg A \\to \\neg\\neg B))$。 $\\quad T_5$\n(3) $(\\neg A \\to B) \\to (\\neg A \\to \\neg\\neg B)$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $(\\neg A \\to \\neg\\neg B) \\to (\\neg B \\to A)$。 $\\quad A_3$\n(5) $(\\neg A \\to B) \\to (\\neg B \\to A)$。 $\\quad (3)+(4)T_7\\mathrm{rmp}$",
      "note": "原书 P149 给出完整【分析】，此处保留原文分析并补全标准 5 步证明序列。"
    },
    {
      "id": "tbex_ch05_32",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节定理5.28（T14）（P149-150）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T14前件合并",
        "T6",
        "T7",
        "T12"
      ],
      "question": "在 PC 中证明定理 $T_{14}$（前件合并）：$\\vdash (A \\to C) \\to ((B \\to C) \\to ((\\neg A \\to B) \\to C))$。",
      "answer": "【分析】考虑采用反转使用前件定理。先通过前件置换将 $A \\to C$ 和 $B \\to C$ 置换，再将 $B \\to C$ 反转后置换回去只需证 $(A \\to C) \\to ((\\neg C \\to \\neg B) \\to ((\\neg A \\to B) \\to C))$，再利用反转和引入只需证 $(\\neg C \\to \\neg A) \\to ((\\neg C \\to \\neg B) \\to (\\neg C \\to \\neg(\\neg A \\to B)))$，再反转只需证 $\\neg A \\to ((\\neg A \\to B) \\to B)$，利用前件置换只需证 $(\\neg A \\to B) \\to (\\neg A \\to B)$，此式是 $T_1$，显然成立。\n【证明】证明序列如下：\n(1) $(\\neg A \\to B) \\to (\\neg A \\to B)$。 $\\quad T_1$\n(2) $\\neg A \\to ((\\neg A \\to B) \\to B)$。 $\\quad (1)+T_6$\n(3) $((\\neg A \\to B) \\to B) \\to (\\neg B \\to \\neg(\\neg A \\to B))$。 $\\quad T_{12}$\n(4) $\\neg A \\to (\\neg B \\to \\neg(\\neg A \\to B))$。 $\\quad (2)+(3)T_7\\mathrm{rmp}$\n(5) $(\\neg C \\to \\neg A) \\to (\\neg C \\to (\\neg B \\to \\neg(\\neg A \\to B)))$。 $\\quad (4)+T_5$\n(6) $(\\neg C \\to (\\neg B \\to \\neg(\\neg A \\to B))) \\to ((\\neg C \\to \\neg B) \\to (\\neg C \\to \\neg(\\neg A \\to B)))$。 $\\quad A_2$\n(7) $(\\neg C \\to \\neg A) \\to ((\\neg C \\to \\neg B) \\to (\\neg C \\to \\neg(\\neg A \\to B)))$。 $\\quad (5)+(6)T_7\\mathrm{rmp}$\n(8) $(\\neg C \\to \\neg(\\neg A \\to B)) \\to ((\\neg A \\to B) \\to C)$。 $\\quad A_3$\n(9) $(\\neg C \\to \\neg B) \\to ((\\neg C \\to \\neg(\\neg A \\to B)) \\to ((\\neg A \\to B) \\to C))$。 $\\quad T_2$\n(10) $((\\neg C \\to \\neg B) \\to ((\\neg C \\to \\neg(\\neg A \\to B)) \\to ((\\neg A \\to B) \\to C))) \\to (((\\neg C \\to \\neg B) \\to (\\neg C \\to \\neg(\\neg A \\to B))) \\to ((\\neg C \\to \\neg B) \\to ((\\neg A \\to B) \\to C)))$。 $\\quad A_2$\n(11) $((\\neg C \\to \\neg B) \\to (\\neg C \\to \\neg(\\neg A \\to B))) \\to ((\\neg C \\to \\neg B) \\to ((\\neg A \\to B) \\to C))$。 $\\quad (9)+(10)\\mathrm{rmp}$\n(12) $(\\neg C \\to \\neg A) \\to ((\\neg C \\to \\neg B) \\to ((\\neg A \\to B) \\to C))$。 $\\quad (7)+(11)T_7\\mathrm{rmp}$\n(13) $(A \\to C) \\to (\\neg C \\to \\neg A)$。 $\\quad T_{12}$\n(14) $(A \\to C) \\to ((\\neg C \\to \\neg B) \\to ((\\neg A \\to B) \\to C))$。 $\\quad (12)+(13)T_7\\mathrm{rmp}$\n(15) $(\\neg C \\to \\neg B) \\to ((A \\to C) \\to ((\\neg A \\to B) \\to C))$。 $\\quad (14)+T_6$\n(16) $(B \\to C) \\to (\\neg C \\to \\neg B)$。 $\\quad T_{12}$\n(17) $(B \\to C) \\to ((A \\to C) \\to ((\\neg A \\to B) \\to C))$。 $\\quad (15)+(16)T_7\\mathrm{rmp}$\n(18) $(A \\to C) \\to ((B \\to C) \\to ((\\neg A \\to B) \\to C))$。 $\\quad (17)+T_6$",
      "note": "勘误：第(7)步原书 P150 误印为 `(4)+(6)T_7rmp`，实际是由(5)和(6)通过 $T_7$ 传递得到，即 `(5)+(6)T_7rmp`。"
    },
    {
      "id": "tbex_ch05_33",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节例5.20（T7'）（P150-151）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T7'",
        "T12",
        "T6",
        "T7"
      ],
      "question": "在 PC 中证明例5.20（$T_{7'}$）：$\\vdash (\\neg C \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C))$。",
      "answer": "【证明】证明序列如下：\n(1) $(A \\to B) \\to (\\neg B \\to \\neg A)$。 $\\quad T_{12}$\n(2) $\\neg C \\to ((A \\to B) \\to (\\neg B \\to \\neg A))$。 $\\quad T_2$\n(3) $(\\neg C \\to ((A \\to B) \\to (\\neg B \\to \\neg A))) \\to ((\\neg C \\to (A \\to B)) \\to (\\neg C \\to (\\neg B \\to \\neg A)))$。 $\\quad A_2$\n(4) $(\\neg C \\to (A \\to B)) \\to (\\neg C \\to (\\neg B \\to \\neg A))$。 $\\quad (2)+(3)\\mathrm{rmp}$\n(5) $(\\neg C \\to (\\neg B \\to \\neg A)) \\to ((\\neg C \\to \\neg B) \\to (\\neg C \\to \\neg A))$。 $\\quad A_2$\n(6) $(\\neg C \\to (A \\to B)) \\to ((\\neg C \\to \\neg B) \\to (\\neg C \\to \\neg A))$。 $\\quad (4)+(5)T_7\\mathrm{rmp}$\n(7) $((\\neg C \\to \\neg B) \\to (\\neg C \\to \\neg A)) \\to (((\\neg C \\to \\neg A) \\to (A \\to C)) \\to ((\\neg C \\to \\neg B) \\to (A \\to C)))$。 $\\quad T_7$\n(8) $(\\neg C \\to (A \\to B)) \\to (((\\neg C \\to \\neg A) \\to (A \\to C)) \\to ((\\neg C \\to \\neg B) \\to (A \\to C)))$。 $\\quad (6)+(7)T_7\\mathrm{rmp}$\n(9) $((\\neg C \\to \\neg A) \\to (A \\to C)) \\to ((\\neg C \\to (A \\to B)) \\to ((\\neg C \\to \\neg B) \\to (A \\to C)))$。 $\\quad (8)+T_6$\n(10) $(\\neg C \\to \\neg A) \\to (A \\to C)$。 $\\quad A_3$\n(11) $(\\neg C \\to (A \\to B)) \\to ((\\neg C \\to \\neg B) \\to (A \\to C))$。 $\\quad (9)+(10)\\mathrm{rmp}$\n(12) $(\\neg C \\to \\neg B) \\to ((\\neg C \\to (A \\to B)) \\to (A \\to C))$。 $\\quad (11)+T_6$\n(13) $(B \\to C) \\to (\\neg C \\to \\neg B)$。 $\\quad T_{12}$\n(14) $(B \\to C) \\to ((\\neg C \\to (A \\to B)) \\to (A \\to C))$。 $\\quad (12)+(13)T_7\\mathrm{rmp}$\n(15) $(\\neg C \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C))$。 $\\quad (14)+T_6$",
      "note": "勘误：第(6)步原书 P150 误印为 `(4)+(4)T_7rmp`，实际应为 `(4)+(5)T_7rmp`。"
    },
    {
      "id": "tbex_ch05_34",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节例5.21（P151）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T7'",
        "T14",
        "T12"
      ],
      "question": "在 PC 中用 $T_{7'}$ 证明 $T_{14}$：$\\vdash (A \\to C) \\to ((B \\to C) \\to ((\\neg A \\to B) \\to C))$。",
      "answer": "【分析】欲证 $(A \\to C) \\to ((B \\to C) \\to ((\\neg A \\to B) \\to C))$，根据 $T_{7'}$ 有 $(\\neg C \\to ((\\neg A \\to B) \\to B)) \\to ((B \\to C) \\to ((\\neg A \\to B) \\to C))$，根据 $T_7$ 只需证 $(A \\to C) \\to (\\neg C \\to ((\\neg A \\to B) \\to B))$，根据 $T_6$ 只需证 $(A \\to C) \\to ((\\neg A \\to B) \\to (\\neg C \\to B))$，根据 $T_{12}$ 只需证 $(\\neg C \\to \\neg A) \\to ((\\neg A \\to B) \\to (\\neg C \\to B))$，此式是 $T_7$，显然成立。",
      "note": ""
    },
    {
      "id": "tbex_ch05_35",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节例5.22（P151）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T14",
        "T7'"
      ],
      "question": "在 PC 中用 $T_{14}$ 证明 $T_{7'}$：$\\vdash (\\neg C \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C))$。",
      "answer": "【分析】欲证 $(\\neg C \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C))$，只须证 $C \\to ((B \\to C) \\to (A \\to C))$ 和 $(A \\to B) \\to ((B \\to C) \\to (A \\to C))$。对于前者又只须证 $(B \\to C) \\to (C \\to (A \\to C))$（由 $A_1$ 与 $T_2$ 成立），后者即是 $T_7$，此两式均显然成立。",
      "note": ""
    },
    {
      "id": "tbex_ch05_36",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节例5.23（Tg）（P151）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "反证法",
        "T14"
      ],
      "question": "在 PC 中证明例5.23（$T_g$，反证法）：$\\vdash (\\neg A \\to B) \\to ((\\neg A \\to \\neg B) \\to A)$。",
      "answer": "【分析】根据 $T_{14}$，只须证 $A \\to ((\\neg A \\to \\neg B) \\to A)$ 和 $B \\to ((\\neg A \\to \\neg B) \\to A)$。前者由 $A_1$ 显然成立；对后者进行前件置换后即为 $(\\neg A \\to \\neg B) \\to (B \\to A)$（$A_3$），亦显然成立。\n【应用】(1) 欲证 $(\\neg A \\to \\neg B) \\to A$，只须证 $\\neg A \\to B$；(2) 欲证 $(\\neg A \\to B) \\to ((\\neg A \\to \\neg B) \\to \\Delta)$，只须证 $A \\to \\Delta$。",
      "note": ""
    },
    {
      "id": "tbex_ch05_37",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节例5.24（Tg'）（P151）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "归谬法",
        "Tg",
        "T9"
      ],
      "question": "在 PC 中证明例5.24（$T_{g'}$，归谬法）：$\\vdash (A \\to B) \\to ((A \\to \\neg B) \\to \\neg A)$。",
      "answer": "【分析】根据 $T_g$ 可得 $(\\neg\\neg A \\to B) \\to ((\\neg\\neg A \\to \\neg B) \\to \\neg A)$。由 $T_9: \\neg\\neg A \\to A$ 可得 $(A \\to B) \\to (\\neg\\neg A \\to B)$；由 $T_9: \\neg\\neg A \\to A$ 还可得 $(A \\to \\neg B) \\to (\\neg\\neg A \\to \\neg B)$，进而可得 $((\\neg\\neg A \\to \\neg B) \\to \\neg A) \\to ((A \\to \\neg B) \\to \\neg A)$，再由 $T_7$ 可得结论成立。\n【应用】(1) 欲证 $(A \\to \\neg B) \\to \\neg A$，只须证 $A \\to B$；(2) 欲证 $(A \\to B) \\to ((A \\to \\neg B) \\to \\Delta)$，只须证 $\\neg A \\to \\Delta$。",
      "note": ""
    },
    {
      "id": "tbex_ch05_38",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节定理5.29（T15）（P151）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T15中间定两边",
        "T5",
        "T7"
      ],
      "question": "在 PC 中证明定理 $T_{15}$（中间定两边）：如果 $\\vdash A \\to B$ 且 $\\vdash C \\to D$，则 $\\vdash (B \\to C) \\to (A \\to D)$。",
      "answer": "【证明】证明序列如下：\n(1) $(A \\to B) \\to ((B \\to C) \\to (A \\to C))$。 $\\quad T_7$\n(2) $A \\to B$。 $\\quad \\text{已知}$\n(3) $(B \\to C) \\to (A \\to C)$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $(C \\to D) \\to ((A \\to C) \\to (A \\to D))$。 $\\quad T_5$\n(5) $C \\to D$。 $\\quad \\text{已知}$\n(6) $(A \\to C) \\to (A \\to D)$。 $\\quad (4)+(5)\\mathrm{rmp}$\n(7) $(B \\to C) \\to (A \\to D)$。 $\\quad (3)+(6)T_7\\mathrm{rmp}$",
      "note": "勘误：第(6)步原书 P151 误印为 `(4)+(4)rmp`，实际应为 `(4)+(5)rmp`。"
    },
    {
      "id": "tbex_ch05_39",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节定理5.30（P151-152）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC演绎定理",
        "数学归纳法",
        "形式证明"
      ],
      "question": "证明 PC 的演绎定理（定理5.30）：对于 PC 中的任一个公式集 $\\Gamma$ 和公式 $A, B$，$\\Gamma \\cup \\{A\\} \\vdash B$（简记为 $\\Gamma; A \\vdash B$）当且仅当 $\\Gamma \\vdash A \\to B$。",
      "answer": "【证明】\n充分性（$\\Leftarrow$）：$\\Gamma \\vdash A \\to B$ 意味着从 $\\Gamma$ 出发存在证明序列 $A_1, A_2, \\dots, A_n$，$A_n = A \\to B$，则从 $\\Gamma \\cup \\{A\\}$ 出发可得证明序列 $A_1, A_2, \\dots, A_n, A, B$，亦即由 $A$ 与 $A \\to B$ 经 $\\mathrm{rmp}$ 得 $B$，于是 $\\Gamma \\cup \\{A\\} \\vdash B$。\n\n必要性（$\\Rightarrow$）：$\\Gamma \\cup \\{A\\} \\vdash B$ 意味着从 $\\Gamma \\cup \\{A\\}$ 出发存在证明序列 $B_1, B_2, \\dots, B_k$，$B_k = B$，往证 $\\Gamma \\vdash A \\to B$。采用对证明长度 $k$ 施数学归纳法：\n1. $k = 1$ 时，$B$ 为公理或者 $B \\in \\Gamma \\cup \\{A\\}$：\n   - 如果 $B$ 为公理，则由 $B \\to (A \\to B)$（$A_1$）及分离规则可得 $A \\to B$，亦即 $\\Gamma \\vdash A \\to B$；\n   - 如果 $B \\in \\Gamma$，则有 $B$ 为已知，结合 $B \\to (A \\to B)$ 从而有 $A \\to B$，亦有 $\\Gamma \\vdash A \\to B$；\n   - 如果 $B = A$，则 $A \\to B$ 就是 $A \\to A$（$T_1$），亦有 $\\Gamma \\vdash A \\to B$。\n2. 假设 $k < n$ 时结论成立，即 $\\forall i < n$ 有 $\\Gamma \\vdash A \\to B_i$，则当 $k = n$ 时，$B_n = B$ 或者为公理，或者 $B \\in \\Gamma \\cup \\{A\\}$，或者由 $B_i, B_j\\ (i, j < n)$ 通过分离规则所得。前两种情况与 (1) 相同。如果 $B$ 是由 $B_i, B_j\\ (i, j < n)$ 通过分离规则得到的，不妨设 $B_j = B_i \\to B$，则由归纳假设，$\\Gamma \\vdash A \\to B_i$，$\\Gamma \\vdash A \\to B_j$，将 $B_j = B_i \\to B$ 代入 $\\Gamma \\vdash A \\to B_j$ 可得 $\\Gamma \\vdash A \\to (B_i \\to B)$，于是有如下证明序列：\n   (1) $(A \\to (B_i \\to B)) \\to ((A \\to B_i) \\to (A \\to B))$。 $\\quad A_2$\n   (2) $A \\to (B_i \\to B)$。\n   (3) $(A \\to B_i) \\to (A \\to B)$。 $\\quad (1)+(2)\\mathrm{rmp}$\n   (4) $A \\to B_i$。\n   (5) $A \\to B$。 $\\quad (3)+(4)\\mathrm{rmp}$\n因此 $\\Gamma \\vdash A \\to B$。",
      "note": ""
    },
    {
      "id": "tbex_ch05_40",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节例5.25（P152）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC演绎定理",
        "PC证明序列"
      ],
      "question": "在 PC 中使用演绎定理证明下列定理：\n(1) $((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))$；\n(2) $(A \\to C) \\to ((B \\to C) \\to ((\\neg A \\to B) \\to C))$。",
      "answer": "【证明】\n(1) 根据演绎定理，只需证 $\\{(A \\to B) \\to (A \\to C),\\ A,\\ B\\} \\vdash C$。证明序列如下：\n① $B \\to (A \\to B)$。 $\\quad (A_1)$\n② $B$。 $\\quad (\\text{前提})$\n③ $A \\to B$。 $\\quad (①+②\\mathrm{rmp})$\n④ $(A \\to B) \\to (A \\to C)$。 $\\quad (\\text{前提})$\n⑤ $A \\to C$。 $\\quad (③+④\\mathrm{rmp})$\n⑥ $A$。 $\\quad (\\text{前提})$\n⑦ $C$。 $\\quad (⑤+⑥\\mathrm{rmp})$\n\n(2) 根据演绎定理，只需证 $\\{A \\to C,\\ B \\to C,\\ \\neg A \\to B\\} \\vdash C$。证明序列如下：\n① $\\neg A \\to B$。 $\\quad (\\text{前提})$\n② $B \\to C$。 $\\quad (\\text{前提})$\n③ $\\neg A \\to C$。 $\\quad (①+②T_7\\mathrm{rmp})$\n④ $(\\neg A \\to C) \\to (\\neg C \\to A)$。 $\\quad (T_{13})$\n⑤ $\\neg C \\to A$。 $\\quad (③+④\\mathrm{rmp})$\n⑥ $A \\to C$。 $\\quad (\\text{前提})$\n⑦ $\\neg C \\to C$。 $\\quad (⑤+⑥T_7\\mathrm{rmp})$\n⑧ $(\\neg C \\to C) \\to C$。 $\\quad (T_8)$\n⑨ $C$。 $\\quad (⑦+⑧\\mathrm{rmp})$",
      "note": ""
    },
    {
      "id": "tbex_ch05_41",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.3节例5.26（P153）",
      "q_type": "简答题",
      "importance": 1,
      "tags": [
        "PC性质",
        "不完全性",
        "合理性"
      ],
      "question": "在 PC 中，假设 $A = (P \\to Q)$，$P, Q$ 为原子变元符，说明为什么 $\\not\\vdash A$ 及 $\\not\\vdash \\neg A$（即说明 PC 不是完全的）。",
      "answer": "【解】因为存在指派使 $P=1, Q=0$（此时 $A = P \\to Q$ 取值为 $0$），也存在指派使 $P=1, Q=1$（此时 $A$ 取值为 $1$，从而 $\\neg A$ 取值为 $0$），故 $A$ 和 $\\neg A$ 都不是永真式。由定理5.31（PC 是合理的：若 $\\vdash X$ 则 $X$ 永真）的逆否命题可知，$\\not\\vdash A$ 且 $\\not\\vdash \\neg A$，从而 PC 不是完全的。",
      "note": ""
    },
    {
      "id": "tbex_ch05_42",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.4节定理5.35（P153）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "FC公理系统",
        "公理A4",
        "全称例化"
      ],
      "question": "证明定理5.35：对 FC 中任意的公式 $A$ 和变元 $v$，有 $\\vdash_{\\mathrm{FC}} \\forall v A \\to A$。",
      "answer": "【证明】因为 $v$ 是一个项，而且 $v$ 对 $A$ 中的自由变量是可代入的，又因为 $\\forall v A \\to A_v^v$ 是公理 $A_4$，且 $A_v^v = A$，所以 $\\vdash_{\\mathrm{FC}} \\forall v A \\to A$。",
      "note": "FC 在 PC 的公理 $A_1, A_2, A_3$ 基础上增加三条量词公理：$A_4: \\forall v A \\to A_t^v$（项 $t$ 对 $v$ 可代入）；$A_5: \\forall v(A \\to B) \\to (\\forall v A \\to \\forall v B)$；$A_6: A \\to \\forall v A$（$v$ 在 $A$ 中无自由出现）。"
    },
    {
      "id": "tbex_ch05_43",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.4节定理5.36与5.37（P154）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "FC公理系统",
        "存在量词引入",
        "公理A4"
      ],
      "question": "在 FC 中证明定理5.36和定理5.37：\n(1) 对 FC 中任意的公式 $A$ 和变元 $v$，有 $\\vdash A \\to \\neg\\forall v \\neg A$（即 $\\vdash A \\to \\exists v A$）；\n(2) $\\vdash \\forall v A \\to \\exists v A$。",
      "answer": "【证明】\n(1) 证明序列如下：\n(1) $\\forall v \\neg A \\to \\neg A$。 $\\quad (\\text{定理5.35})$\n(2) $(\\forall v \\neg A \\to \\neg A) \\to (A \\to \\neg\\forall v \\neg A)$。 $\\quad (T_{11})$\n(3) $A \\to \\neg\\forall v \\neg A$，即 $A \\to \\exists v A$。 $\\quad (1)+(2)\\mathrm{rmp}$\n\n(2) 由定理5.35（$\\vdash \\forall v A \\to A$）和定理5.36（$\\vdash A \\to \\exists v A$）及其传递定理 $T_7$ 立即得 $\\vdash \\forall v A \\to \\exists v A$。",
      "note": ""
    },
    {
      "id": "tbex_ch05_44",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.4节定理5.38（P154）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "FC公理系统",
        "全称推广",
        "数学归纳法"
      ],
      "question": "证明定理5.38（全称推广）：对 FC 中任意的公式 $A$ 和变元 $v$，若 $\\vdash A$，则 $\\vdash \\forall v A$。",
      "answer": "【证明】施归纳于 $A$ 的证明长度 $k$。\n(1) $k = 1$ 时，$A$ 为公理。如果 $v$ 是 $A$ 中的一个自由变量，则 $\\forall v A$ 是 $A$ 的全称化，因而也是公理；如果 $v$ 不是 $A$ 的自由变量，则由 $A \\to \\forall v A$（$A_6$，$v$ 在 $A$ 中没有自由出现）再加上 $A$ 的证明即可得到 $\\forall v A$ 的证明。\n(2) 假设 $k < n$ 时命题成立，则当 $k = n$ 时，存在证明序列 $A_1, A_2, \\dots, A_n$，$A_n = A$，根据归纳假设，对于 $\\forall i < n$ 有 $\\vdash \\forall v A_i$。此时 $A_n$ 或为公理，或为 $A_i\\ (i < n)$，或为 $A_i, A_j\\ (i, j < n)$ 通过 $\\mathrm{rmp}$ 得到：\n① $A_n$ 为公理，则由 (1) 知 $\\vdash \\forall v A_n$，亦即 $\\vdash \\forall v A$。\n② $A_n$ 为 $A_i$，则由归纳假设知 $\\vdash \\forall v A_i$，即 $\\vdash \\forall v A$。\n③ $A_n$ 为 $A_i, A_j\\ (i, j < n)$ 通过 $\\mathrm{rmp}$ 得到，不妨设 $A_j = A_i \\to A_n$。由归纳假设 $\\vdash \\forall v A_i$，$\\vdash \\forall v(A_i \\to A_n)$，因为 $\\forall v(A_i \\to A_n) \\to (\\forall v A_i \\to \\forall v A_n)$（$A_5$），所以 $\\forall v A_i \\to \\forall v A_n$，从而 $\\forall v A_n$，即 $\\vdash \\forall v A$。",
      "note": ""
    },
    {
      "id": "tbex_ch05_45",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.4节例5.27（P154）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "FC证明",
        "全称推广",
        "存在量词"
      ],
      "question": "在 FC 中证明例5.27：若 $\\vdash A \\to B$，且变元 $v$ 在 $B$ 中无自由出现，则 $\\vdash \\exists v A \\to B$。",
      "answer": "【分析】欲证 $\\neg\\forall v \\neg A \\to B$，根据反转定理 $T_{13}$ 只需证 $\\neg B \\to \\forall v \\neg A$；又因为 $\\neg B \\to \\forall v \\neg B$（$A_6$，$v$ 在 $B$ 中无自由出现），根据传递定理只需证 $\\forall v \\neg B \\to \\forall v \\neg A$；又只需证 $\\forall v(\\neg B \\to \\neg A)$（由 $A_5$），由全称推广只需证 $\\neg B \\to \\neg A$，即只需证 $A \\to B$，此式已知显然成立。\n【证明】证明序列如下：\n(1) $A \\to B$。 $\\quad (\\text{已知})$\n(2) $\\neg B \\to \\neg A$。 $\\quad (1)+T_{12}$\n(3) $\\forall v(\\neg B \\to \\neg A)$。 $\\quad (2)+\\text{全称推广（定理5.38）}$\n(4) $\\forall v \\neg B \\to \\forall v \\neg A$。 $\\quad (3)+A_5+\\mathrm{rmp}$\n(5) $\\neg B \\to \\forall v \\neg B$。 $\\quad (A_6)$\n(6) $\\neg B \\to \\forall v \\neg A$。 $\\quad (4)+(5)T_7\\mathrm{rmp}$\n(7) $\\neg\\forall v \\neg A \\to B$（即 $\\exists v A \\to B$）。 $\\quad (6)+T_{13}$",
      "note": ""
    },
    {
      "id": "tbex_ch05_46",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.4节例5.28（P154-155）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "FC证明",
        "一般全称推广",
        "量词"
      ],
      "question": "在 FC 中证明例5.28：$\\exists x \\neg A \\to \\forall x B \\vdash \\forall x(\\neg A \\to B)$。",
      "answer": "【分析】由一般全称推广（定理5.39），注意 $x$ 在前提 $\\exists x \\neg A \\to \\forall x B$ 中无自由出现，只须证 $\\exists x \\neg A \\to \\forall x B \\vdash \\neg A \\to B$；又只须证 $\\neg A \\to \\exists x \\neg A$ 和 $\\forall x B \\to B$，这是显然的。\n【证明】证明序列如下（每步均在前提 $\\Gamma = \\{\\exists x \\neg A \\to \\forall x B\\}$ 下）：\n(1) $\\exists x \\neg A \\to \\forall x B$。 $\\quad (\\text{前提})$\n(2) $\\forall x B \\to B$。 $\\quad (\\text{定理5.35})$\n(3) $\\exists x \\neg A \\to B$。 $\\quad (1)+(2)T_7\\mathrm{rmp}$\n(4) $\\neg A \\to \\exists x \\neg A$。 $\\quad (\\text{定理5.36})$\n(5) $\\neg A \\to B$。 $\\quad (3)+(4)T_7\\mathrm{rmp}$\n(6) $\\forall x(\\neg A \\to B)$。 $\\quad (5)+\\text{定理5.39}$（因 $x$ 不在前提中自由出现）",
      "note": ""
    },
    {
      "id": "tbex_ch05_47",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.4节例5.29（P155）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "FC演绎定理",
        "一般全称推广",
        "量词辖域"
      ],
      "question": "在 FC 中证明例5.29：$\\forall x(A \\to B) \\vdash A \\to \\forall x B$，其中变元 $x$ 在 $A$ 中无自由出现。",
      "answer": "【分析】根据 FC 演绎定理（定理5.40），只须证 $\\{\\forall x(A \\to B),\\ A\\} \\vdash \\forall x B$。\n【证明】证明序列如下：\n(1) $\\{\\forall x(A \\to B),\\ A\\} \\vdash \\forall x(A \\to B)$。 $\\quad (\\text{前提})$\n(2) $\\forall x(A \\to B) \\to (A \\to B)$。 $\\quad (\\text{定理5.35})$\n(3) $\\{\\forall x(A \\to B),\\ A\\} \\vdash A \\to B$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $\\{\\forall x(A \\to B),\\ A\\} \\vdash A$。 $\\quad (\\text{前提})$\n(5) $\\{\\forall x(A \\to B),\\ A\\} \\vdash B$。 $\\quad (3)+(4)\\mathrm{rmp}$\n(6) $\\{\\forall x(A \\to B),\\ A\\} \\vdash \\forall x B$。 $\\quad (5)+\\text{定理5.39}$（因 $x$ 在前提 $\\forall x(A \\to B)$ 与 $A$ 中均无自由出现）\n(7) $\\{\\forall x(A \\to B)\\} \\vdash A \\to \\forall x B$。 $\\quad (6)+\\text{演绎定理（定理5.40）}$",
      "note": "原书特别提示：全称推广的条件是“$v$ 不在 $\\Gamma$ 的任一公式中自由出现”，上面写上完整演绎条件就是为了验证该条件。"
    },
    {
      "id": "tbex_ch05_48",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.4节例5.30（P155-156）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "FC反证法",
        "一般全称推广",
        "存在量词"
      ],
      "question": "在 FC 中证明例5.30：$\\forall x \\neg A \\to \\exists x B \\vdash \\exists x(\\neg A \\to B)$。",
      "answer": "【分析】利用反证法（定理5.42），令 $\\Gamma = \\{\\forall x \\neg A \\to \\exists x B\\}$，欲证 $\\Gamma \\vdash \\neg\\forall x \\neg(\\neg A \\to B)$，只须证 $\\Gamma \\cup \\{\\forall x \\neg(\\neg A \\to B)\\} \\vdash \\neg\\forall x \\neg B$ 且 $\\Gamma \\cup \\{\\forall x \\neg(\\neg A \\to B)\\} \\vdash \\forall x \\neg B$ 即可。\n【证明】令 $\\Gamma' = \\{\\forall x \\neg A \\to \\exists x B,\\ \\forall x \\neg(\\neg A \\to B)\\}$，证明序列如下：\n(1) $\\Gamma' \\vdash \\forall x \\neg(\\neg A \\to B)$。 $\\quad (\\text{前提})$\n(2) $\\Gamma' \\vdash \\forall x \\neg(\\neg A \\to B) \\to \\neg(\\neg A \\to B)$。 $\\quad (\\text{定理5.35})$\n(3) $\\Gamma' \\vdash \\neg(\\neg A \\to B)$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $A \\to (\\neg A \\to B)$。 $\\quad (T_{3'})$\n(5) $\\neg(\\neg A \\to B) \\to \\neg A$。 $\\quad (4)+T_{12}$\n(6) $\\Gamma' \\vdash \\neg A$。 $\\quad (3)+(5)\\mathrm{rmp}$\n(7) $\\Gamma' \\vdash \\forall x \\neg A$。 $\\quad (6)+\\text{定理5.39}$（$x$ 不在 $\\Gamma'$ 中自由出现）\n(8) $\\Gamma' \\vdash \\forall x \\neg A \\to \\exists x B$。 $\\quad (\\text{前提})$\n(9) $\\Gamma' \\vdash \\neg\\forall x \\neg B$，亦即 $\\Gamma' \\vdash \\exists x B$。 $\\quad (7)+(8)\\mathrm{rmp}$\n(10) $B \\to (\\neg A \\to B)$。 $\\quad (A_1)$\n(11) $\\neg(\\neg A \\to B) \\to \\neg B$。 $\\quad (10)+T_{12}$\n(12) $\\Gamma' \\vdash \\neg B$。 $\\quad (3)+(11)\\mathrm{rmp}$\n(13) $\\Gamma' \\vdash \\forall x \\neg B$。 $\\quad (12)+\\text{定理5.39}$（$x$ 不在 $\\Gamma'$ 中自由出现）\n(14) $\\Gamma' \\vdash \\neg\\forall x \\neg(\\neg A \\to B)$。（由(9)和(13)产生矛盾，经定理5.42消去前提得下一步）\n(15) $\\Gamma \\vdash \\neg\\forall x \\neg(\\neg A \\to B)$，即 $\\forall x \\neg A \\to \\exists x B \\vdash \\exists x(\\neg A \\to B)$。",
      "note": ""
    },
    {
      "id": "tbex_ch05_49",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.4节定理5.43（P156）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "FC公理系统",
        "演绎定理",
        "公理A5"
      ],
      "question": "证明定理5.43：对 FC 中任意的公式集 $\\Gamma$ 及公式 $A$ 和 $B$，且 $v$ 不在 $\\Gamma$ 的任一公式里自由出现，则 $\\Gamma; A \\vdash B$ 蕴含 $\\Gamma; \\forall v A \\vdash B$ 和 $\\Gamma; \\forall v A \\vdash \\forall v B$。",
      "answer": "【证明】证明序列如下：\n(1) $\\Gamma; A \\vdash B$。 $\\quad (\\text{已知})$\n(2) $\\Gamma \\vdash A \\to B$。 $\\quad (1)+\\text{演绎定理（定理5.40）}$\n(3) $\\Gamma \\vdash \\forall v(A \\to B)$。 $\\quad (2)+\\text{定理5.39}$（$v$ 不在 $\\Gamma$ 中自由出现）\n(4) $\\forall v(A \\to B) \\to (\\forall v A \\to \\forall v B)$。 $\\quad (A_5)$\n(5) $\\Gamma \\vdash \\forall v A \\to \\forall v B$。 $\\quad (3)+(4)\\mathrm{rmp}$\n(6) $\\Gamma; \\forall v A \\vdash \\forall v B$。 $\\quad (5)+\\text{演绎定理}$\n(7) $\\forall v B \\to B$。 $\\quad (\\text{定理5.35})$\n(8) $\\Gamma; \\forall v A \\vdash B$。 $\\quad (6)+(7)+\\mathrm{rmp}$",
      "note": ""
    },
    {
      "id": "tbex_ch05_50",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.4节定理5.44（P156）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "FC存在消除",
        "演绎定理",
        "一般全称推广"
      ],
      "question": "证明定理5.44（存在消除）：对 FC 中任意的公式集 $\\Gamma$ 与公式 $A$ 和 $B$，且 $v$ 不在 $\\Gamma$ 的任一公式及公式 $B$ 里自由出现，则由 $\\Gamma \\vdash \\exists v A$ 和 $\\Gamma; A \\vdash B$ 可推出 $\\Gamma \\vdash B$。",
      "answer": "【证明】证明序列如下：\n(1) $\\Gamma; A \\vdash B$。 $\\quad (\\text{已知})$\n(2) $\\Gamma \\vdash A \\to B$。 $\\quad (1)+\\text{演绎定理}$\n(3) $(A \\to B) \\to (\\neg B \\to \\neg A)$。 $\\quad (T_{12})$\n(4) $\\Gamma \\vdash \\neg B \\to \\neg A$。 $\\quad (2)+(3)\\mathrm{rmp}$\n(5) $\\Gamma; \\neg B \\vdash \\neg A$。 $\\quad (4)+\\text{演绎定理}$\n(6) $\\Gamma; \\neg B \\vdash \\forall v \\neg A$。 $\\quad (5)+\\text{定理5.39}$（$v$ 不在 $\\Gamma$ 与 $B$ 中自由出现）\n(7) $\\Gamma \\vdash \\neg B \\to \\forall v \\neg A$。 $\\quad (6)+\\text{演绎定理}$\n(8) $(\\neg B \\to \\forall v \\neg A) \\to (\\neg\\forall v \\neg A \\to B)$。 $\\quad (T_{13})$\n(9) $\\Gamma \\vdash \\neg\\forall v \\neg A \\to B$，亦即 $\\Gamma \\vdash \\exists v A \\to B$。 $\\quad (7)+(8)\\mathrm{rmp}$\n(10) $\\Gamma \\vdash \\exists v A$。 $\\quad (\\text{已知})$\n(11) $\\Gamma \\vdash B$。 $\\quad (9)+(10)\\mathrm{rmp}$",
      "note": ""
    },
    {
      "id": "tbex_ch05_51",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.4节例5.31（P156-157）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "FC存在消除",
        "FC演绎定理",
        "量词"
      ],
      "question": "在 FC 中证明例5.31：$\\vdash \\exists v(A \\to B) \\to (A \\to \\exists v B)$，其中变量 $v$ 在公式 $A$ 中无自由出现。",
      "answer": "【分析】根据演绎定理，只须证 $\\{\\exists v(A \\to B),\\ A\\} \\vdash \\exists v B$。令 $\\Gamma = \\{\\exists v(A \\to B),\\ A\\}$，因为 $\\Gamma \\vdash \\exists v(A \\to B)$，用存在消除（定理5.44，注意 $v$ 不在 $A$ 及 $\\exists v B$ 中自由出现），只须证 $\\Gamma; A \\to B \\vdash \\exists v B$，又因为 $B \\to \\exists v B$（定理5.36），故只须证 $\\Gamma; A \\to B \\vdash B$，而 $\\Gamma$ 中已有 $A$，显然成立。\n【证明】令 $\\Gamma = \\{\\exists v(A \\to B),\\ A\\}$，证明序列如下：\n(1) $\\Gamma \\vdash \\exists v(A \\to B)$。 $\\quad (\\text{前提})$\n(2) $\\Gamma; A \\to B \\vdash A$。 $\\quad (\\text{前提})$\n(3) $\\Gamma; A \\to B \\vdash A \\to B$。 $\\quad (\\text{前提})$\n(4) $\\Gamma; A \\to B \\vdash B$。 $\\quad (2)+(3)\\mathrm{rmp}$\n(5) $B \\to \\exists v B$。 $\\quad (\\text{定理5.36})$\n(6) $\\Gamma; A \\to B \\vdash \\exists v B$。 $\\quad (4)+(5)\\mathrm{rmp}$\n(7) $\\Gamma \\vdash \\exists v B$。 $\\quad (1)+(6)+\\text{存在消除（定理5.44）}$\n再由演绎定理（定理5.40）得 $\\vdash \\exists v(A \\to B) \\to (A \\to \\exists v B)$。",
      "note": ""
    },
    {
      "id": "tbex_ch05_52",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.5节习题选解例5.32（P157）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T14",
        "T8",
        "习题选解"
      ],
      "question": "在 PC 中证明：$\\vdash (A \\to (A \\to B)) \\to (A \\to B)$（5.5节习题选解分析，给出其与例5.17不同的两条证明思路）。",
      "answer": "【分析】\n(1) 利用 $T_{14}$ 来证明：只须证 $\\neg A \\to (A \\to B)$（即 $T_3$）且 $(A \\to B) \\to (A \\to B)$（即 $T_1$），此两式显然成立。如果此两式成立，则根据 $T_{14}$ 有 $(\\neg A \\to (A \\to B)) \\to (((A \\to B) \\to (A \\to B)) \\to ((\\neg\\neg A \\to (A \\to B)) \\to (A \\to B)))$，于是 $(\\neg\\neg A \\to (A \\to B)) \\to (A \\to B)$，于是只需证 $(A \\to (A \\to B)) \\to (\\neg\\neg A \\to (A \\to B))$，根据后件定理又只需证 $\\neg\\neg A \\to A$（即 $T_9$），这是显然的。\n\n(2) 根据模式 $(\\neg A \\to A) \\to A$（$T_8$），有 $(\\neg(A \\to B) \\to (A \\to B)) \\to (A \\to B)$，因此欲证 $(A \\to (A \\to B)) \\to (A \\to B)$，只须证 $(A \\to (A \\to B)) \\to (\\neg(A \\to B) \\to (A \\to B))$，根据后件定理只须证 $\\neg(A \\to B) \\to A$，根据反转定理 $T_{12}$ 又只须证 $\\neg A \\to (A \\to B)$（即 $T_3$），这是显然的。\n\n（注：直接用 $A_2$ 与 $T_6$ 的 5 步简短证明见例5.17。）",
      "note": ""
    },
    {
      "id": "tbex_ch05_53",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.5节习题选解例5.33（P157）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "公理A2",
        "公理A3",
        "演绎序列"
      ],
      "question": "在 PC 中证明：$A \\to B;\\ \\neg(B \\to C) \\to \\neg A \\vdash A \\to C$。",
      "answer": "【证明】证明序列如下：\n(1) $A \\to B$。 $\\quad \\text{前提}$\n(2) $(\\neg(B \\to C) \\to \\neg A) \\to (A \\to (B \\to C))$。 $\\quad A_3$\n(3) $\\neg(B \\to C) \\to \\neg A$。 $\\quad \\text{前提}$\n(4) $A \\to (B \\to C)$。 $\\quad (2)+(3)\\mathrm{rmp}$\n(5) $(A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))$。 $\\quad A_2$\n(6) $(A \\to B) \\to (A \\to C)$。 $\\quad (4)+(5)\\mathrm{rmp}$\n(7) $A \\to C$。 $\\quad (1)+(6)\\mathrm{rmp}$",
      "note": "勘误：第(6)步原书 P157 误印为 `(4)+(4)rmp`，实际应为 `(4)+(5)rmp`。"
    },
    {
      "id": "tbex_ch05_54",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.5节习题选解例5.34（P157-158）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T5前件定理",
        "T6前件置换",
        "T7后件定理"
      ],
      "question": "在 PC 中证明：$\\vdash (A \\to (B \\to C)) \\to ((C \\to D) \\to (A \\to (B \\to D)))$。",
      "answer": "【分析】利用前件置换只需证 $(C \\to D) \\to ((A \\to (B \\to C)) \\to (A \\to (B \\to D)))$，又只需证 $(C \\to D) \\to (A \\to ((B \\to C) \\to (B \\to D)))$，再用前件置换只需证 $A \\to ((C \\to D) \\to ((B \\to C) \\to (B \\to D)))$，这是显然的。\n\n【证明方法一】证明序列如下：\n(1) $(C \\to D) \\to ((B \\to C) \\to (B \\to D))$。 $\\quad T_5$\n(2) $A \\to ((C \\to D) \\to ((B \\to C) \\to (B \\to D)))$。 $\\quad (1)+T_2$\n(3) $(C \\to D) \\to (A \\to ((B \\to C) \\to (B \\to D)))$。 $\\quad (2)+T_6$\n(4) $(A \\to ((B \\to C) \\to (B \\to D))) \\to ((A \\to (B \\to C)) \\to (A \\to (B \\to D)))$。 $\\quad A_2$\n(5) $(C \\to D) \\to ((A \\to (B \\to C)) \\to (A \\to (B \\to D)))$。 $\\quad (3)+(4)T_7\\mathrm{rmp}$\n(6) $(A \\to (B \\to C)) \\to ((C \\to D) \\to (A \\to (B \\to D)))$。 $\\quad (5)+T_6$\n\n【证明方法二】证明序列如下：\n(1) $(C \\to D) \\to ((B \\to C) \\to (B \\to D))$。 $\\quad T_5$\n(2) $((B \\to C) \\to (B \\to D)) \\to ((A \\to (B \\to C)) \\to (A \\to (B \\to D)))$。 $\\quad T_5$\n(3) $(C \\to D) \\to ((A \\to (B \\to C)) \\to (A \\to (B \\to D)))$。 $\\quad (1)+(2)T_7\\mathrm{rmp}$\n(4) $(A \\to (B \\to C)) \\to ((C \\to D) \\to (A \\to (B \\to D)))$。 $\\quad (3)+T_6$",
      "note": ""
    },
    {
      "id": "tbex_ch05_55",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.5节习题选解例5.35（P158）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T5前件定理",
        "T6前件置换",
        "公理A1"
      ],
      "question": "在 PC 中证明：$\\vdash A \\to ((A \\to B) \\to (C \\to B))$。",
      "answer": "【证明】利用前件置换只需证 $(A \\to B) \\to (A \\to (C \\to B))$，再利用前件定理只需证 $B \\to (C \\to B)$，这是显然的。证明序列如下：\n(1) $(B \\to (C \\to B)) \\to ((A \\to B) \\to (A \\to (C \\to B)))$。 $\\quad T_5$\n(2) $B \\to (C \\to B)$。 $\\quad A_1$\n(3) $(A \\to B) \\to (A \\to (C \\to B))$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $A \\to ((A \\to B) \\to (C \\to B))$。 $\\quad (3)+T_6$",
      "note": ""
    },
    {
      "id": "tbex_ch05_56",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.5节习题选解例5.36（P158-159）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "Peirce公式",
        "T8",
        "T14"
      ],
      "question": "在 PC 中证明（Peirce 公式）：$\\vdash ((A \\to B) \\to A) \\to A$。",
      "answer": "【证明方法一】因为 $(\\neg A \\to A) \\to A$（$T_8$），利用传递定理只须证 $((A \\to B) \\to A) \\to (\\neg A \\to A)$，再利用后件定理只须证 $\\neg A \\to (A \\to B)$（$T_3$），这是显然的。证明序列如下：\n(1) $(\\neg A \\to (A \\to B)) \\to (((A \\to B) \\to A) \\to (\\neg A \\to A))$。 $\\quad T_7$\n(2) $\\neg A \\to (A \\to B)$。 $\\quad T_3$\n(3) $((A \\to B) \\to A) \\to (\\neg A \\to A)$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $(\\neg A \\to A) \\to A$。 $\\quad T_8$\n(5) $((A \\to B) \\to A) \\to A$。 $\\quad (3)+(4)T_7\\mathrm{rmp}$\n\n【证明方法二】利用 $T_{14}$ 来证明，只须证 $\\neg(A \\to B) \\to A$ 且 $A \\to A$，又只须证 $\\neg A \\to (A \\to B)$ 和 $A \\to A$，这是显然的。证明序列如下：\n(1) $\\neg A \\to (A \\to B)$。 $\\quad T_3$\n(2) $(\\neg A \\to (A \\to B)) \\to (\\neg(A \\to B) \\to A)$。 $\\quad T_{13}$\n(3) $\\neg(A \\to B) \\to A$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $A \\to A$。 $\\quad T_1$\n(5) $(\\neg(A \\to B) \\to A) \\to ((A \\to A) \\to ((\\neg\\neg(A \\to B) \\to A) \\to A))$。 $\\quad T_{14}$\n(6) $(A \\to A) \\to ((\\neg\\neg(A \\to B) \\to A) \\to A)$。 $\\quad (3)+(5)\\mathrm{rmp}$\n(7) $(\\neg\\neg(A \\to B) \\to A) \\to A$。 $\\quad (4)+(6)\\mathrm{rmp}$\n(8) $\\neg\\neg(A \\to B) \\to (A \\to B)$。 $\\quad T_9$\n(9) $(\\neg\\neg(A \\to B) \\to (A \\to B)) \\to (((A \\to B) \\to A) \\to (\\neg\\neg(A \\to B) \\to A))$。 $\\quad T_7$\n(10) $((A \\to B) \\to A) \\to (\\neg\\neg(A \\to B) \\to A)$。 $\\quad (8)+(9)\\mathrm{rmp}$\n(11) $(((A \\to B) \\to A) \\to (\\neg\\neg(A \\to B) \\to A)) \\to (((\\neg\\neg(A \\to B) \\to A) \\to A) \\to (((A \\to B) \\to A) \\to A))$。 $\\quad T_7$\n(12) $((\\neg\\neg(A \\to B) \\to A) \\to A) \\to (((A \\to B) \\to A) \\to A)$。 $\\quad (10)+(11)\\mathrm{rmp}$\n(13) $((A \\to B) \\to A) \\to A$。 $\\quad (7)+(12)\\mathrm{rmp}$",
      "note": "勘误：证明方法二第(6)步原书 P158 误印为 `(3)+(4)rmp`，实际应为 `(3)+(5)rmp`。"
    },
    {
      "id": "tbex_ch05_57",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.5节习题选解例5.37（P159-160）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T6",
        "T7",
        "T14",
        "公理A2"
      ],
      "question": "在 PC 中证明：$\\vdash ((A \\to B) \\to (B \\to A)) \\to (B \\to A)$。",
      "answer": "【证明方法一】利用前件置换只需证 $(B \\to ((A \\to B) \\to A)) \\to (B \\to A)$，根据公理 $A_2$ 只须证 $B \\to (((A \\to B) \\to A) \\to A)$，再利用前件置换只须证 $((A \\to B) \\to A) \\to (B \\to A)$，根据后件定理只须证 $B \\to (A \\to B)$，此式是 $A_1$，显然成立。证明序列如下：\n(1) $(B \\to (A \\to B)) \\to (((A \\to B) \\to A) \\to (B \\to A))$。 $\\quad T_7$\n(2) $B \\to (A \\to B)$。 $\\quad A_1$\n(3) $((A \\to B) \\to A) \\to (B \\to A)$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $(((A \\to B) \\to A) \\to (B \\to A)) \\to (B \\to (((A \\to B) \\to A) \\to A))$。 $\\quad T_6$\n(5) $B \\to (((A \\to B) \\to A) \\to A)$。 $\\quad (3)+(4)\\mathrm{rmp}$\n(6) $(B \\to (((A \\to B) \\to A) \\to A)) \\to ((B \\to ((A \\to B) \\to A)) \\to (B \\to A))$。 $\\quad A_2$\n(7) $(B \\to ((A \\to B) \\to A)) \\to (B \\to A)$。 $\\quad (5)+(6)\\mathrm{rmp}$\n(8) $((A \\to B) \\to (B \\to A)) \\to (B \\to ((A \\to B) \\to A))$。 $\\quad T_6$\n(9) $((A \\to B) \\to (B \\to A)) \\to (B \\to A)$。 $\\quad (7)+(8)T_7\\mathrm{rmp}$\n\n【证明方法二】根据例5.32的推理模式 $(A \\to (A \\to B)) \\to (A \\to B)$ 可得 $(B \\to (B \\to A)) \\to (B \\to A)$，据此只须证 $((A \\to B) \\to (B \\to A)) \\to (B \\to (B \\to A))$，根据后件定理只须证 $B \\to (A \\to B)$，此式是 $A_1$，显然成立。证明序列如下：\n(1) $(B \\to (A \\to B)) \\to (((A \\to B) \\to (B \\to A)) \\to (B \\to (B \\to A)))$。 $\\quad T_7$\n(2) $B \\to (A \\to B)$。 $\\quad A_1$\n(3) $((A \\to B) \\to (B \\to A)) \\to (B \\to (B \\to A))$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $(B \\to (B \\to A)) \\to (B \\to A)$。 $\\quad \\text{例5.32}$\n(5) $((A \\to B) \\to (B \\to A)) \\to (B \\to A)$。 $\\quad (3)+(4)T_7\\mathrm{rmp}$\n\n【证明方法三】利用 $T_{14}$ 来证明，只须证 $\\neg(A \\to B) \\to (B \\to A)$ 且 $(B \\to A) \\to (B \\to A)$，后者是 $T_1$ 显然成立，对于前者根据前件置换只须证 $B \\to (\\neg(A \\to B) \\to A)$，根据 $T_2$ 只须证 $\\neg(A \\to B) \\to A$，利用反转只须证 $\\neg A \\to (A \\to B)$，此式是 $T_3$，显然成立。证明序列如下：\n(1) $\\neg A \\to (A \\to B)$。 $\\quad T_3$\n(2) $(\\neg A \\to (A \\to B)) \\to (\\neg(A \\to B) \\to A)$。 $\\quad T_{13}$\n(3) $\\neg(A \\to B) \\to A$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $B \\to (\\neg(A \\to B) \\to A)$。 $\\quad (3)+T_2$\n(5) $(B \\to (\\neg(A \\to B) \\to A)) \\to (\\neg(A \\to B) \\to (B \\to A))$。 $\\quad T_6$\n(6) $\\neg(A \\to B) \\to (B \\to A)$。 $\\quad (4)+(5)\\mathrm{rmp}$\n(7) $(B \\to A) \\to (B \\to A)$。 $\\quad T_1$\n(8) $(\\neg(A \\to B) \\to (B \\to A)) \\to (((B \\to A) \\to (B \\to A)) \\to ((\\neg\\neg(A \\to B) \\to (B \\to A)) \\to (B \\to A)))$。 $\\quad T_{14}$\n(9) $((B \\to A) \\to (B \\to A)) \\to ((\\neg\\neg(A \\to B) \\to (B \\to A)) \\to (B \\to A))$。 $\\quad (6)+(8)\\mathrm{rmp}$\n(10) $(\\neg\\neg(A \\to B) \\to (B \\to A)) \\to (B \\to A)$。 $\\quad (7)+(9)\\mathrm{rmp}$\n(11) $\\neg\\neg(A \\to B) \\to (A \\to B)$。 $\\quad T_9$\n(12) $(\\neg\\neg(A \\to B) \\to (A \\to B)) \\to (((A \\to B) \\to (B \\to A)) \\to (\\neg\\neg(A \\to B) \\to (B \\to A)))$。 $\\quad T_7$\n(13) $((A \\to B) \\to (B \\to A)) \\to (\\neg\\neg(A \\to B) \\to (B \\to A))$。 $\\quad (11)+(12)\\mathrm{rmp}$\n(14) $(((A \\to B) \\to (B \\to A)) \\to (\\neg\\neg(A \\to B) \\to (B \\to A))) \\to (((\\neg\\neg(A \\to B) \\to (B \\to A)) \\to (B \\to A)) \\to (((A \\to B) \\to (B \\to A)) \\to (B \\to A)))$。 $\\quad T_7$\n(15) $((\\neg\\neg(A \\to B) \\to (B \\to A)) \\to (B \\to A)) \\to (((A \\to B) \\to (B \\to A)) \\to (B \\to A))$。 $\\quad (13)+(14)\\mathrm{rmp}$\n(16) $((A \\to B) \\to (B \\to A)) \\to (B \\to A)$。 $\\quad (10)+(15)\\mathrm{rmp}$",
      "note": "勘误：方法一第(7)步原书 P159 误印为 `(4)+(6)rmp`，实际应为 `(5)+(6)rmp`；方法三第(6)步原书误印为 `(4)+(4)rmp`，实际应为 `(4)+(5)rmp`。"
    },
    {
      "id": "tbex_ch05_58",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.5节习题选解例5.38（P160）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T7",
        "T14",
        "例5.36"
      ],
      "question": "在 PC 中证明：$\\vdash ((A \\to B) \\to C) \\to ((C \\to A) \\to A)$。",
      "answer": "【证明方法一】根据 $T_7$，有 $((A \\to B) \\to C) \\to ((C \\to A) \\to ((A \\to B) \\to A))$，由前件定理 $T_5$ 只须证 $((C \\to A) \\to ((A \\to B) \\to A)) \\to ((C \\to A) \\to A)$，再由前件定理 $T_5$ 只须证 $((A \\to B) \\to A) \\to A$，根据例5.36此式显然成立。（若写出形式序列，即由例5.36与 $T_5$ 得 $((C\\to A)\\to((A\\to B)\\to A))\\to((C\\to A)\\to A)$，再与 $T_7$ 的 $((A\\to B)\\to C)\\to((C\\to A)\\to((A\\to B)\\to A))$ 作 $T_7$ 传递即可。）\n\n【证明方法二】利用 $T_{14}$ 来证明，只须证 $\\neg(A \\to B) \\to ((C \\to A) \\to A)$ 且 $C \\to ((C \\to A) \\to A)$。后者根据前件置换只须证 $(C \\to A) \\to (C \\to A)$，这是 $T_1$ 显然成立；对于前者根据前件置换只须证 $(C \\to A) \\to (\\neg(A \\to B) \\to A)$，此式的后件（由反转 $T_{13}$）是 $T_3: \\neg A \\to (A \\to B)$ 显然成立，再根据 $T_2$ 引入前件 $(C \\to A) \\to (\\neg(A \\to B) \\to A)$ 显然成立。",
      "note": ""
    },
    {
      "id": "tbex_ch05_59",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.5节习题选解例5.39（P160）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC公理系统",
        "T14",
        "反转定理",
        "公理A2"
      ],
      "question": "在 PC 中证明：$\\vdash ((A \\to B) \\to C) \\to ((A \\to C) \\to C)$。",
      "answer": "【证明方法一】利用 $T_{14}$ 来证明，只须证 $\\neg(A \\to B) \\to ((A \\to C) \\to C)$ 且 $C \\to ((A \\to C) \\to C)$，后者是 $A_1$ 显然成立；前者利用前件置换只须证 $(A \\to C) \\to (\\neg(A \\to B) \\to C)$，再根据后件定理只须证 $\\neg(A \\to B) \\to A$，再根据反转定理 $T_{13}$ 只须证 $\\neg A \\to (A \\to B)$，此式是 $T_3$，显然成立。\n\n【证明方法二】将前后件都反转，只须证 $(\\neg C \\to \\neg(A \\to B)) \\to (\\neg C \\to \\neg(A \\to C))$；根据下沉公理 $A_2$，只须证 $\\neg C \\to (\\neg(A \\to B) \\to \\neg(A \\to C))$；利用反转定理只须证 $\\neg C \\to ((A \\to C) \\to (A \\to B))$；再根据下沉公理 $A_2$ 只须证 $\\neg C \\to (A \\to (C \\to B))$；根据前件置换只须证 $A \\to (\\neg C \\to (C \\to B))$，由 $T_3$ 和 $T_2$ 此式显然成立。\n\n【证明方法三】直接套用 $T_{14}$ 可得 $((A \\to B) \\to C) \\to ((A \\to C) \\to ((\\neg(A \\to B) \\to A) \\to C))$，利用前件置换得 $((A \\to C) \\to ((\\neg(A \\to B) \\to A) \\to C)) \\to ((\\neg(A \\to B) \\to A) \\to ((A \\to C) \\to C))$，再利用传递定理可得 $((A \\to B) \\to C) \\to ((\\neg(A \\to B) \\to A) \\to ((A \\to C) \\to C))$，再利用前件置换可得 $(\\neg(A \\to B) \\to A) \\to (((A \\to B) \\to C) \\to ((A \\to C) \\to C))$，将前件反转后 $\\neg A \\to (A \\to B)$ 是 $T_3$ 显然成立，根据分离规则可得 $((A \\to B) \\to C) \\to ((A \\to C) \\to C)$。",
      "note": ""
    },
    {
      "id": "tbex_ch05_60",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第5章5.5节习题选解例5.40（P160）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "FC反证法",
        "存在量词",
        "一般全称推广",
        "FC演绎定理"
      ],
      "question": "设 $A, B$ 为 FC 中任意公式，$v$ 在 $A$ 中无自由出现，试证：$\\vdash (A \\to \\exists v B) \\to \\exists v(A \\to B)$。",
      "answer": "【证明】采用反证法，只须证 $A \\to \\neg\\forall v \\neg B \\vdash \\neg\\forall v \\neg(A \\to B)$。\n令 $\\Gamma' = \\{A \\to \\neg\\forall v \\neg B,\\ \\forall v \\neg(A \\to B)\\}$，证明序列如下：\n(1) $\\Gamma' \\vdash \\forall v \\neg(A \\to B)$。 $\\quad (\\text{前提})$\n(2) $\\forall v \\neg(A \\to B) \\to \\neg(A \\to B)$。 $\\quad (\\text{定理5.35})$\n\n【参考解答补全】（注：原书 P160 扫描切片终止于第(2)步，下面接续补全完整 FC 证明序列）\n(3) $\\Gamma' \\vdash \\neg(A \\to B)$。 $\\quad (1)+(2)\\mathrm{rmp}$\n(4) $\\Gamma' \\vdash A$。 $\\quad (\\text{由 } (3) \\text{ 与 } T_{13}\\text{ 应用于 } \\neg A \\to (A \\to B)\\ (T_3)\\text{ 得 } \\neg(A \\to B) \\to A\\text{，再 }\\mathrm{rmp})$\n(5) $\\Gamma' \\vdash A \\to \\neg\\forall v \\neg B$。 $\\quad (\\text{前提})$\n(6) $\\Gamma' \\vdash \\neg\\forall v \\neg B$。 $\\quad (4)+(5)\\mathrm{rmp}$\n(7) $\\Gamma' \\vdash \\neg B$。 $\\quad (\\text{由 } (3) \\text{ 与 } T_{12}\\text{ 应用于 } B \\to (A \\to B)\\ (A_1)\\text{ 得 } \\neg(A \\to B) \\to \\neg B\\text{，再 }\\mathrm{rmp})$\n(8) $\\Gamma' \\vdash \\forall v \\neg B$。 $\\quad (7)+\\text{定理5.39}$（因 $v$ 在 $A$ 中无自由出现，故 $v$ 不在 $\\Gamma'$ 的任何公式中自由出现）\n由(6)和(8)知 $\\Gamma'$ 不一致，故由反证法（定理5.42）得 $A \\to \\neg\\forall v \\neg B \\vdash \\neg\\forall v \\neg(A \\to B)$，即 $A \\to \\exists v B \\vdash \\exists v(A \\to B)$；再由 FC 演绎定理（定理5.40）得 $\\vdash (A \\to \\exists v B) \\to \\exists v(A \\to B)$。",
      "note": "原书 P160 扫描页末仅印至第(2)步，后续第(3)-(8)步及结论为严谨参考解答补全。"
    },
    {
      "id": "tb_ch05_01",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第5章习题第1题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "命题逻辑",
        "重言式",
        "真值表"
      ],
      "question": "证明 $A \\to (B \\to A)$ 是重言式。",
      "answer": "$A$ 假时，外层蕴涵为真。$A$ 真时，内层 $B \\to A$ 为真，外层仍为真。",
      "note": "即命题演算 PC 的公理 1（蕴涵肯定律）。"
    },
    {
      "id": "tb_ch05_02",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第5章习题第2题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "命题逻辑",
        "语义蕴涵",
        "等值演算"
      ],
      "question": "证明 $A \\to (B \\to C)$ 蕴涵 $(A \\land B) \\to C$。",
      "answer": "若 $A \\land B$ 为真，由前一个公式与 $A$ 得 $B \\to C$，再由 $B$ 得 $C$。若 $A \\land B$ 为假，结论本身即真。事实上两式都等价于 $\\neg A \\lor \\neg B \\lor C$。",
      "note": "此等价关系常用于自然演绎与等值变换中的输出律/输入律。"
    },
    {
      "id": "tb_ch05_03",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第5章习题第3题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "析取范式",
        "合取范式",
        "等值演算"
      ],
      "question": "分别求下列公式的析取范式和合取范式。\n（1）$\\neg(P \\to Q) \\land (R \\to \\neg S)$。\n（2）$\\neg(P \\lor Q) \\to (P \\land Q)$。",
      "answer": "（1）消去蕴涵并化去双否定，得合取范式 $P \\land \\neg Q \\land (\\neg R \\lor \\neg S)$。分配最后的析取项，得析取范式 $(P \\land \\neg Q \\land \\neg R) \\lor (P \\land \\neg Q \\land \\neg S)$。\n（2）消去蕴涵得 $(P \\lor Q) \\lor (P \\land Q)$，吸收为 $P \\lor Q$。它既是由两个单文字项组成的析取范式，也是只有一个子句的合取范式。",
      "note": ""
    },
    {
      "id": "tb_ch05_04",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第5章习题第4题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "主析取范式",
        "主合取范式",
        "极小项"
      ],
      "question": "求主析取范式和主合取范式。\n（1）$P \\to (P \\land Q)$。\n（2）$(P \\to (P \\land Q)) \\lor R$。",
      "answer": "（1）公式化为 $\\neg P \\lor Q$，按 $P, Q$ 顺序，取真行 $00, 01, 11$ 生成主析取范式 $(\\neg P \\land \\neg Q) \\lor (\\neg P \\land Q) \\lor (P \\land Q)$。唯一假行 $10$ 生成主合取范式 $(\\neg P \\lor Q)$。\n（2）公式化为 $\\neg P \\lor Q \\lor R$。按 $P, Q, R$ 顺序，主析取范式为 $\\bigvee_{i \\in \\{0,1,2,3,5,6,7\\}} m_i$，其中 $m_i$ 是按 $i$ 的三位二进制逐位取文字后合取，$0$ 取否定、$1$ 取原变量，例如 $m_5 = P \\land \\neg Q \\land R$。唯一假行是 $100$，主合取范式为 $(\\neg P \\lor Q \\lor R)$。",
      "note": "注意 $m_i$ 与成假赋值编码 $M_i$ 间的对应关系切勿弄反。"
    },
    {
      "id": "tb_ch05_05",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第5章习题第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "命题演算PC",
        "演绎定理",
        "形式证明"
      ],
      "question": "在 PC 中证明下列各式。\n（1）$\\vdash (A \\to (A \\to B)) \\to (A \\to B)$。\n（2）$\\neg A \\vdash A \\to B$。\n（3）$\\vdash ((A \\to B) \\to A) \\to A$。\n（4）$\\vdash ((A \\to B) \\to C) \\to ((C \\to A) \\to A)$。\n（5）$\\vdash (\\neg C \\to (A \\to B)) \\to ((B \\to C) \\to (A \\to C))$。",
      "answer": "以下用 PC 的演绎定理撤销临时假设，用“由 $P, P \\to Q$ 得 $Q$”作为分离规则，也使用经典否定的导出规则（矛盾推出任意式，归谬撤销否定假设）。\n（1）假设 $A \\to (A \\to B)$ 再假设 $A$，连续两次用 $A$ 作分离得到 $B$，撤销两个假设。\n（2）在前提 $\\neg A$ 下假设 $A$，矛盾推出 $B$，撤销 $A$。所用爆炸律可在 PC 中由 $\\neg A \\to (\\neg B \\to \\neg A)$ 与经典逆否公理 $(\\neg B \\to \\neg A) \\to (A \\to B)$ 得出。\n（3）假设 $(A \\to B) \\to A$。暂设 $\\neg A$，由（2）得 $A \\to B$，分离得 $A$，矛盾。归谬得 $A$，撤销最初假设。\n（4）假设 $(A \\to B) \\to C$ 和 $C \\to A$。暂设 $A \\to B$，两次分离得 $A$，撤销该暂设而得 $(A \\to B) \\to A$。用（3）得 $A$，再撤销最初两个假设。\n（5）假设 $\\neg C \\to (A \\to B)$、$B \\to C$ 和 $A$。暂设 $\\neg C$，依次分离得 $A \\to B$、$B$、$C$。归谬得 $C$，按相反顺序撤销最初三个假设。",
      "note": "第（3）式即皮尔士定律（Peirce's law），第（2）式为爆炸律。"
    },
    {
      "id": "tb_ch05_06",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第5章习题第6题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "命题演算PC",
        "演绎定理",
        "逆否律"
      ],
      "question": "用演绎定理在 PC 中证明：\n（1）$\\vdash (B \\to A) \\to (\\neg A \\to \\neg B)$；\n（2）$\\vdash (A \\to B) \\to ((B \\to C) \\to (A \\to C))$。",
      "answer": "（1）先假设 $B \\to A, \\neg A$。若再假设 $B$，分离得到 $A$，与 $\\neg A$ 矛盾，故得 $\\neg B$。两次使用演绎定理先撤销 $\\neg A$，再撤销 $B \\to A$。\n（2）假设 $A \\to B, B \\to C, A$，依次分离得 $B, C$。三次使用演绎定理，按 $A, B \\to C, A \\to B$ 的顺序撤销假设。",
      "note": ""
    },
    {
      "id": "tb_ch05_07",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第5章习题第7题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "谓词演算FC",
        "量词规则",
        "辖域扩张"
      ],
      "question": "设 $A, B$ 为 FC 公式，且 $v$ 在 $A$ 中无自由出现。证明下列公式在 FC 中可推出。\n（1）$(A \\to \\exists v B) \\to \\exists v (A \\to B)$。\n（2）$\\exists v (A \\to B) \\to (A \\to \\exists v B)$。\n（3）$(\\forall v B \\to A) \\to \\exists v (B \\to A)$。\n（4）$\\exists v (B \\to A) \\to (\\forall v B \\to A)$。",
      "answer": "使用经典 FC 的量词导出规则。取见证或全称推广时用新变元 $t$，$B(t)$ 表示对自由的 $v$ 作避免捕获的替换。每问最后用演绎定理撤销外层假设。\n（1）假设 $A \\to \\exists v B$。若 $A$ 真，可从 $\\exists v B$ 取见证 $t$，由 $B(t)$ 得 $A \\to B(t)$，再引入存在量词。若 $\\neg A$，任取 $t$ 就有 $A \\to B(t)$，同样引入存在量词。两种情况均得所求。\n（2）从假设 $\\exists v (A \\to B)$ 取见证 $t$，得 $A \\to B(t)$。再假设 $A$，推出 $B(t)$ 进而 $\\exists v B$。撤销 $A$ 后，结论 $A \\to \\exists v B$ 不含见证变元。\n（3）假设 $\\forall v B \\to A$。若 $A$ 真，任取 $t$，得到 $B(t) \\to A$，引入存在量词。若 $\\neg A$，则 $\\neg \\forall v B$，即 $\\exists v \\neg B$。取其见证 $t$，由 $\\neg B(t)$ 得 $B(t) \\to A$，再引入存在量词。\n（4）从假设 $\\exists v (B \\to A)$ 取见证 $t$，得 $B(t) \\to A$。若再假设 $\\forall v B$，实例化得 $B(t)$，分离得 $A$。撤销 $\\forall v B$ 后，$\\forall v B \\to A$ 不含见证变元。",
      "note": "前束范式化简中极其关键的四组量词辖域移动公式。"
    },
    {
      "id": "tb_ch05_08",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第5章习题第8题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "谓词演算FC",
        "量词分配律",
        "双向可推导性"
      ],
      "question": "在 FC 中证明双向可推导性。\n（1）$\\forall x (A \\land B)$ 与 $\\forall x A \\land \\forall x B$。\n（2）$\\exists x (A \\lor B)$ 与 $\\exists x A \\lor \\exists x B$。",
      "answer": "（1）左推右时，取任意新变元 $t$ 实例化，拆出 $A(t), B(t)$，分别推广再合取。右推左时，拆出两个全称式，都在同一个任意 $t$ 上实例化，合成 $A(t) \\land B(t)$ 后再推广。\n（2）左推右时取见证 $t$，对 $A(t) \\lor B(t)$ 分情况。若 $A(t)$ 成立则有 $\\exists x A$，若 $B(t)$ 成立则有 $\\exists x B$，两种情况都推出所求析取。右推左也分情况，从成立的一侧取见证 $t$，引入析取得 $A(t) \\lor B(t)$，再引入存在量词。",
      "note": "全称量词对合取可分配，存在量词对析取可分配。"
    },
    {
      "id": "ppt_ch05_01",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（1.6.3节回顾）例1.17",
      "q_type": "简答题",
      "importance": 1,
      "tags": [
        "命题概念",
        "真值判定"
      ],
      "question": "判断下列句子中哪些是命题，哪些不是命题：\n(1) 篮球是圆的；\n(2) 哈尔滨是黑龙江省的省会；\n(3) $3 < 10$；\n(4) $4 = 12 - 18$；\n(5) 把门关上；\n(6) 为什么不是你！\n(7) 你要进来吗？\n(8) 今天天气真好！",
      "answer": "(1)-(4) 是命题（均为具有唯一确定真值的陈述句，其中 (1)、(2)、(3) 为真，(4) 为假）；(5)-(8) 不是命题（分别为祈使句、感叹/疑问句、疑问句、感叹句，无真假可言）。",
      "note": ""
    },
    {
      "id": "ppt_ch05_02",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（1.6.3节回顾）例1.18",
      "q_type": "填空题",
      "importance": 2,
      "tags": [
        "命题符号化",
        "复合命题",
        "蕴涵词"
      ],
      "question": "令 $P_1 =$“山无陵”，$P_2 =$“江水为竭”，$P_3 =$“冬雷震震”，$P_4 =$“夏雨雪”，$P_5 =$“天地合”，$Q =$“敢与君绝”，则语句“山无陵，江水为竭，冬雷震震，夏雨雪，天地合，乃敢与君绝。”可以符号化为什么？",
      "answer": "可以符号化为 $Q \\to P_1 \\land P_2 \\land P_3 \\land P_4 \\land P_5$。",
      "note": "易错点：“……乃……”表示必要条件（只有前五件事全部成立才敢与君绝），因此 $Q$ 为前件、$P_1 \\land P_2 \\land P_3 \\land P_4 \\land P_5$ 为后件，切勿写反蕴涵方向。"
    },
    {
      "id": "ppt_ch05_03",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（1.6.5节回顾）例1.20",
      "q_type": "简答题",
      "importance": 1,
      "tags": [
        "谓词逻辑",
        "三段论",
        "逻辑符号化"
      ],
      "question": "苏格拉底三段论的逻辑描述：假设 $H(x)$ 表示“$x$ 是人”，$M(x)$ 表示“$x$ 是要死的”，$s$ 表示“苏格拉底”，请将苏格拉底三段论形式化地描述。",
      "answer": "苏格拉底三段论可以形式化地描述为：$$\\{\\forall x(H(x) \\to M(x)),\\ H(s)\\} \\Rightarrow M(s)$$",
      "note": ""
    },
    {
      "id": "ppt_ch05_04",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.1.1节）例5.1",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "永真式",
        "永假式",
        "可满足式",
        "指派"
      ],
      "question": "设 $A, B, C \\in F$，判别公式 $A \\lor \\neg A$、$A \\land \\neg A$、$A \\to (B \\to C)$ 以及 $(A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))$ 的真值类型（永真式、永假式或可满足式）。",
      "answer": "【参考解答】可通过列真值表或利用递归定义式计算真值：\n1. $A \\lor \\neg A$：对任意指派，$A$ 与 $\\neg A$ 必有一真，故其真值恒为 $1$，是永真（重言）式（也是可满足式）。\n2. $A \\land \\neg A$：对任意指派，$A$ 与 $\\neg A$ 必有一假，故其真值恒为 $0$，是永假（矛盾）式。\n3. $A \\to (B \\to C)$：当取指派 $I(A)=1, I(B)=1, I(C)=0$ 时，公式真值为 $0$；当取指派 $I(A)=0$ 时，公式真值为 $1$，故为可满足式（非永真）。\n4. $(A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))$：对所有 $8$ 种指派真值均为 $1$（见例5.3），故为永真（重言）式。",
      "note": ""
    },
    {
      "id": "ppt_ch05_05",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.1.1节）例5.2",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "指派",
        "真值计算",
        "PC公理A1"
      ],
      "question": "设 $A, B \\in F$，使用计算公式法求 $B \\to (A \\to B)$ 的真值。",
      "answer": "【参考解答】对公式中变元的任意指派 $I$，按真值函数递归定义计算：\n1. 若 $I(B) = 0$，由蕴涵词定义知 $I(B \\to (A \\to B)) = 1$；\n2. 若 $I(B) = 1$，则无论 $I(A)$ 取 $0$ 或 $1$，均有 $I(A \\to B) = 1$，从而 $I(B \\to (A \\to B)) = 1$。\n综上，对任意指派 $I$，公式 $B \\to (A \\to B)$ 的真值恒为 $1$（永真式）。",
      "note": "该公式即命题演算形式系统 PC 中的公理模式 A1。"
    },
    {
      "id": "ppt_ch05_06",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.1.1节）例5.3",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "真值表",
        "永真式",
        "PC公理A2"
      ],
      "question": "设 $A, B, C \\in F$，使用真值表判断 $(A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))$ 的真值。",
      "answer": "【参考解答】列出该公式的真值表如下（记 $D = A \\to (B \\to C)$，$E = (A \\to B) \\to (A \\to C)$）：\n\n| $A$ | $B$ | $C$ | $B \\to C$ | $D$ | $A \\to B$ | $A \\to C$ | $E$ | $D \\to E$ |\n|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|\n| 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |\n| 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |\n| 0 | 1 | 0 | 0 | 1 | 1 | 1 | 1 | 1 |\n| 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |\n| 1 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 1 |\n| 1 | 0 | 1 | 1 | 1 | 0 | 1 | 1 | 1 |\n| 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 |\n| 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |\n\n由真值表可见，公式对全部 $8$ 种指派均取真值 $1$，为永真式。\n（原 PPT 注记：从真值表可以看出，如果 $\\alpha$ 弄假 $D$，则 $\\alpha$ 弄真 $D \\to ((A \\to B) \\to (A \\to C))$。显然指派 $110$ 弄假 $A \\to (B \\to C)$，同理可得，$\\neg A, \\neg B, C, B \\to C, A \\to C, \\neg(A \\to B), \\neg(B \\to A), \\neg(C \\to A), \\neg(C \\to B), B \\to (A \\to C), (B \\to A) \\to C, (A \\to B) \\to C$ 均蕴含 $(A \\to B) \\to (A \\to C)$。）",
      "note": "该公式即命题演算形式系统 PC 中的公理模式 A2。"
    },
    {
      "id": "ppt_ch05_07",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.1.1节）例5.4",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "谓词逻辑",
        "解释",
        "真值计算"
      ],
      "question": "设 $A = \\forall x(P(x) \\to (P(a) \\to Q(x))) \\to ((P(b) \\to \\forall x P(x)) \\to Q(a))$，解释 $I = (D, C, \\alpha, F, \\delta_f, \\mathcal{P}, \\delta_P, V, \\sigma)$，其中 $D$ 是与 $\\mathbb{N}$ 有关的论域（取 $D = \\mathbb{N}$），$C = \\{a, b\\}$，$\\alpha(a) = 3$，$\\alpha(b) = 8$，$F = \\varnothing$，$\\delta_f = \\varnothing$，$\\mathcal{P} = \\{P, Q\\}$，$\\delta_P(P(x)) =$“$x > 2$”，$\\delta_P(Q(x)) =$“$\\exists y \\in D,\\ x = y^2$”，$V = \\{x\\}$，$\\sigma(x) = d$，求 $A$ 在解释 $I$ 下的真值。",
      "answer": "【参考解答】在解释 $I$ 下逐项计算真值：\n1. $P(a)$ 解释为 $3 > 2$，真值为 $1$；$P(b)$ 解释为 $8 > 2$，真值为 $1$；\n2. $Q(a)$ 解释为 $\\exists y \\in \\mathbb{N},\\ 3 = y^2$，由于 $3$ 不是完全平方数，真值为 $0$；\n3. $\\forall x P(x)$ 解释为 $\\forall x \\in \\mathbb{N}(x > 2)$，取 $x = 0$（或 $1, 2$）时 $x > 2$ 不成立，故真值为 $0$；\n4. 计算原公式后件 $(P(b) \\to \\forall x P(x)) \\to Q(a)$：因为 $P(b)$ 为 $1$ 而 $\\forall x P(x)$ 为 $0$，所以 $P(b) \\to \\forall x P(x)$ 的真值为 $0$；前件为假，故 $(P(b) \\to \\forall x P(x)) \\to Q(a)$ 的真值为 $1$。\n5. 计算原公式前件 $\\forall x(P(x) \\to (P(a) \\to Q(x)))$：取 $x = 3$ 时，$P(3)$ 为 $1$，$P(a)$ 为 $1$，而 $Q(3)$ 为 $0$，故该蕴涵式为 $0$，从而 $\\forall x(P(x) \\to (P(a) \\to Q(x)))$ 的真值为 $0$。\n综上，无论从前件为假还是从后件为真均可判定，公式 $A$ 在解释 $I$ 下的命题 $A_I$ 真值为真（$1$）。",
      "note": ""
    },
    {
      "id": "ppt_ch05_08",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.1.2节）例5.5",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "逻辑蕴涵",
        "逻辑推论",
        "指派"
      ],
      "question": "设 $A, B, C \\in F$，$\\Gamma = \\{A \\to (B \\to C),\\ B\\}$，验证 $\\neg A \\Rightarrow A \\to B$ 以及 $\\Gamma \\Rightarrow A \\to C$。",
      "answer": "【参考解答】\n1. 证明 $\\neg A \\Rightarrow A \\to B$：设指派 $I$ 弄真 $\\neg A$，则 $I(\\neg A) = 1$，即 $I(A) = 0$。由蕴涵词真值定义知 $I(A \\to B) = 1$，故 $I$ 也弄真 $A \\to B$，从而 $\\neg A \\Rightarrow A \\to B$。\n2. 证明 $\\Gamma \\Rightarrow A \\to C$：设指派 $I$ 弄真 $\\Gamma$ 中每个公式，即 $I(A \\to (B \\to C)) = 1$ 且 $I(B) = 1$。\n   - 若 $I(A) = 0$，则直接有 $I(A \\to C) = 1$；\n   - 若 $I(A) = 1$，由 $I(A \\to (B \\to C)) = 1$ 得 $I(B \\to C) = 1$，再结合 $I(B) = 1$ 得 $I(C) = 1$，从而 $I(A \\to C) = 1$。\n   故弄真 $\\Gamma$ 的所有指派均弄真 $A \\to C$，即 $\\Gamma \\Rightarrow A \\to C$。",
      "note": ""
    },
    {
      "id": "ppt_ch05_09",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.1.2节）例5.6",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "等值演算",
        "假言推理"
      ],
      "question": "利用等值演算化简公式 $(A \\land (A \\to B)) \\to B$。",
      "answer": "【参考解答】由蕴涵等值式 $A \\to B \\Leftrightarrow \\neg A \\lor B$ 开始逐次等值演算：\n$$\\begin{aligned}\n(A \\land (A \\to B)) \\to B\n&\\Leftrightarrow (A \\land (\\neg A \\lor B)) \\to B \\\\\n&\\Leftrightarrow ((A \\land \\neg A) \\lor (A \\land B)) \\to B \\\\\n&\\Leftrightarrow (0 \\lor (A \\land B)) \\to B \\\\\n&\\Leftrightarrow (A \\land B) \\to B \\\\\n&\\Leftrightarrow \\neg(A \\land B) \\lor B \\\\\n&\\Leftrightarrow (\\neg A \\lor \\neg B) \\lor B \\\\\n&\\Leftrightarrow \\neg A \\lor (\\neg B \\lor B) \\\\\n&\\Leftrightarrow \\neg A \\lor 1 \\\\\n&\\Leftrightarrow 1\n\\end{aligned}$$\n即该公式逻辑等价于永真式 $1$。",
      "note": ""
    },
    {
      "id": "ppt_ch05_10",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.1.2节）例5.7",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "等值演算",
        "谓词逻辑",
        "量词等价式"
      ],
      "question": "利用等值演算化简谓词公式 $(\\exists x P(x) \\to \\exists x Q(x)) \\to \\exists x(P(x) \\to Q(x))$。",
      "answer": "【参考解答】利用蕴涵等值式、德摩根律及存在量词对析取的分配律 $\\exists x(A(x) \\lor B(x)) \\Leftrightarrow \\exists x A(x) \\lor \\exists x B(x)$ 进行演算：\n$$\\begin{aligned}\n(\\exists x P(x) \\to \\exists x Q(x)) \\to \\exists x(P(x) \\to Q(x))\n&\\Leftrightarrow \\neg(\\neg \\exists x P(x) \\lor \\exists x Q(x)) \\lor \\exists x(\\neg P(x) \\lor Q(x)) \\\\\n&\\Leftrightarrow (\\exists x P(x) \\land \\neg \\exists x Q(x)) \\lor (\\exists x \\neg P(x) \\lor \\exists x Q(x)) \\\\\n&\\Leftrightarrow ((\\exists x P(x) \\land \\neg \\exists x Q(x)) \\lor \\exists x Q(x)) \\lor \\exists x \\neg P(x) \\\\\n&\\Leftrightarrow ((\\exists x P(x) \\lor \\exists x Q(x)) \\land (\\neg \\exists x Q(x) \\lor \\exists x Q(x))) \\lor \\exists x \\neg P(x) \\\\\n&\\Leftrightarrow ((\\exists x P(x) \\lor \\exists x Q(x)) \\land 1) \\lor \\exists x \\neg P(x) \\\\\n&\\Leftrightarrow (\\exists x P(x) \\lor \\exists x \\neg P(x)) \\lor \\exists x Q(x) \\\\\n&\\Leftrightarrow \\exists x(P(x) \\lor \\neg P(x)) \\lor \\exists x Q(x) \\\\\n&\\Leftrightarrow 1 \\lor \\exists x Q(x) \\quad (\\text{因论域非空}) \\\\\n&\\Leftrightarrow 1\n\\end{aligned}$$\n即该谓词公式为永真式。",
      "note": "注意：在谓词逻辑中论域 $D \\neq \\varnothing$，因此 $\\exists x(P(x) \\lor \\neg P(x)) \\Leftrightarrow \\exists x(1) \\Leftrightarrow 1$。"
    },
    {
      "id": "ppt_ch05_11",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.1.3节）例5.8",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "对偶式",
        "内否式",
        "限制性公式"
      ],
      "question": "设 $A = \\neg((B \\land C) \\lor \\neg D)$，求 $A$ 的对偶式 $A^*$ 与内否式 $A^\\neg$。",
      "answer": "【参考解答】\n1. 对偶式 $A^*$：将限制性公式 $A$ 中的 $\\land$ 与 $\\lor$ 互换（常量 $0$ 与 $1$ 互换），否定词不变，得：$$A^* = \\neg((B \\lor C) \\land \\neg D)$$\n2. 内否式 $A^\\neg$：将 $A$ 中每个原子命题符号替换为其否定，得：$$A^\\neg = \\neg((\\neg B \\land \\neg C) \\lor \\neg\\neg D)$$（亦可用定理5.7逐层展开：$A^\\neg \\Leftrightarrow \\neg((B \\land C)^\\neg \\lor (\\neg D)^\\neg) \\Leftrightarrow \\neg((B^\\neg \\land C^\\neg) \\lor \\neg D^\\neg) = \\neg((\\neg B \\land \\neg C) \\lor \\neg\\neg D) \\Leftrightarrow \\neg((\\neg B \\land \\neg C) \\lor D)$。）",
      "note": "可借此验证定理5.7(5)：$(A^*)^\\neg = \\neg((\\neg B \\lor \\neg C) \\land \\neg\\neg D) \\Leftrightarrow (B \\land C) \\lor \\neg D \\Leftrightarrow \\neg A$。"
    },
    {
      "id": "ppt_ch05_12",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.1.4节）例5.9",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "二元真值函数",
        "异或",
        "与非",
        "或非"
      ],
      "question": "$2$ 元真值函数共有 $16$ 种。请写出异或词 $\\oplus$（$f_7$）、或非词 $\\downarrow$（$f_9$）和与非词 $\\uparrow$（$f_{15}$）的真值表及与标准联结词的等价表示。",
      "answer": "等价表示：\n- 异或词：$f_7(A, B) = A \\oplus B = \\neg(A \\leftrightarrow B)$\n- 或非词：$f_9(A, B) = A \\downarrow B = \\neg(A \\lor B)$\n- 与非词：$f_{15}(A, B) = A \\uparrow B = \\neg(A \\land B)$\n\n真值表：\n\n| $A$ | $B$ | $f_2(A \\land B)$ | $f_7(A \\oplus B)$ | $f_8(A \\lor B)$ | $f_9(A \\downarrow B)$ | $f_{10}(A \\leftrightarrow B)$ | $f_{14}(A \\to B)$ | $f_{15}(A \\uparrow B)$ |\n|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|\n| 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |\n| 0 | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 1 |\n| 1 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 1 |\n| 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 0 |",
      "note": ""
    },
    {
      "id": "ppt_ch05_13",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.1.4节）例5.10",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "联结词完备集",
        "最小联结词完备集",
        "等值转换"
      ],
      "question": "说明 $\\Omega = \\{\\lor, \\land, \\neg\\}$ 是一个联结词完备集，并证明 $\\{\\neg, \\land\\}$、$\\{\\neg, \\lor\\}$、$\\{\\neg, \\to\\}$、$\\{\\uparrow\\}$、$\\{\\downarrow\\}$ 均是最小联结词完备集。",
      "answer": "【参考解答】\n1. 任意含有 $n$ 元真值函数 $f$ 的命题公式都存在与之等价的主析取范式（或主合取范式），而主范式中仅用到联结词 $\\lor, \\land, \\neg$，故 $\\Omega = \\{\\lor, \\land, \\neg\\}$ 是联结词完备集。\n2. 要证一个集合是最小联结词完备集，只需证：（a）它能表出 $\\{\\lor, \\land, \\neg\\}$（或已知完备集）；（b）去掉任一联结词后的真子集不再完备。\n   - $\\{\\neg, \\land\\}$：由 $A \\lor B \\Leftrightarrow \\neg(\\neg A \\land \\neg B)$ 知其完备；真子集 $\\{\\neg\\}$ 只能表出一元函数，真子集 $\\{\\land\\}$ 在全 $1$ 指派下恒为 $1$（保真性），无法表出 $\\neg A$，故为最小联结词完备集。\n   - $\\{\\neg, \\lor\\}$：由 $A \\land B \\Leftrightarrow \\neg(\\neg A \\lor \\neg B)$ 知其完备；真子集 $\\{\\neg\\}$ 与 $\\{\\lor\\}$（保 $1$ 性）均不完备，故为最小联结词完备集。\n   - $\\{\\neg, \\to\\}$：由 $A \\lor B \\Leftrightarrow \\neg A \\to B$，$A \\land B \\Leftrightarrow \\neg(A \\to \\neg B)$ 知其完备；真子集 $\\{\\neg\\}$ 与 $\\{\\to\\}$（全 $1$ 指派下恒为 $1$，保 $1$ 性）均不完备，故为最小联结词完备集。\n   - $\\{\\uparrow\\}$：$\\neg A \\Leftrightarrow A \\uparrow A$，$A \\land B \\Leftrightarrow (A \\uparrow B) \\uparrow (A \\uparrow B)$，$A \\lor B \\Leftrightarrow (A \\uparrow A) \\uparrow (B \\uparrow B)$；它是单元集，真子集为空集，必为最小联结词完备集。\n   - $\\{\\downarrow\\}$：$\\neg A \\Leftrightarrow A \\downarrow A$，$A \\lor B \\Leftrightarrow (A \\downarrow B) \\downarrow (A \\downarrow B)$，$A \\land B \\Leftrightarrow (A \\downarrow A) \\downarrow (B \\downarrow B)$；它是单元集，真子集为空集，必为最小联结词完备集。",
      "note": "高频考点：常考给出某联结词集合，要求证明其为（或不为）最小联结词完备集；证明不完备的常用性质有保 $1$ 性、保 $0$ 性、单调性、线性性等。"
    },
    {
      "id": "ppt_ch05_14",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.2.1节）例5.11",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "合取范式",
        "析取范式",
        "范式化简"
      ],
      "question": "求公式 $(P \\land Q) \\to (\\neg Q \\land R)$ 的合取范式和析取范式。",
      "answer": "1. 求合取范式：\n$$\\begin{aligned}\n(P \\land Q) \\to (\\neg Q \\land R)\n&\\Leftrightarrow \\neg(P \\land Q) \\lor (\\neg Q \\land R) \\\\\n&\\Leftrightarrow (\\neg P \\lor \\neg Q) \\lor (\\neg Q \\land R) \\\\\n&\\Leftrightarrow ((\\neg P \\lor \\neg Q) \\lor \\neg Q) \\land ((\\neg P \\lor \\neg Q) \\lor R) \\\\\n&\\Leftrightarrow (\\neg P \\lor \\neg Q) \\land (\\neg P \\lor \\neg Q \\lor R)\n\\end{aligned}$$\n此即为合取范式。\n2. 【参考解答】求析取范式：由上述第二步直接去掉括号，得\n$$(\\neg P \\lor \\neg Q) \\lor (\\neg Q \\land R) \\Leftrightarrow \\neg P \\lor \\neg Q \\lor (\\neg Q \\land R)$$\n已为析取范式；利用吸收律 $\\neg Q \\lor (\\neg Q \\land R) \\Leftrightarrow \\neg Q$，可进一步化简为最简析取范式 $\\neg P \\lor \\neg Q$。",
      "note": ""
    },
    {
      "id": "ppt_ch05_15",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.2.2节）例5.12",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "主合取范式",
        "主析取范式",
        "极大项",
        "极小项"
      ],
      "question": "求 $A \\land B$ 的主合取范式，求 $A \\to B$ 的主析取范式。",
      "answer": "【参考解答】\n1. 求 $A \\land B$（关于变元 $A, B$）的主合取范式：\n$$\\begin{aligned}\nA \\land B\n&\\Leftrightarrow (A \\lor (B \\land \\neg B)) \\land (B \\lor (A \\land \\neg A)) \\\\\n&\\Leftrightarrow (A \\lor B) \\land (A \\lor \\neg B) \\land (A \\lor B) \\land (\\neg A \\lor B) \\\\\n&\\Leftrightarrow (A \\lor B) \\land (A \\lor \\neg B) \\land (\\neg A \\lor B)\n\\end{aligned}$$\n即 $M_0 \\land M_1 \\land M_2$。\n2. 求 $A \\to B$（关于变元 $A, B$）的主析取范式：\n$$\\begin{aligned}\nA \\to B\n&\\Leftrightarrow \\neg A \\lor B \\\\\n&\\Leftrightarrow (\\neg A \\land (B \\lor \\neg B)) \\lor ((A \\lor \\neg A) \\land B) \\\\\n&\\Leftrightarrow (\\neg A \\land B) \\lor (\\neg A \\land \\neg B) \\lor (A \\land B) \\lor (\\neg A \\land B) \\\\\n&\\Leftrightarrow (\\neg A \\land \\neg B) \\lor (\\neg A \\land B) \\lor (A \\land B)\n\\end{aligned}$$\n即 $m_0 \\lor m_1 \\lor m_3$。",
      "note": ""
    },
    {
      "id": "ppt_ch05_16",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.2.2节）例5.13",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "主合取范式",
        "主析取范式",
        "对偶互补关系"
      ],
      "question": "利用主合取范式与主析取范式的关系，求 $(A \\land B) \\to (\\neg B \\land C)$ 的主合取范式和主析取范式。",
      "answer": "1. 主合取范式：\n$$(A \\land B) \\to (\\neg B \\land C) \\Leftrightarrow (\\neg A \\lor \\neg B) \\lor (\\neg B \\land C) \\Leftrightarrow (\\neg A \\lor \\neg B \\lor \\neg B) \\land (\\neg A \\lor \\neg B \\lor C) \\dots$$\n经补全变元 $C$（或化简）：\n$$\\begin{aligned}\n(A \\land B) \\to (\\neg B \\land C)\n&\\Leftrightarrow (\\neg A \\lor \\neg B \\lor (C \\land \\neg C)) \\land (\\neg A \\lor \\neg B \\lor C) \\\\\n&\\Leftrightarrow (\\neg A \\lor \\neg B \\lor C) \\land (\\neg A \\lor \\neg B \\lor \\neg C)\n\\end{aligned}$$\n即为主合取范式（$M_6 \\land M_7$）。\n2. 【参考解答】由主合取范式与主析取范式的关系，将所有未出现于主合取范式中的极大项合取并取否定，即：\n$$\\neg[(A \\lor B \\lor C) \\land (A \\lor B \\lor \\neg C) \\land (A \\lor \\neg B \\lor C) \\land (A \\lor \\neg B \\lor \\neg C) \\land (\\neg A \\lor B \\lor C) \\land (\\neg A \\lor B \\lor \\neg C)]$$\n由德摩根律及双否律展开，得主析取范式为：\n$$(\\neg A \\land \\neg B \\land \\neg C) \\lor (\\neg A \\land \\neg B \\land C) \\lor (\\neg A \\land B \\land \\neg C) \\lor (\\neg A \\land B \\land C) \\lor (A \\land \\neg B \\land \\neg C) \\lor (A \\land \\neg B \\land C)$$\n（即 $m_0 \\lor m_1 \\lor m_2 \\lor m_3 \\lor m_4 \\lor m_5$）。",
      "note": "易错点：注意极大项中 $0$ 对应正文字（如 $A$），$1$ 对应负文字（如 $\\neg A$），而极小项恰好相反（$0$ 对应 $\\neg A$，$1$ 对应 $A$）。"
    },
    {
      "id": "ppt_ch05_17",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.2.3节）例5.15",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "前束范式",
        "约束变元换名",
        "量词辖域扩张"
      ],
      "question": "求如下谓词公式的前束范式：$$\\forall x P(x, y) \\to (\\forall x Q(x) \\to \\exists y P(y, z))$$",
      "answer": "【参考解答】\n1. 对约束变元换名，使公式中出现的各变元互不相同：将第一个 $\\forall x$ 的约束变元换名为 $u$，第二个 $\\forall x$ 的约束变元换名为 $v$，将 $\\exists y$ 的约束变元换名为 $w$（避开自由变元 $y, z$），得：$$\\forall u P(u, y) \\to (\\forall v Q(v) \\to \\exists w P(w, z))$$\n2. 消去蕴涵词并利用量词否定与量词辖域扩张等价式提取量词：\n$$\\begin{aligned}\n\\forall u P(u, y) \\to (\\forall v Q(v) \\to \\exists w P(w, z))\n&\\Leftrightarrow \\neg \\forall u P(u, y) \\lor (\\neg \\forall v Q(v) \\lor \\exists w P(w, z)) \\\\\n&\\Leftrightarrow \\exists u \\neg P(u, y) \\lor \\exists v \\neg Q(v) \\lor \\exists w P(w, z) \\\\\n&\\Leftrightarrow \\exists u \\exists v \\exists w (\\neg P(u, y) \\lor \\neg Q(v) \\lor P(w, z))\n\\end{aligned}$$\n母式 $\\neg P(u, y) \\lor \\neg Q(v) \\lor P(w, z)$ 已是范式（析取范式/合取范式），故所求前束范式为 $\\exists u \\exists v \\exists w (\\neg P(u, y) \\lor \\neg Q(v) \\lor P(w, z))$。",
      "note": "易错点：$\\forall x$ 位于蕴涵前件中，提至外层时量词必须变成 $\\exists$；且 $\\exists y P(y, z)$ 与前面的自由变元 $y$ 同名，必须先换名。"
    },
    {
      "id": "ppt_ch05_18",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.3.2节）定理5.18 (T4)",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC形式系统",
        "形式证明",
        "T4",
        "双否消去"
      ],
      "question": "在命题演算形式系统 PC 中证明定理5.18（$T_4$）：$\\neg\\neg A \\vdash A$。",
      "answer": "【参考解答】在 PC 中（已知公理 $A_1, A_2, A_3$，分离规则 $\\mathrm{rmp}$，以及前置定理 $T_1: \\vdash A \\to A$、$T_2: A \\to B, B \\to C \\vdash A \\to C$、$T_3: \\vdash \\neg A \\to (A \\to B)$）证明如下：\n(1) $\\neg\\neg A$ （前提）\n(2) $\\neg\\neg A \\to (\\neg A \\to \\neg(\\neg A \\to \\neg A))$ （$T_3$，取 $\\neg A$ 代 $A$，$\\neg(\\neg A \\to \\neg A)$ 代 $B$）\n(3) $\\neg A \\to \\neg(\\neg A \\to \\neg A)$ （(1), (2), $\\mathrm{rmp}$）\n(4) $(\\neg A \\to \\neg(\\neg A \\to \\neg A)) \\to ((\\neg A \\to \\neg A) \\to A)$ （$A_3$，取 $A$ 代 $A$，$\\neg A \\to \\neg A$ 代 $B$）\n(5) $(\\neg A \\to \\neg A) \\to A$ （(3), (4), $\\mathrm{rmp}$）\n(6) $\\neg A \\to \\neg A$ （$T_1$）\n(7) $A$ （(5), (6), $\\mathrm{rmp}$）\n故 $\\neg\\neg A \\vdash A$。",
      "note": "注意演绎定理（定理5.30）位于 $T_4$ 之后，因此证明 $T_4$ 不可直接调用演绎定理，需从 $A_1, A_2, A_3, T_1, T_2, T_3$ 与 $\\mathrm{rmp}$ 推导。"
    },
    {
      "id": "ppt_ch05_19",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.3.2节）定理5.19 (T5)",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC形式系统",
        "形式证明",
        "T5",
        "A1",
        "A2"
      ],
      "question": "在命题演算形式系统 PC 中证明定理5.19（$T_5$）：$\\vdash (B \\to C) \\to ((A \\to B) \\to (A \\to C))$。",
      "answer": "【参考解答】直接利用 $A_1, A_2$ 与 $T_2$（$X \\to Y,\\ Y \\to Z \\vdash X \\to Z$）证明如下：\n(1) $(B \\to C) \\to (A \\to (B \\to C))$ （$A_1$）\n(2) $(A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))$ （$A_2$）\n(3) $(B \\to C) \\to ((A \\to B) \\to (A \\to C))$ （(1), (2), $T_2$）\n故 $\\vdash (B \\to C) \\to ((A \\to B) \\to (A \\to C))$。",
      "note": "若不直接引用 $T_2$，可展开 $T_2$ 的 5 步 $A_1, A_2, \\mathrm{rmp}$ 推导（即用 $A_1$ 将 $A_2$ 置于 $(B \\to C) \\to \\cdots$ 之下再用 $A_2$ 与 $\\mathrm{rmp}$）。"
    },
    {
      "id": "ppt_ch05_20",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.3.2节）定理5.20 (T6)",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC形式系统",
        "形式证明",
        "T6",
        "前提交换律"
      ],
      "question": "在命题演算形式系统 PC 中证明定理5.20（$T_6$）：$\\vdash (A \\to (B \\to C)) \\to (B \\to (A \\to C))$。",
      "answer": "【参考解答】证明如下：\n(1) $(A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))$ （$A_2$）\n(2) $(B \\to (A \\to B)) \\to ((B \\to ((A \\to B) \\to (A \\to C))) \\to (B \\to (A \\to C)))$ （$A_2$）\n(3) $B \\to (A \\to B)$ （$A_1$）\n(4) $(B \\to ((A \\to B) \\to (A \\to C))) \\to (B \\to (A \\to C))$ （(2), (3), $\\mathrm{rmp}$）\n(5) $((A \\to B) \\to (A \\to C)) \\to (B \\to ((A \\to B) \\to (A \\to C)))$ （$A_1$）\n(6) $((A \\to B) \\to (A \\to C)) \\to (B \\to (A \\to C))$ （(5), (4), $T_2$）\n(7) $(A \\to (B \\to C)) \\to (B \\to (A \\to C))$ （(1), (6), $T_2$）\n故 $\\vdash (A \\to (B \\to C)) \\to (B \\to (A \\to C))$。",
      "note": "关键细节：$T_7$ 是在 $T_6$ 之后才证明的（定理5.21），因此证明 $T_6$ 时不能引用 $T_7$；上述第(2)-(6)步仅用 $A_1, A_2, T_2, \\mathrm{rmp}$ 即完成了过渡。"
    },
    {
      "id": "ppt_ch05_21",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.3.2节）例5.16 (T3')",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC形式系统",
        "形式证明",
        "T3'",
        "T6"
      ],
      "question": "在命题演算形式系统 PC 中证明例5.16（$T_{3'}$）：$\\vdash A \\to (\\neg A \\to B)$。",
      "answer": "【参考解答】证明如下：\n(1) $\\neg A \\to (A \\to B)$ （$T_3$）\n(2) $(\\neg A \\to (A \\to B)) \\to (A \\to (\\neg A \\to B))$ （$T_6$）\n(3) $A \\to (\\neg A \\to B)$ （(1), (2), $\\mathrm{rmp}$）\n故 $\\vdash A \\to (\\neg A \\to B)$。",
      "note": ""
    },
    {
      "id": "ppt_ch05_22",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.3.2节）定理5.21 (T7)",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC形式系统",
        "形式证明",
        "T7",
        "假言三段论"
      ],
      "question": "在命题演算形式系统 PC 中证明定理5.21（$T_7$）：$\\vdash (A \\to B) \\to ((B \\to C) \\to (A \\to C))$。",
      "answer": "【参考解答】证明如下：\n(1) $(B \\to C) \\to ((A \\to B) \\to (A \\to C))$ （$T_5$）\n(2) $((B \\to C) \\to ((A \\to B) \\to (A \\to C))) \\to ((A \\to B) \\to ((B \\to C) \\to (A \\to C)))$ （$T_6$）\n(3) $(A \\to B) \\to ((B \\to C) \\to (A \\to C))$ （(1), (2), $\\mathrm{rmp}$）\n故 $\\vdash (A \\to B) \\to ((B \\to C) \\to (A \\to C))$。",
      "note": ""
    },
    {
      "id": "ppt_ch05_23",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.3.2节）例5.17",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC形式系统",
        "形式证明",
        "A2",
        "T6",
        "T1"
      ],
      "question": "在命题演算形式系统 PC 中证明例5.17：$\\vdash (A \\to (A \\to B)) \\to (A \\to B)$。",
      "answer": "【参考解答】证明如下：\n(1) $(A \\to (A \\to B)) \\to ((A \\to A) \\to (A \\to B))$ （$A_2$）\n(2) $((A \\to (A \\to B)) \\to ((A \\to A) \\to (A \\to B))) \\to ((A \\to A) \\to ((A \\to (A \\to B)) \\to (A \\to B)))$ （$T_6$）\n(3) $(A \\to A) \\to ((A \\to (A \\to B)) \\to (A \\to B))$ （(1), (2), $\\mathrm{rmp}$）\n(4) $A \\to A$ （$T_1$）\n(5) $(A \\to (A \\to B)) \\to (A \\to B)$ （(3), (4), $\\mathrm{rmp}$）\n故 $\\vdash (A \\to (A \\to B)) \\to (A \\to B)$。",
      "note": "本例是紧接其后的定理5.22（$T_8$）的关键引理；在学会演绎定理后，亦可先证 $A \\to (A \\to B), A \\vdash B$ 再两次使用演绎定理。"
    },
    {
      "id": "ppt_ch05_24",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.3.2节）例5.18",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC形式系统",
        "形式证明",
        "A1",
        "T7",
        "T6"
      ],
      "question": "在命题演算形式系统 PC 中证明例5.18：$\\vdash ((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))$。",
      "answer": "【参考解答】证明如下：\n(1) $B \\to (A \\to B)$ （$A_1$）\n(2) $(B \\to (A \\to B)) \\to (((A \\to B) \\to (A \\to C)) \\to (B \\to (A \\to C)))$ （$T_7$）\n(3) $((A \\to B) \\to (A \\to C)) \\to (B \\to (A \\to C))$ （(1), (2), $\\mathrm{rmp}$）\n(4) $(B \\to (A \\to C)) \\to (A \\to (B \\to C))$ （$T_6$）\n(5) $((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))$ （(3), (4), $T_2$）\n故 $\\vdash ((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))$。",
      "note": "此即公理 $A_2$ 的逆向变形。"
    },
    {
      "id": "ppt_ch05_25",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.3.2节）定理5.22 (T8)",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC形式系统",
        "形式证明",
        "T8",
        "归谬律"
      ],
      "question": "在命题演算形式系统 PC 中证明定理5.22（$T_8$）：$\\vdash (\\neg A \\to A) \\to A$。",
      "answer": "【参考解答】证明如下：\n(1) $\\neg A \\to (A \\to \\neg(\\neg A \\to A))$ （$T_3$）\n(2) $(\\neg A \\to (A \\to \\neg(\\neg A \\to A))) \\to ((\\neg A \\to A) \\to (\\neg A \\to \\neg(\\neg A \\to A)))$ （$A_2$）\n(3) $(\\neg A \\to A) \\to (\\neg A \\to \\neg(\\neg A \\to A))$ （(1), (2), $\\mathrm{rmp}$）\n(4) $(\\neg A \\to \\neg(\\neg A \\to A)) \\to ((\\neg A \\to A) \\to A)$ （$A_3$）\n(5) $(\\neg A \\to A) \\to ((\\neg A \\to A) \\to A)$ （(3), (4), $T_2$）\n(6) $((\\neg A \\to A) \\to ((\\neg A \\to A) \\to A)) \\to ((\\neg A \\to A) \\to A)$ （例5.17）\n(7) $(\\neg A \\to A) \\to A$ （(5), (6), $\\mathrm{rmp}$）\n故 $\\vdash (\\neg A \\to A) \\to A$。",
      "note": "期末高频证明工具定理：欲证某公式 $X$，常转为证 $\\neg X \\to X$ 再配合 $T_8$。"
    },
    {
      "id": "ppt_ch05_26",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.3.2节）定理5.23 (T9)",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC形式系统",
        "形式证明",
        "T9",
        "双否消去"
      ],
      "question": "在命题演算形式系统 PC 中证明定理5.23（$T_9$）：$\\vdash \\neg\\neg A \\to A$。",
      "answer": "【参考解答】证明如下：\n(1) $\\neg\\neg A \\to (\\neg A \\to A)$ （$T_3$，以 $\\neg A$ 代 $A$，$A$ 代 $B$）\n(2) $(\\neg A \\to A) \\to A$ （$T_8$）\n(3) $\\neg\\neg A \\to A$ （(1), (2), $T_2$）\n故 $\\vdash \\neg\\neg A \\to A$。",
      "note": "若不利用 $T_2$，亦可将 (2) 用 $A_1$ 与 $A_2$ 展开，或直接使用 $T_5$、$T_7$ 与 $\\mathrm{rmp}$。"
    },
    {
      "id": "ppt_ch05_27",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.3.2节）定理5.24 (T10)",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC形式系统",
        "形式证明",
        "T10",
        "双否引入"
      ],
      "question": "在命题演算形式系统 PC 中证明定理5.24（$T_{10}$）：$\\vdash A \\to \\neg\\neg A$。",
      "answer": "【参考解答】证明如下：\n(1) $\\neg\\neg\\neg A \\to \\neg A$ （$T_9$，以 $\\neg A$ 代 $A$）\n(2) $(\\neg\\neg\\neg A \\to \\neg A) \\to (A \\to \\neg\\neg A)$ （$A_3$，以 $\\neg\\neg A$ 代 $A$，$A$ 代 $B$）\n(3) $A \\to \\neg\\neg A$ （(1), (2), $\\mathrm{rmp}$）\n故 $\\vdash A \\to \\neg\\neg A$。",
      "note": ""
    },
    {
      "id": "ppt_ch05_28",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.3.2节）例5.19 (T8')",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC形式系统",
        "形式证明",
        "T8'",
        "归谬律"
      ],
      "question": "在命题演算形式系统 PC 中证明例5.19（$T_{8'}$）：$\\vdash (A \\to \\neg A) \\to \\neg A$。",
      "answer": "【参考解答】证明如下：\n(1) $\\neg\\neg A \\to A$ （$T_9$）\n(2) $(\\neg\\neg A \\to A) \\to ((A \\to \\neg A) \\to (\\neg\\neg A \\to \\neg A))$ （$T_7$）\n(3) $(A \\to \\neg A) \\to (\\neg\\neg A \\to \\neg A)$ （(1), (2), $\\mathrm{rmp}$）\n(4) $(\\neg\\neg A \\to \\neg A) \\to \\neg A$ （$T_8$，以 $\\neg A$ 代 $A$）\n(5) $(A \\to \\neg A) \\to \\neg A$ （(3), (4), $T_2$）\n故 $\\vdash (A \\to \\neg A) \\to \\neg A$。",
      "note": ""
    },
    {
      "id": "ppt_ch05_29",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.3.2节）定理5.25 (T11)",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC形式系统",
        "形式证明",
        "T11",
        "假言易位"
      ],
      "question": "在命题演算形式系统 PC 中证明定理5.25（$T_{11}$）：$\\vdash (A \\to \\neg B) \\to (B \\to \\neg A)$。",
      "answer": "【参考解答】证明如下：\n(1) $\\neg\\neg A \\to A$ （$T_9$）\n(2) $(\\neg\\neg A \\to A) \\to ((A \\to \\neg B) \\to (\\neg\\neg A \\to \\neg B))$ （$T_7$）\n(3) $(A \\to \\neg B) \\to (\\neg\\neg A \\to \\neg B)$ （(1), (2), $\\mathrm{rmp}$）\n(4) $(\\neg\\neg A \\to \\neg B) \\to (B \\to \\neg A)$ （$A_3$，以 $\\neg A$ 代 $A$，$B$ 代 $B$）\n(5) $(A \\to \\neg B) \\to (B \\to \\neg A)$ （(3), (4), $T_2$）\n故 $\\vdash (A \\to \\neg B) \\to (B \\to \\neg A)$。",
      "note": ""
    },
    {
      "id": "ppt_ch05_30",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.3.2节）定理5.26 (T12)",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC形式系统",
        "形式证明",
        "T12",
        "假言易位"
      ],
      "question": "在命题演算形式系统 PC 中证明定理5.26（$T_{12}$）：$\\vdash (A \\to B) \\to (\\neg B \\to \\neg A)$。",
      "answer": "【参考解答】证明如下：\n(1) $B \\to \\neg\\neg B$ （$T_{10}$）\n(2) $(B \\to \\neg\\neg B) \\to ((A \\to B) \\to (A \\to \\neg\\neg B))$ （$T_5$）\n(3) $(A \\to B) \\to (A \\to \\neg\\neg B)$ （(1), (2), $\\mathrm{rmp}$）\n(4) $(A \\to \\neg\\neg B) \\to (\\neg B \\to \\neg A)$ （$T_{11}$，以 $\\neg B$ 代 $B$）\n(5) $(A \\to B) \\to (\\neg B \\to \\neg A)$ （(3), (4), $T_2$）\n故 $\\vdash (A \\to B) \\to (\\neg B \\to \\neg A)$。",
      "note": ""
    },
    {
      "id": "ppt_ch05_31",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.3.2节）定理5.27 (T13)",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC形式系统",
        "形式证明",
        "T13",
        "假言易位"
      ],
      "question": "在命题演算形式系统 PC 中证明定理5.27（$T_{13}$）：$\\vdash (\\neg A \\to B) \\to (\\neg B \\to A)$。",
      "answer": "【参考解答】证明如下：\n(1) $B \\to \\neg\\neg B$ （$T_{10}$）\n(2) $(B \\to \\neg\\neg B) \\to ((\\neg A \\to B) \\to (\\neg A \\to \\neg\\neg B))$ （$T_5$）\n(3) $(\\neg A \\to B) \\to (\\neg A \\to \\neg\\neg B)$ （(1), (2), $\\mathrm{rmp}$）\n(4) $(\\neg A \\to \\neg\\neg B) \\to (\\neg B \\to A)$ （$A_3$，以 $A$ 代 $A$，$\\neg B$ 代 $B$）\n(5) $(\\neg A \\to B) \\to (\\neg B \\to A)$ （(3), (4), $T_2$）\n故 $\\vdash (\\neg A \\to B) \\to (\\neg B \\to A)$。",
      "note": "对比记忆四组假言易位：$A_3: (\\neg A \\to \\neg B) \\to (B \\to A)$；$T_{11}: (A \\to \\neg B) \\to (B \\to \\neg A)$；$T_{12}: (A \\to B) \\to (\\neg B \\to \\neg A)$；$T_{13}: (\\neg A \\to B) \\to (\\neg B \\to A)$。"
    },
    {
      "id": "ppt_ch05_32",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.3.2节）例5.25",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC形式系统",
        "演绎定理",
        "形式证明"
      ],
      "question": "利用 PC 演绎定理（定理5.30：$\\Gamma; A \\vdash B$ 当且仅当 $\\Gamma \\vdash A \\to B$）证明下列定理：\n1. $(A \\to (B \\to C)) \\to ((C \\to D) \\to (A \\to (B \\to D)))$\n2. $((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))$\n3. $(A \\to C) \\to ((B \\to C) \\to ((\\neg A \\to B) \\to C))$",
      "answer": "【参考解答】\n1. 证明 $\\vdash (A \\to (B \\to C)) \\to ((C \\to D) \\to (A \\to (B \\to D)))$：\n   (1) $A \\to (B \\to C),\\ C \\to D,\\ A,\\ B \\vdash A \\to (B \\to C)$ （前提）\n   (2) $A \\to (B \\to C),\\ C \\to D,\\ A,\\ B \\vdash A$ （前提）\n   (3) $A \\to (B \\to C),\\ C \\to D,\\ A,\\ B \\vdash B \\to C$ （(1), (2), $\\mathrm{rmp}$）\n   (4) $A \\to (B \\to C),\\ C \\to D,\\ A,\\ B \\vdash B$ （前提）\n   (5) $A \\to (B \\to C),\\ C \\to D,\\ A,\\ B \\vdash C$ （(3), (4), $\\mathrm{rmp}$）\n   (6) $A \\to (B \\to C),\\ C \\to D,\\ A,\\ B \\vdash C \\to D$ （前提）\n   (7) $A \\to (B \\to C),\\ C \\to D,\\ A,\\ B \\vdash D$ （(5), (6), $\\mathrm{rmp}$）\n   (8) $A \\to (B \\to C),\\ C \\to D,\\ A \\vdash B \\to D$ （(7), 演绎定理）\n   (9) $A \\to (B \\to C),\\ C \\to D \\vdash A \\to (B \\to D)$ （(8), 演绎定理）\n   (10) $A \\to (B \\to C) \\vdash (C \\to D) \\to (A \\to (B \\to D))$ （(9), 演绎定理）\n   (11) $\\vdash (A \\to (B \\to C)) \\to ((C \\to D) \\to (A \\to (B \\to D)))$ （(10), 演绎定理）\n\n2. 证明 $\\vdash ((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))$：\n   (1) $(A \\to B) \\to (A \\to C),\\ A,\\ B \\vdash B \\to (A \\to B)$ （$A_1$）\n   (2) $(A \\to B) \\to (A \\to C),\\ A,\\ B \\vdash B$ （前提）\n   (3) $(A \\to B) \\to (A \\to C),\\ A,\\ B \\vdash A \\to B$ （(1), (2), $\\mathrm{rmp}$）\n   (4) $(A \\to B) \\to (A \\to C),\\ A,\\ B \\vdash (A \\to B) \\to (A \\to C)$ （前提）\n   (5) $(A \\to B) \\to (A \\to C),\\ A,\\ B \\vdash A \\to C$ （(3), (4), $\\mathrm{rmp}$）\n   (6) $(A \\to B) \\to (A \\to C),\\ A,\\ B \\vdash A$ （前提）\n   (7) $(A \\to B) \\to (A \\to C),\\ A,\\ B \\vdash C$ （(5), (6), $\\mathrm{rmp}$）\n   (8) $(A \\to B) \\to (A \\to C),\\ A \\vdash B \\to C$ （(7), 演绎定理）\n   (9) $(A \\to B) \\to (A \\to C) \\vdash A \\to (B \\to C)$ （(8), 演绎定理）\n   (10) $\\vdash ((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))$ （(9), 演绎定理）\n\n3. 证明 $\\vdash (A \\to C) \\to ((B \\to C) \\to ((\\neg A \\to B) \\to C))$：\n   (1) $A \\to C,\\ B \\to C,\\ \\neg A \\to B \\vdash \\neg A \\to B$ （前提）\n   (2) $A \\to C,\\ B \\to C,\\ \\neg A \\to B \\vdash B \\to C$ （前提）\n   (3) $A \\to C,\\ B \\to C,\\ \\neg A \\to B \\vdash \\neg A \\to C$ （(1), (2), $T_2$）\n   (4) $A \\to C,\\ B \\to C,\\ \\neg A \\to B \\vdash (\\neg A \\to C) \\to (\\neg C \\to A)$ （$T_{13}$）\n   (5) $A \\to C,\\ B \\to C,\\ \\neg A \\to B \\vdash \\neg C \\to A$ （(3), (4), $\\mathrm{rmp}$）\n   (6) $A \\to C,\\ B \\to C,\\ \\neg A \\to B \\vdash A \\to C$ （前提）\n   (7) $A \\to C,\\ B \\to C,\\ \\neg A \\to B \\vdash \\neg C \\to C$ （(5), (6), $T_2$）\n   (8) $A \\to C,\\ B \\to C,\\ \\neg A \\to B \\vdash (\\neg C \\to C) \\to C$ （$T_8$）\n   (9) $A \\to C,\\ B \\to C,\\ \\neg A \\to B \\vdash C$ （(7), (8), $\\mathrm{rmp}$）\n   (10) $A \\to C,\\ B \\to C \\vdash (\\neg A \\to B) \\to C$ （(9), 演绎定理）\n   (11) $A \\to C \\vdash (B \\to C) \\to ((\\neg A \\to B) \\to C)$ （(10), 演绎定理）\n   (12) $\\vdash (A \\to C) \\to ((B \\to C) \\to ((\\neg A \\to B) \\to C))$ （(11), 演绎定理）",
      "note": "原 PPT 第3小题末尾多了一个右括号“)))”，已按括号配对修正为 $((A \\to C) \\to ((B \\to C) \\to ((\\neg A \\to B) \\to C)))$；该式本质上即分情况证明规则 $(A \\to C) \\to ((B \\to C) \\to ((A \\lor B) \\to C))$。"
    },
    {
      "id": "ppt_ch05_33",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.3.3节）例5.26",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "PC性质定理",
        "不完全性",
        "可靠性"
      ],
      "question": "假设 $A = (P \\to Q)$，$P, Q$ 为原子变元符，证明 $\\vdash A$ 及 $\\vdash \\neg A$ 均不成立（从而说明 PC 不是完全的）。",
      "answer": "【参考解答】由 PC 的可靠性定理可知，PC 中的一切可证公式（定理）必为重言式（永真式）。\n1. 取指派 $I_1(P) = 1,\\ I_1(Q) = 0$，则 $I_1(A) = I_1(P \\to Q) = 0$，故 $A$ 不是重言式，从而 $\\not\\vdash A$；\n2. 取指派 $I_2(P) = 1,\\ I_2(Q) = 1$，则 $I_2(A) = 1$，从而 $I_2(\\neg A) = 0$，故 $\\neg A$ 不是重言式，从而 $\\not\\vdash \\neg A$。\n因此 $\\vdash A$ 及 $\\vdash \\neg A$ 均不成立，PC 不是完全的形式系统。",
      "note": ""
    },
    {
      "id": "ppt_ch05_34",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.4.2节）定理5.37",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "FC形式系统",
        "量词消去",
        "全称与存在"
      ],
      "question": "在谓词演算形式系统 FC 中证明定理5.37：$\\vdash \\forall v A \\to \\exists v A$。",
      "answer": "【参考解答】证明如下（其中 $\\exists v A$ 定义为 $\\neg \\forall v \\neg A$）：\n(1) $\\forall v A \\to A$ （FC 全称消去公理 $A_4$）\n(2) $\\forall v \\neg A \\to \\neg A$ （FC 全称消去公理 $A_4$）\n(3) $(\\forall v \\neg A \\to \\neg A) \\to (A \\to \\neg \\forall v \\neg A)$ （PC 定理 $T_{11}$）\n(4) $A \\to \\neg \\forall v \\neg A$ （(2), (3), $\\mathrm{rmp}$），即 $\\vdash A \\to \\exists v A$\n(5) $\\forall v A \\to \\exists v A$ （(1), (4), $T_2$）\n故 $\\vdash \\forall v A \\to \\exists v A$。",
      "note": ""
    },
    {
      "id": "ppt_ch05_35",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.4.2节）定理5.38",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "FC形式系统",
        "全称推广",
        "结构归纳"
      ],
      "question": "在谓词演算形式系统 FC 中证明定理5.38（全称推广）：对 FC 中任意公式 $A$ 和变元 $v$，若 $\\vdash A$，则 $\\vdash \\forall v A$。",
      "answer": "【参考解答】对 $A$ 的证明长度 $k$ 施数学归纳法（原 PPT 提示：施归纳于 $A$ 的证明长度 $k$）：\n1. 奠基（$k = 1$）：此时 $A$ 必为 FC 的公理。由于 FC 公理集对全称量词封闭（任一公理的全称推广仍为公理），故 $\\forall v A$ 亦为公理，从而 $\\vdash \\forall v A$。\n2. 归纳假设：假设对一切证明长度小于 $k$（$k > 1$）的公式，定理成立。\n3. 归纳步：设 $A$ 的证明长度为 $k$。若 $A$ 为公理，同上结论成立；否则 $A$ 必由证明序列中在前的两公式 $B$ 与 $B \\to A$ 经分离规则 $\\mathrm{rmp}$ 得到。因 $B$ 与 $B \\to A$ 的证明长度均小于 $k$，由归纳假设有 $\\vdash \\forall v B$ 与 $\\vdash \\forall v(B \\to A)$。再由 FC 公理 $\\forall v(B \\to A) \\to (\\forall v B \\to \\forall v A)$ 及两次 $\\mathrm{rmp}$，即得 $\\vdash \\forall v A$。",
      "note": ""
    },
    {
      "id": "ppt_ch05_36",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.4.2节）例5.27",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "FC形式系统",
        "存在量词引入",
        "全称推广"
      ],
      "question": "在谓词演算形式系统 FC 中证明例5.27：若 $\\vdash A \\to B$，且变元 $v$ 在 $B$ 中无自由出现，则 $\\vdash \\exists v A \\to B$。",
      "answer": "【参考解答】证明如下：\n(1) $\\vdash A \\to B$ （已知）\n(2) $\\vdash (A \\to B) \\to (\\neg B \\to \\neg A)$ （$T_{12}$）\n(3) $\\vdash \\neg B \\to \\neg A$ （(1), (2), $\\mathrm{rmp}$）\n(4) $\\vdash \\forall v(\\neg B \\to \\neg A)$ （(3), 定理5.38 全称推广）\n(5) $\\vdash \\forall v(\\neg B \\to \\neg A) \\to (\\neg B \\to \\forall v \\neg A)$ （FC 公理：因 $v$ 在 $B$ 中无自由出现，故 $v$ 在 $\\neg B$ 中无自由出现）\n(6) $\\vdash \\neg B \\to \\forall v \\neg A$ （(4), (5), $\\mathrm{rmp}$）\n(7) $\\vdash (\\neg B \\to \\forall v \\neg A) \\to (\\neg \\forall v \\neg A \\to B)$ （$T_{13}$）\n(8) $\\vdash \\neg \\forall v \\neg A \\to B$ （(6), (7), $\\mathrm{rmp}$），即 $\\vdash \\exists v A \\to B$。",
      "note": "该定理极其重要，是证明 $\\exists v A \\to C$ 型公式的常用元规则（与全称推广定理3.39对偶）。"
    },
    {
      "id": "ppt_ch05_37",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.4.2节）例5.28",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "FC形式系统",
        "定理5.39",
        "形式证明"
      ],
      "question": "在谓词演算形式系统 FC 中证明例5.28：$\\exists x \\neg A \\to \\forall x B \\vdash \\forall x(\\neg A \\to B)$。",
      "answer": "【参考解答】证明如下：\n(1) $\\exists x \\neg A \\to \\forall x B \\vdash \\forall x \\neg(\\neg A) \\to \\neg(\\neg A)$ （FC 全称消去公理）\n(2) $\\exists x \\neg A \\to \\forall x B \\vdash (\\forall x \\neg(\\neg A) \\to \\neg(\\neg A)) \\to (\\neg A \\to \\neg \\forall x \\neg(\\neg A))$ （$T_{11}$）\n(3) $\\exists x \\neg A \\to \\forall x B \\vdash \\neg A \\to \\exists x \\neg A$ （(1), (2), $\\mathrm{rmp}$，其中 $\\exists x \\neg A$ 即 $\\neg \\forall x \\neg(\\neg A)$）\n(4) $\\exists x \\neg A \\to \\forall x B \\vdash \\exists x \\neg A \\to \\forall x B$ （前提）\n(5) $\\exists x \\neg A \\to \\forall x B \\vdash \\neg A \\to \\forall x B$ （(3), (4), $T_2$）\n(6) $\\exists x \\neg A \\to \\forall x B \\vdash \\forall x B \\to B$ （FC 全称消去公理）\n(7) $\\exists x \\neg A \\to \\forall x B \\vdash \\neg A \\to B$ （(5), (6), $T_2$）\n(8) $\\exists x \\neg A \\to \\forall x B \\vdash \\forall x(\\neg A \\to B)$ （(7), 定理5.39，因 $x$ 在前提 $\\exists x \\neg A \\to \\forall x B$ 中为约束出现，无自由出现）。",
      "note": "易错点：应用定理5.39（一般全称推广）时，必须显式说明变元 $x$ 不在前提公式集 $\\Gamma$ 中自由出现。"
    },
    {
      "id": "ppt_ch05_38",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.4.2节）例5.29",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "FC形式系统",
        "演绎定理",
        "定理5.39"
      ],
      "question": "在谓词演算形式系统 FC 中证明例5.29：$\\forall x(A \\to B) \\vdash A \\to \\forall x B$，其中变元 $x$ 在 $A$ 中无自由出现。",
      "answer": "【参考解答】利用定理5.39与定理5.40（FC 演绎定理）证明如下：\n(1) $\\forall x(A \\to B),\\ A \\vdash \\forall x(A \\to B)$ （前提）\n(2) $\\forall x(A \\to B),\\ A \\vdash \\forall x(A \\to B) \\to (A \\to B)$ （FC 全称消去公理）\n(3) $\\forall x(A \\to B),\\ A \\vdash A \\to B$ （(1), (2), $\\mathrm{rmp}$）\n(4) $\\forall x(A \\to B),\\ A \\vdash A$ （前提）\n(5) $\\forall x(A \\to B),\\ A \\vdash B$ （(3), (4), $\\mathrm{rmp}$）\n(6) $\\forall x(A \\to B),\\ A \\vdash \\forall x B$ （(5), 定理5.39：因为 $x$ 在 $\\forall x(A \\to B)$ 中为约束出现，且由题设 $x$ 在 $A$ 中无自由出现，故 $x$ 在前提集 $\\{\\forall x(A \\to B), A\\}$ 中无自由出现）\n(7) $\\forall x(A \\to B) \\vdash A \\to \\forall x B$ （(6), 定理5.40 演绎定理）。",
      "note": ""
    },
    {
      "id": "ppt_ch05_39",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.4.2节）例5.30",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "FC形式系统",
        "反证法",
        "定理5.42"
      ],
      "question": "在谓词演算形式系统 FC 中证明例5.30：$\\forall x \\neg A \\to \\exists x B \\vdash \\exists x(\\neg A \\to B)$。",
      "answer": "【参考解答】利用定理5.42（FC 反证法）：记 $\\Gamma = \\{\\forall x \\neg A \\to \\exists x B\\}$，欲证 $\\Gamma \\vdash \\exists x(\\neg A \\to B)$（即 $\\Gamma \\vdash \\neg \\forall x \\neg(\\neg A \\to B)$），只需证明 $\\Gamma \\cup \\{\\forall x \\neg(\\neg A \\to B)\\}$ 不一致：\n(1) $\\Gamma;\\ \\forall x \\neg(\\neg A \\to B) \\vdash \\forall x \\neg(\\neg A \\to B)$ （前提）\n(2) $\\Gamma;\\ \\forall x \\neg(\\neg A \\to B) \\vdash \\forall x \\neg(\\neg A \\to B) \\to \\neg(\\neg A \\to B)$ （FC 全称消去公理）\n(3) $\\Gamma;\\ \\forall x \\neg(\\neg A \\to B) \\vdash \\neg(\\neg A \\to B)$ （(1), (2), $\\mathrm{rmp}$）\n(4) $\\Gamma;\\ \\forall x \\neg(\\neg A \\to B) \\vdash (\\neg A \\to (A \\to B))$ 与由 $T_3, T_{13}$ 所得的 $\\neg(\\neg A \\to B) \\to \\neg A$：具体地，由 $T_{3'}: A \\to (\\neg A \\to B)$ 及 $T_{12}: (A \\to (\\neg A \\to B)) \\to (\\neg(\\neg A \\to B) \\to \\neg A)$，得 $\\neg(\\neg A \\to B) \\to \\neg A$，与 (3) 用 $\\mathrm{rmp}$ 得 $\\neg A$\n(5) $\\Gamma;\\ \\forall x \\neg(\\neg A \\to B) \\vdash \\forall x \\neg A$ （(4), 定理5.39，因 $x$ 在 $\\Gamma$ 与 $\\forall x \\neg(\\neg A \\to B)$ 中均无自由出现）\n(6) $\\Gamma;\\ \\forall x \\neg(\\neg A \\to B) \\vdash \\exists x B$ （由 (5) 与前提 $\\forall x \\neg A \\to \\exists x B$ 经 $\\mathrm{rmp}$，即得 $\\neg \\forall x \\neg B$）\n(7) 另一方面，由 $A_1: B \\to (\\neg A \\to B)$ 及 $T_{12}$ 得 $\\neg(\\neg A \\to B) \\to \\neg B$，与 (3) 经 $\\mathrm{rmp}$ 得 $\\neg B$\n(8) $\\Gamma;\\ \\forall x \\neg(\\neg A \\to B) \\vdash \\forall x \\neg B$ （(7), 定理5.39，因 $x$ 在前提中无自由出现）\n(9) 由 (6) 与 (8) 可同时推出 $\\neg \\forall x \\neg B$ 与 $\\forall x \\neg B$，故 $\\Gamma \\cup \\{\\forall x \\neg(\\neg A \\to B)\\}$ 不一致\n(10) 由定理5.42（反证法），得 $\\Gamma \\vdash \\neg \\forall x \\neg(\\neg A \\to B)$，即 $\\forall x \\neg A \\to \\exists x B \\vdash \\exists x(\\neg A \\to B)$。",
      "note": ""
    },
    {
      "id": "ppt_ch05_40",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.4.2节）例5.31",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "FC形式系统",
        "量词辖域扩张",
        "例5.27"
      ],
      "question": "在谓词演算形式系统 FC 中证明例5.31：$\\vdash \\exists v(A \\to B) \\to (A \\to \\exists v B)$，其中变元 $v$ 在公式 $A$ 中无自由出现。",
      "answer": "【参考解答】证明如下：\n(1) $\\forall v \\neg B \\to \\neg B$ （FC 全称消去公理）\n(2) $(\\forall v \\neg B \\to \\neg B) \\to (B \\to \\neg \\forall v \\neg B)$ （$T_{11}$）\n(3) $B \\to \\exists v B$ （(1), (2), $\\mathrm{rmp}$，其中 $\\exists v B$ 即 $\\neg \\forall v \\neg B$）\n(4) $(B \\to \\exists v B) \\to ((A \\to B) \\to (A \\to \\exists v B))$ （$T_5$）\n(5) $(A \\to B) \\to (A \\to \\exists v B)$ （(3), (4), $\\mathrm{rmp}$）\n(6) 由于 $v$ 在 $A$ 中无自由出现，且 $v$ 在 $\\exists v B$ 中为约束出现，故 $v$ 在 $A \\to \\exists v B$ 中无自由出现。由例5.27（若 $\\vdash P \\to Q$ 且 $v$ 在 $Q$ 中无自由出现，则 $\\vdash \\exists v P \\to Q$），立即得：$\\vdash \\exists v(A \\to B) \\to (A \\to \\exists v B)$。",
      "note": ""
    },
    {
      "id": "ppt_ch05_41",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.5节习题选解）第1题（教材P157例5.32、5.33、5.38）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "PC形式系统",
        "形式证明",
        "A2",
        "A3",
        "T8"
      ],
      "question": "在命题演算形式系统 PC 中证明下列各式：\n(1) $\\vdash (A \\to (A \\to B)) \\to (A \\to B)$\n(2) $A \\to B;\\ \\neg(B \\to C) \\to \\neg A \\vdash A \\to C$\n(3) $\\vdash ((A \\to B) \\to C) \\to ((C \\to A) \\to A)$\n(4) $\\vdash (A \\to C) \\to ((B \\to C) \\to (((A \\to B) \\to B) \\to C))$",
      "answer": "【参考解答】\n(1) 证 $\\vdash (A \\to (A \\to B)) \\to (A \\to B)$：\n   方法一（公理直接证明，同例5.17）：\n   - (1) $(A \\to (A \\to B)) \\to ((A \\to A) \\to (A \\to B))$ （$A_2$）\n   - (2) $((A \\to (A \\to B)) \\to ((A \\to A) \\to (A \\to B))) \\to ((A \\to A) \\to ((A \\to (A \\to B)) \\to (A \\to B)))$ （$T_6$）\n   - (3) $(A \\to A) \\to ((A \\to (A \\to B)) \\to (A \\to B))$ （(1), (2), $\\mathrm{rmp}$）\n   - (4) $A \\to A$ （$T_1$）\n   - (5) $(A \\to (A \\to B)) \\to (A \\to B)$ （(3), (4), $\\mathrm{rmp}$）\n   方法二（演绎定理）：由前提 $A \\to (A \\to B), A$ 经两次 $\\mathrm{rmp}$ 得 $B$，再连续两次应用演绎定理即得。\n\n(2) 证 $A \\to B;\\ \\neg(B \\to C) \\to \\neg A \\vdash A \\to C$：\n   - (1) $A \\to B$ （前提）\n   - (2) $\\neg(B \\to C) \\to \\neg A$ （前提）\n   - (3) $(\\neg(B \\to C) \\to \\neg A) \\to (A \\to (B \\to C))$ （$A_3$）\n   - (4) $A \\to (B \\to C)$ （(2), (3), $\\mathrm{rmp}$）\n   - (5) $(A \\to (B \\to C)) \\to ((A \\to B) \\to (A \\to C))$ （$A_2$）\n   - (6) $(A \\to B) \\to (A \\to C)$ （(4), (5), $\\mathrm{rmp}$）\n   - (7) $A \\to C$ （(1), (6), $\\mathrm{rmp}$）\n\n(3) 证 $\\vdash ((A \\to B) \\to C) \\to ((C \\to A) \\to A)$：\n   - (1) $(A \\to B) \\to C,\\ C \\to A \\vdash \\neg A \\to (A \\to B)$ （$T_3$）\n   - (2) $(A \\to B) \\to C,\\ C \\to A \\vdash (A \\to B) \\to C$ （前提）\n   - (3) $(A \\to B) \\to C,\\ C \\to A \\vdash \\neg A \\to C$ （(1), (2), $T_2$）\n   - (4) $(A \\to B) \\to C,\\ C \\to A \\vdash C \\to A$ （前提）\n   - (5) $(A \\to B) \\to C,\\ C \\to A \\vdash \\neg A \\to A$ （(3), (4), $T_2$）\n   - (6) $(A \\to B) \\to C,\\ C \\to A \\vdash (\\neg A \\to A) \\to A$ （$T_8$）\n   - (7) $(A \\to B) \\to C,\\ C \\to A \\vdash A$ （(5), (6), $\\mathrm{rmp}$）\n   - (8) $(A \\to B) \\to C \\vdash (C \\to A) \\to A$ （(7), 演绎定理）\n   - (9) $\\vdash ((A \\to B) \\to C) \\to ((C \\to A) \\to A)$ （(8), 演绎定理）\n\n(4) 证 $\\vdash (A \\to C) \\to ((B \\to C) \\to (((A \\to B) \\to B) \\to C))$：\n   记 $\\Gamma = \\{A \\to C,\\ B \\to C,\\ (A \\to B) \\to B\\}$，先证 $\\Gamma;\\ \\neg C \\vdash C$：\n   - (1) $\\Gamma;\\ \\neg C \\vdash \\neg C$ （前提）\n   - (2) $\\Gamma;\\ \\neg C \\vdash A \\to C$ （前提）\n   - (3) $\\Gamma;\\ \\neg C \\vdash (A \\to C) \\to (\\neg C \\to \\neg A)$ （$T_{12}$）\n   - (4) $\\Gamma;\\ \\neg C \\vdash \\neg C \\to \\neg A$ （(2), (3), $\\mathrm{rmp}$）\n   - (5) $\\Gamma;\\ \\neg C \\vdash \\neg A$ （(1), (4), $\\mathrm{rmp}$）\n   - (6) $\\Gamma;\\ \\neg C \\vdash \\neg A \\to (A \\to B)$ （$T_3$）\n   - (7) $\\Gamma;\\ \\neg C \\vdash A \\to B$ （(5), (6), $\\mathrm{rmp}$）\n   - (8) $\\Gamma;\\ \\neg C \\vdash (A \\to B) \\to B$ （前提）\n   - (9) $\\Gamma;\\ \\neg C \\vdash B$ （(7), (8), $\\mathrm{rmp}$）\n   - (10) $\\Gamma;\\ \\neg C \\vdash B \\to C$ （前提）\n   - (11) $\\Gamma;\\ \\neg C \\vdash C$ （(9), (10), $\\mathrm{rmp}$）\n   - (12) $\\Gamma \\vdash \\neg C \\to C$ （(11), 演绎定理）\n   - (13) $\\Gamma \\vdash (\\neg C \\to C) \\to C$ （$T_8$）\n   - (14) $\\Gamma \\vdash C$ （(12), (13), $\\mathrm{rmp}$）\n   - (15) 连续三次应用演绎定理，即得 $\\vdash (A \\to C) \\to ((B \\to C) \\to (((A \\to B) \\to B) \\to C))$。",
      "note": "第(2)(3)(4)题均为本部 PC 证明核心题型（综合运用 $A_2, A_3, T_2, T_3, T_8, T_{12}, \\mathrm{rmp}$ 与演绎定理），务必掌握先用 $\\Gamma; \\neg X \\vdash X$ 再结合 $T_8$ 消去否定的经典套路。"
    },
    {
      "id": "ppt_ch05_42",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.5节习题选解）第2题（教材P160例5.40）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "FC形式系统",
        "量词辖域扩张",
        "反证法",
        "演绎定理"
      ],
      "question": "设 $A, B$ 是 FC 中的任意公式，变元 $v$ 在 $A$ 中无自由出现，在 FC 中证明：\n(1) $\\vdash (A \\to \\exists v B) \\to \\exists v(A \\to B)$\n(2) $\\vdash \\exists v(A \\to B) \\to (A \\to \\exists v B)$\n(3) $\\vdash (\\forall v B \\to A) \\to \\exists v(B \\to A)$\n(4) $\\vdash \\exists v(B \\to A) \\to (\\forall v B \\to A)$",
      "answer": "【参考解答】\n(1) 证 $\\vdash (A \\to \\exists v B) \\to \\exists v(A \\to B)$：\n   记 $\\Gamma = \\{A \\to \\exists v B\\}$，利用定理5.42（反证法）证 $\\Gamma \\cup \\{\\forall v \\neg(A \\to B)\\}$ 不一致：\n   - (1) $\\Gamma;\\ \\forall v \\neg(A \\to B) \\vdash \\neg(A \\to B)$ （由全称消去公理 $\\forall v \\neg(A \\to B) \\to \\neg(A \\to B)$ 与 $\\mathrm{rmp}$）\n   - (2) 由 $T_3: \\neg A \\to (A \\to B)$ 及 $T_{13}: (\\neg A \\to (A \\to B)) \\to (\\neg(A \\to B) \\to A)$，结合 (1) 与 $\\mathrm{rmp}$ 得 $A$\n   - (3) 结合前提 $A \\to \\exists v B$ 经 $\\mathrm{rmp}$ 得 $\\exists v B$，即 $\\neg \\forall v \\neg B$\n   - (4) 另一方面，由 $A_1: B \\to (A \\to B)$ 与 $T_{12}$ 得 $\\neg(A \\to B) \\to \\neg B$，结合 (1) 与 $\\mathrm{rmp}$ 得 $\\neg B$\n   - (5) 因 $v$ 在 $A$ 中无自由出现且在 $\\exists v B, \\forall v \\neg(A \\to B)$ 中约束出现，故 $v$ 在 $\\Gamma \\cup \\{\\forall v \\neg(A \\to B)\\}$ 中无自由出现；由定理5.39 得 $\\forall v \\neg B$\n   - (6) 由 (3) 与 (5) 矛盾，依定理5.42 得 $A \\to \\exists v B \\vdash \\neg \\forall v \\neg(A \\to B)$，即 $A \\to \\exists v B \\vdash \\exists v(A \\to B)$\n   - (7) 由定理5.40（演绎定理）得 $\\vdash (A \\to \\exists v B) \\to \\exists v(A \\to B)$。\n\n(2) 证 $\\vdash \\exists v(A \\to B) \\to (A \\to \\exists v B)$（同例5.31）：\n   - (1) 由 $\\forall v \\neg B \\to \\neg B$ 与 $T_{11}$ 得 $\\vdash B \\to \\exists v B$\n   - (2) 由 $T_5$ 及 $\\mathrm{rmp}$ 得 $\\vdash (A \\to B) \\to (A \\to \\exists v B)$\n   - (3) 因 $v$ 在 $A \\to \\exists v B$ 中无自由出现，由例5.27 得 $\\vdash \\exists v(A \\to B) \\to (A \\to \\exists v B)$。\n\n(3) 证 $\\vdash (\\forall v B \\to A) \\to \\exists v(B \\to A)$：\n   记 $\\Gamma = \\{\\forall v B \\to A\\}$，用定理5.42（反证法）证 $\\Gamma \\cup \\{\\forall v \\neg(B \\to A)\\}$ 不一致：\n   - (1) $\\Gamma;\\ \\forall v \\neg(B \\to A) \\vdash \\neg(B \\to A)$ （全称消去公理及 $\\mathrm{rmp}$）\n   - (2) 由 $T_3: \\neg B \\to (B \\to A)$ 与 $T_{13}$ 得 $\\neg(B \\to A) \\to B$，结合 (1) 得 $B$\n   - (3) 因 $v$ 在 $A$ 中无自由出现，故 $v$ 在 $\\Gamma \\cup \\{\\forall v \\neg(B \\to A)\\}$ 中无自由出现；由定理5.39 得 $\\forall v B$\n   - (4) 结合前提 $\\forall v B \\to A$ 经 $\\mathrm{rmp}$ 得 $A$\n   - (5) 另一方面，由 $A_1: A \\to (B \\to A)$ 与 $T_{12}$ 得 $\\neg(B \\to A) \\to \\neg A$，结合 (1) 得 $\\neg A$\n   - (6) 由 (4) 与 (5) 矛盾，依定理5.42 得 $\\forall v B \\to A \\vdash \\exists v(B \\to A)$\n   - (7) 由定理5.40（演绎定理）得 $\\vdash (\\forall v B \\to A) \\to \\exists v(B \\to A)$。\n\n(4) 证 $\\vdash \\exists v(B \\to A) \\to (\\forall v B \\to A)$：\n   - (1) $\\forall v B \\to B$ （全称消去公理）\n   - (2) $(\\forall v B \\to B) \\to ((B \\to A) \\to (\\forall v B \\to A))$ （$T_7$）\n   - (3) $(B \\to A) \\to (\\forall v B \\to A)$ （(1), (2), $\\mathrm{rmp}$）\n   - (4) 因 $v$ 在 $\\forall v B \\to A$ 中无自由出现，由例5.27 得 $\\vdash \\exists v(B \\to A) \\to (\\forall v B \\to A)$。",
      "note": ""
    },
    {
      "id": "ppt_ch05_43",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "ppt_example",
      "source_detail": "26秋《离散数学》第5章PPT（5.5节习题选解）第3题（教材P162第8题）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "FC形式系统",
        "量词分配律",
        "形式证明"
      ],
      "question": "在谓词演算形式系统 FC 中证明（教材 P162 第8题）：\n(1) $\\forall x(A \\land B) \\dashv\\vdash \\forall x A \\land \\forall x B$\n(2) $\\exists x(A \\lor B) \\dashv\\vdash \\exists x A \\lor \\exists x B$",
      "answer": "【参考解答】\n(1) 证明 $\\forall x(A \\land B) \\dashv\\vdash \\forall x A \\land \\forall x B$：\n   - 左推右（$\\forall x(A \\land B) \\vdash \\forall x A \\land \\forall x B$）：\n     (1) 由前提 $\\forall x(A \\land B)$ 与全称消去公理 $\\forall x(A \\land B) \\to (A \\land B)$ 经 $\\mathrm{rmp}$ 得 $A \\land B$；\n     (2) 由 PC 合取消去定理 $\\vdash (A \\land B) \\to A$ 与 $\\vdash (A \\land B) \\to B$，得 $\\forall x(A \\land B) \\vdash A$ 及 $\\forall x(A \\land B) \\vdash B$；\n     (3) 因 $x$ 在 $\\forall x(A \\land B)$ 中无自由出现，由定理5.39 两次得 $\\forall x(A \\land B) \\vdash \\forall x A$ 及 $\\forall x(A \\land B) \\vdash \\forall x B$；\n     (4) 由 PC 合取引入定理 $\\vdash P \\to (Q \\to (P \\land Q))$ 及两次 $\\mathrm{rmp}$，得 $\\forall x(A \\land B) \\vdash \\forall x A \\land \\forall x B$。\n   - 右推左（$\\forall x A \\land \\forall x B \\vdash \\forall x(A \\land B)$）：\n     (1) 由前提 $\\forall x A \\land \\forall x B$ 及合取消去得 $\\forall x A$ 与 $\\forall x B$；\n     (2) 由全称消去公理及 $\\mathrm{rmp}$ 得 $A$ 与 $B$；\n     (3) 由 PC 合取引入定理得 $A \\land B$；\n     (4) 因 $x$ 在 $\\forall x A \\land \\forall x B$ 中无自由出现，由定理5.39 得 $\\forall x A \\land \\forall x B \\vdash \\forall x(A \\land B)$。\n\n(2) 证明 $\\exists x(A \\lor B) \\dashv\\vdash \\exists x A \\lor \\exists x B$（其中 $P \\lor Q := \\neg P \\to Q$）：\n   - 左推右（$\\exists x(A \\lor B) \\vdash \\exists x A \\lor \\exists x B$）：\n     (1) 在 PC 中先证 $\\vdash (A \\lor B) \\to (\\exists x A \\lor \\exists x B)$：在假设 $\\neg A \\to B,\\ \\neg \\exists x A$ 下，由 $\\vdash A \\to \\exists x A$ 与 $T_{12}$ 得 $\\neg \\exists x A \\to \\neg A$，从而得 $\\neg A$，再由 $\\mathrm{rmp}$ 得 $B$；又 $\\vdash B \\to \\exists x B$，故得 $\\exists x B$；两次应用演绎定理得 $\\vdash (\\neg A \\to B) \\to (\\neg \\exists x A \\to \\exists x B)$，即 $\\vdash (A \\lor B) \\to (\\exists x A \\lor \\exists x B)$；\n     (2) 因 $x$ 在 $\\exists x A \\lor \\exists x B$ 中无自由出现，由例5.27 得 $\\vdash \\exists x(A \\lor B) \\to (\\exists x A \\lor \\exists x B)$，从而 $\\exists x(A \\lor B) \\vdash \\exists x A \\lor \\exists x B$。\n   - 右推左（$\\exists x A \\lor \\exists x B \\vdash \\exists x(A \\lor B)$）：\n     (1) 由 PC 析取引入 $\\vdash A \\to (A \\lor B)$、$\\vdash B \\to (A \\lor B)$ 及 $\\vdash (A \\lor B) \\to \\exists x(A \\lor B)$，结合 $T_2$ 得 $\\vdash A \\to \\exists x(A \\lor B)$ 与 $\\vdash B \\to \\exists x(A \\lor B)$；\n     (2) 因 $x$ 在 $\\exists x(A \\lor B)$ 中无自由出现，由例5.27 得 $\\vdash \\exists x A \\to \\exists x(A \\lor B)$ 与 $\\vdash \\exists x B \\to \\exists x(A \\lor B)$；\n     (3) 由例5.25(3) $\\vdash (P \\to R) \\to ((Q \\to R) \\to ((\\neg P \\to Q) \\to R))$（令 $P = \\exists x A,\\ Q = \\exists x B,\\ R = \\exists x(A \\lor B)$），经两次 $\\mathrm{rmp}$ 得 $\\vdash (\\exists x A \\lor \\exists x B) \\to \\exists x(A \\lor B)$，从而 $\\exists x A \\lor \\exists x B \\vdash \\exists x(A \\lor B)$。",
      "note": ""
    },
    {
      "id": "old_2015logic_01",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2015年哈工大《数理逻辑》期末试题 第1题",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "主合取范式",
        "主析取范式",
        "真值表"
      ],
      "question": "求公式 $(r \\land (q \\to p)) \\to ((q \\to r) \\to \\neg p)$ 的主合取范式和主析取范式。（10分）",
      "answer": "列写真值表（共 $8$ 种指派 $(p, q, r)$）：\n- 当 $(p,q,r) = (1,0,1)$ 时：$r \\land (q \\to p) = 1 \\land 1 = 1$，$(q \\to r) \\to \\neg p = 1 \\to 0 = 0$，故原式为 $0$；\n- 当 $(p,q,r) = (1,1,1)$ 时：$r \\land (q \\to p) = 1 \\land 1 = 1$，$(q \\to r) \\to \\neg p = 1 \\to 0 = 0$，故原式为 $0$；\n- 其余 $6$ 种指派 $(0,0,0), (0,0,1), (0,1,0), (0,1,1), (1,0,0), (1,1,0)$ 下原式均为 $1$。\n\n因此：\n- **主合取范式**：\n  $$(\\neg p \\lor q \\lor \\neg r) \\land (\\neg p \\lor \\neg q \\lor \\neg r)$$\n- **主析取范式**：\n  $$(\\neg p \\land \\neg q \\land \\neg r) \\lor (\\neg p \\land \\neg q \\land r) \\lor (\\neg p \\land q \\land \\neg r) \\lor (\\neg p \\land q \\land r) \\lor (p \\land \\neg q \\land \\neg r) \\lor (p \\land q \\land \\neg r)$$",
      "note": ""
    },
    {
      "id": "old_2015logic_02",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2015年哈工大《数理逻辑》期末试题 第2题",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "逻辑蕴涵",
        "逻辑等价",
        "反证指派法"
      ],
      "question": "判定下列逻辑蕴涵和逻辑等价是否成立，其中 $A, B, C, D$ 为任意命题公式。（10分）\n(1) $(A \\land B) \\to C,\\ \\neg C \\lor D,\\ \\neg D \\Rightarrow \\neg A \\lor \\neg B$\n(2) $\\neg A \\to (\\neg(C \\land \\neg D) \\to B) \\Leftrightarrow D \\to (A \\lor B)$",
      "answer": "(1) **成立**。\n反证法：假设存在指派弄真左侧同时弄假右侧。\n- 弄假右侧 $\\neg A \\lor \\neg B$ 需 $A = T, B = T$（故 $A \\land B = T$）；\n- 弄真 $(A \\land B) \\to C$ 需 $C = T$；\n- 弄真 $\\neg C \\lor D$ 需 $D = T$；\n- 但弄真 $\\neg D$ 需 $D = F$，矛盾！故原逻辑蕴涵式成立。\n\n(2) **不成立**。\n取反例指派 $A = F,\\ B = F,\\ C = F,\\ D = F$：\n- 左侧：$\\neg A = T$，$\\neg(C \\land \\neg D) = \\neg(F \\land T) = T$，故 $\\neg(C \\land \\neg D) \\to B = T \\to F = F$，从而 $\\neg A \\to (\\neg(C \\land \\neg D) \\to B) = T \\to F = F$；\n- 右侧：由于 $D = F$，故 $D \\to (A \\lor B) = F \\to F = T$。\n两者真值不同，故该逻辑等价式不成立。",
      "note": "【勘误】2015答案PDF此处给出的反例 $(T,F,T,F)$ 算错了右侧真值；正确反例为 $A=F, B=F, C=F, D=F$（左侧假、右侧真）。"
    },
    {
      "id": "old_2015logic_03",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2015年哈工大《数理逻辑》期末试题 第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "命题演算系统PC",
        "导出定理",
        "形式证明"
      ],
      "question": "在命题演算系统 $PC$ 中证明：（20分）\n(1) $\\vdash_{PC} \\neg C \\to (\\neg B \\to \\neg(\\neg B \\to C))$\n(2) $\\vdash_{PC} ((A \\to (B \\to C)) \\to A) \\to A$\n(3) $\\vdash_{PC} (A \\to (B \\to \\neg C)) \\to (C \\to (A \\to \\neg B))$\n(4) $((\\neg A \\to B) \\to C) \\to D,\\ \\neg D \\to \\neg B,\\ \\neg A \\vdash_{PC} D$",
      "answer": "(1)\n1. $(\\neg B \\to C) \\to (\\neg C \\to B)$　—— (逆否)\n2. $((\\neg B \\to C) \\to (\\neg C \\to B)) \\to (\\neg C \\to ((\\neg B \\to C) \\to B))$　—— (前件互换定理)\n3. $\\neg C \\to ((\\neg B \\to C) \\to B)$　—— ($1, 2,\\ r_{mp}$)\n4. $((\\neg B \\to C) \\to B) \\to (\\neg B \\to \\neg(\\neg B \\to C))$　—— (逆否)\n5. $\\neg C \\to (\\neg B \\to \\neg(\\neg B \\to C))$　—— ($3, 4$, 三段论)\n\n(2)\n1. $\\neg A \\to (A \\to (B \\to C))$　—— (定理 3.1.3)\n2. $\\neg(A \\to (B \\to C)) \\to A$　—— ($1$, 逆否)\n3. $A \\to A$　—— (定理 3.1.1)\n4. $(\\neg(A \\to (B \\to C)) \\to A) \\to ((A \\to A) \\to (((A \\to (B \\to C)) \\to A) \\to A))$　—— (定理 3.1.14)\n5. $((A \\to (B \\to C)) \\to A) \\to A$　—— ($2, 3, 4,\\ r_{mp}$)\n\n(3)\n1. $\\neg A \\to (A \\to (C \\to \\neg B))$　—— (定理 3.1.3)\n2. $(A \\to (C \\to \\neg B)) \\to (C \\to (A \\to \\neg B))$　—— (前件互换定理)\n3. $\\neg A \\to (C \\to (A \\to \\neg B))$　—— ($1, 2$, 三段论)\n4. $(B \\to \\neg C) \\to (C \\to \\neg B)$　—— (逆否)\n5. $(C \\to \\neg B) \\to (A \\to (C \\to \\neg B))$　—— ($A_1$)\n6. $(B \\to \\neg C) \\to (A \\to (C \\to \\neg B))$　—— ($4, 5$, 三段论)\n7. $(B \\to \\neg C) \\to (C \\to (A \\to \\neg B))$　—— ($2, 6$, 三段论)\n8. $(\\neg A \\to (C \\to (A \\to \\neg B))) \\to (((B \\to \\neg C) \\to (C \\to (A \\to \\neg B))) \\to ((A \\to (B \\to \\neg C)) \\to (C \\to (A \\to \\neg B))))$　—— (定理 3.1.14)\n9. $(A \\to (B \\to \\neg C)) \\to (C \\to (A \\to \\neg B))$　—— ($3, 7, 8,\\ r_{mp}$)\n\n(4)\n1. $(\\neg D \\to \\neg B) \\to (B \\to D)$　—— ($A_3$)\n2. $\\neg D \\to \\neg B$　—— (前提)\n3. $B \\to D$　—— ($1, 2,\\ r_{mp}$)\n4. $\\neg B \\to ((\\neg A \\to B) \\to C)$　—— (定理 3.1.3)\n5. $((\\neg A \\to B) \\to C) \\to D$　—— (前提)\n6. $\\neg B \\to D$　—— ($4, 5$, 三段论)\n7. $(B \\to D) \\to ((\\neg B \\to D) \\to D)$　—— (定理 3.1.14 推论/分情况定理)\n8. $D$　—— ($3, 6, 7,\\ r_{mp}$)",
      "note": "【勘误】2015(4)在2017B参考答案PDF第2页中间步骤存在 $\\neg A$ 推导笔误，实际仅由 $B \\to D$（来自 $\\neg D \\to \\neg B$）与 $\\neg B \\to D$（来自 $\\neg B \\to ((\\neg A \\to B) \\to C)$ 和 $((\\neg A \\to B) \\to C) \\to D$）即可直接合取推出 $D$。"
    },
    {
      "id": "old_2015logic_04",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2015年哈工大《数理逻辑》期末试题 第6题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "自然演绎系统ND",
        "析取引入与消除",
        "演绎定理"
      ],
      "question": "在自然演绎系统 $ND$ 中证明：（10分）\n(1) $\\vdash_{ND} (\\neg A \\lor B) \\land (\\neg B \\lor C) \\to (\\neg A \\lor C)$\n(2) $\\vdash_{ND} (\\neg A \\to \\neg(A \\to \\neg B)) \\to A$",
      "answer": "(1) 记 $\\Gamma = \\{(\\neg A \\lor B) \\land (\\neg B \\lor C)\\}$，由演绎定理只需证 $\\Gamma \\vdash_{ND} \\neg A \\lor C$：\n1. $\\Gamma \\vdash (\\neg A \\lor B) \\land (\\neg B \\lor C)$　—— (公理)\n2. $\\Gamma \\vdash \\neg A \\lor B$　—— ($1,\\ \\land\\text{消除}$)\n3. $\\Gamma,\\ \\neg A \\vdash \\neg A$　—— (公理)\n4. $\\Gamma,\\ \\neg A \\vdash \\neg A \\lor C$　—— ($3,\\ \\lor\\text{引入}$)\n5. $\\Gamma,\\ B \\vdash (\\neg A \\lor B) \\land (\\neg B \\lor C)$　—— (公理)\n6. $\\Gamma,\\ B \\vdash \\neg B \\lor C$　—— ($5,\\ \\land\\text{消除}$)\n7. $\\Gamma,\\ B,\\ \\neg B \\vdash B$　—— (公理)\n8. $\\Gamma,\\ B,\\ \\neg B \\vdash \\neg B$　—— (公理)\n9. $\\Gamma,\\ B,\\ \\neg B \\vdash C$　—— ($7, 8,\\ \\neg\\text{消除}$)\n10. $\\Gamma,\\ B,\\ C \\vdash C$　—— (公理)\n11. $\\Gamma,\\ B \\vdash C$　—— ($6, 9, 10,\\ \\lor\\text{消除}$)\n12. $\\Gamma,\\ B \\vdash \\neg A \\lor C$　—— ($11,\\ \\lor\\text{引入}$)\n13. $\\Gamma \\vdash \\neg A \\lor C$　—— ($2, 4, 12,\\ \\lor\\text{消除}$)\n应用 $\\to\\text{引入}$ 即得证。\n\n(2) 只需证 $\\neg A \\to \\neg(A \\to \\neg B) \\vdash_{ND} A$：\n1. $\\neg A \\to \\neg(A \\to \\neg B),\\ \\neg A \\vdash \\neg A$　—— (公理)\n2. $\\neg A \\to \\neg(A \\to \\neg B),\\ \\neg A \\vdash \\neg A \\to \\neg(A \\to \\neg B)$　—— (公理)\n3. $\\neg A \\to \\neg(A \\to \\neg B),\\ \\neg A \\vdash \\neg(A \\to \\neg B)$　—— ($1, 2,\\ \\to\\text{消除}$)\n4. $\\neg A \\to \\neg(A \\to \\neg B),\\ \\neg A,\\ A \\vdash \\neg A$　—— (公理)\n5. $\\neg A \\to \\neg(A \\to \\neg B),\\ \\neg A,\\ A \\vdash A$　—— (公理)\n6. $\\neg A \\to \\neg(A \\to \\neg B),\\ \\neg A,\\ A \\vdash \\neg B$　—— ($4, 5,\\ \\neg\\text{消除}$)\n7. $\\neg A \\to \\neg(A \\to \\neg B),\\ \\neg A \\vdash A \\to \\neg B$　—— ($6,\\ \\to\\text{引入}$)\n8. $\\neg A \\to \\neg(A \\to \\neg B) \\vdash A$　—— ($3, 7,\\ \\neg\\text{引入/消除}$)\n应用 $\\to\\text{引入}$ 即得证。",
      "note": ""
    },
    {
      "id": "old_2015logic_05",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2015年哈工大《数理逻辑》期末试题 第7题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "谓词演算系统FC",
        "量词分配",
        "形式证明"
      ],
      "question": "在谓词演算系统 $FC$ 中证明：（20分）\n(1) $\\vdash_{FC} (\\exists x P(x) \\to \\forall x Q(x)) \\to \\forall x (P(x) \\to Q(x))$\n(2) $\\forall x (P(x) \\to \\neg(Q(y) \\to \\neg R(x))) \\vdash_{FC} \\exists x P(x) \\to Q(y)$",
      "answer": "(1) 由演绎定理，只需证 $\\exists x P(x) \\to \\forall x Q(x) \\vdash_{FC} \\forall x(P(x) \\to Q(x))$：\n1. $P(x) \\to \\exists x P(x)$　—— (定理 5.2.2)\n2. $\\forall x Q(x) \\to Q(x)$　—— (定理 5.2.1)\n3. $\\exists x P(x) \\to \\forall x Q(x) \\vdash \\exists x P(x) \\to \\forall x Q(x)$　—— (前提)\n4. $\\exists x P(x) \\to \\forall x Q(x) \\vdash P(x) \\to Q(x)$　—— ($1, 2, 3$, 传递性/三段论)\n5. $\\exists x P(x) \\to \\forall x Q(x) \\vdash \\forall x(P(x) \\to Q(x))$　—— ($4$, 全称推广，因 $x$ 在前提中无自由出现)\n再由演绎定理即得证。\n\n(2) 令 $\\Gamma_1 = \\{\\forall x(P(x) \\to \\neg(Q(y) \\to \\neg R(x)))\\}$，先证明 $\\Gamma_1,\\ P(x) \\vdash_{FC} Q(y)$：\n1. $\\Gamma_1,\\ P(x) \\vdash P(x)$　—— (前提)\n2. $\\Gamma_1,\\ P(x) \\vdash \\forall x(P(x) \\to \\neg(Q(y) \\to \\neg R(x)))$　—— (前提)\n3. $\\forall x(P(x) \\to \\neg(Q(y) \\to \\neg R(x))) \\to (P(x) \\to \\neg(Q(y) \\to \\neg R(x)))$　—— (定理 5.2.1)\n4. $\\Gamma_1,\\ P(x) \\vdash P(x) \\to \\neg(Q(y) \\to \\neg R(x))$　—— ($2, 3,\\ r_{mp}$)\n5. $\\Gamma_1,\\ P(x) \\vdash \\neg(Q(y) \\to \\neg R(x))$　—— ($1, 4,\\ r_{mp}$)\n6. $\\neg Q(y) \\to (Q(y) \\to \\neg R(x))$　—— (定理 3.1.3)\n7. $\\neg(Q(y) \\to \\neg R(x)) \\to Q(y)$　—— ($6$, 逆否)\n8. $\\Gamma_1,\\ P(x) \\vdash Q(y)$　—— ($5, 7,\\ r_{mp}$)\n9. $\\Gamma_1,\\ \\exists x P(x) \\vdash Q(y)$　—— ($8$, 存在消除，因 $x$ 在 $\\Gamma_1$ 和 $Q(y)$ 中均无自由出现)\n由演绎定理，得 $\\forall x(P(x) \\to \\neg(Q(y) \\to \\neg R(x))) \\vdash_{FC} \\exists x P(x) \\to Q(y)$。",
      "note": ""
    },
    {
      "id": "old_2015logic_06",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2015年哈工大《数理逻辑》期末试题 第8题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "谓词逻辑形式化",
        "一阶逻辑FC",
        "逻辑推理"
      ],
      "question": "“只要是计算机系的本科生或者研究生，就一定学过 C 语言和 Java。如果是学过 C 语言或者 C++ 语言的学生，那么就一定会编程。因此只是计算机系的本科生，就会编程。”\n将上面三句话分别用谓词公式表示出来，并在 $FC$ 中证明其推理的正确性。（原手打卷误写作“在 PC 中证明”，应为在 $FC$ 中证明，15分）",
      "answer": "设论域为全体学生，定义一元谓词：\n- $P(x)$：$x$ 是计算机系的本科生；\n- $Q(x)$：$x$ 是计算机系的研究生；\n- $R(x)$：$x$ 学过 C 语言；\n- $S(x)$：$x$ 学过 Java；\n- $T(x)$：$x$ 学过 C++ 语言；\n- $U(x)$：$x$ 会编程。\n\n**形式化表示**（注：按字面“只是计算机系的本科生”即 $P(x) \\land \\neg Q(x)$，第一句若作互斥析取或相容析取皆可推得；若按“只要是”作相容析取则更直接）：\n- 前提 1：$\\forall x\\, ((P(x) \\land \\neg Q(x)) \\lor (\\neg P(x) \\land Q(x)) \\to R(x) \\land S(x))$（或相容析取 $\\forall x\\, ((P(x) \\lor Q(x)) \\to R(x) \\land S(x))$）；\n- 前提 2：$\\forall x\\, (R(x) \\lor T(x) \\to U(x))$；\n- 结论：$\\forall x\\, (P(x) \\land \\neg Q(x) \\to U(x))$。\n\n**在 $FC$ 中证明**：记前提公式集为 $\\Gamma$：\n1. $\\Gamma,\\ P(x) \\land \\neg Q(x) \\vdash P(x) \\land \\neg Q(x)$　—— (前提)\n2. $P(x) \\land \\neg Q(x) \\to ((P(x) \\land \\neg Q(x)) \\lor (\\neg P(x) \\land Q(x)))$　—— (定理 3.1.15)\n3. $\\Gamma,\\ P(x) \\land \\neg Q(x) \\vdash (P(x) \\land \\neg Q(x)) \\lor (\\neg P(x) \\land Q(x))$　—— ($1, 2,\\ r_{mp}$)\n4. $\\Gamma,\\ P(x) \\land \\neg Q(x) \\vdash \\forall x\\,((P(x) \\land \\neg Q(x)) \\lor (\\neg P(x) \\land Q(x)) \\to R(x) \\land S(x))$　—— (前提)\n5. $\\forall x\\,(\\dots) \\to (((P(x) \\land \\neg Q(x)) \\lor (\\neg P(x) \\land Q(x))) \\to R(x) \\land S(x))$　—— (定理 5.2.1)\n6. $\\Gamma,\\ P(x) \\land \\neg Q(x) \\vdash ((P(x) \\land \\neg Q(x)) \\lor (\\neg P(x) \\land Q(x))) \\to R(x) \\land S(x)$　—— ($4, 5,\\ r_{mp}$)\n7. $\\Gamma,\\ P(x) \\land \\neg Q(x) \\vdash R(x) \\land S(x)$　—— ($3, 6,\\ r_{mp}$)\n8. $R(x) \\land S(x) \\to R(x)$　—— (定理 3.1.16)\n9. $\\Gamma,\\ P(x) \\land \\neg Q(x) \\vdash R(x)$　—— ($7, 8,\\ r_{mp}$)\n10. $R(x) \\to R(x) \\lor T(x)$　—— (定理 3.1.15)\n11. $\\Gamma,\\ P(x) \\land \\neg Q(x) \\vdash R(x) \\lor T(x)$　—— ($9, 10,\\ r_{mp}$)\n12. $\\Gamma,\\ P(x) \\land \\neg Q(x) \\vdash \\forall x\\,(R(x) \\lor T(x) \\to U(x))$　—— (前提)\n13. $\\forall x\\,(R(x) \\lor T(x) \\to U(x)) \\to (R(x) \\lor T(x) \\to U(x))$　—— (定理 5.2.1)\n14. $\\Gamma,\\ P(x) \\land \\neg Q(x) \\vdash R(x) \\lor T(x) \\to U(x)$　—— ($12, 13,\\ r_{mp}$)\n15. $\\Gamma,\\ P(x) \\land \\neg Q(x) \\vdash U(x)$　—— ($11, 14,\\ r_{mp}$)\n16. $\\Gamma \\vdash P(x) \\land \\neg Q(x) \\to U(x)$　—— ($15$, 演绎定理)\n17. $\\Gamma \\vdash \\forall x\\,(P(x) \\land \\neg Q(x) \\to U(x))$　—— ($16$, 全称推广，因 $x$ 在 $\\Gamma$ 中无自由出现)",
      "note": "注意原手打版误写“PC中证明”，实际为一阶谓词推理应在 FC 中证明；若将“只是”视为“只要是”的笔误，则第一句应采用相容析取 $P(x)\\lor Q(x)$ 结论为 $\\forall x(P(x)\\to U(x))$，证明同理更简。"
    },
    {
      "id": "old_2016logic_01",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2016年哈工大《数理逻辑》A期末试题 第1题",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "主合取范式",
        "主析取范式",
        "双条件"
      ],
      "question": "求公式 $(p \\to \\neg r) \\lor (\\neg p \\leftrightarrow q)$ 的主合取范式和主析取范式。（10分）",
      "answer": "列真值表（或等值变换）：\n$(p \\to \\neg r) \\lor (\\neg p \\leftrightarrow q) \\Leftrightarrow (\\neg p \\lor \\neg r) \\lor (\\neg p \\leftrightarrow q)$。\n当且仅当 $\\neg p \\lor \\neg r = 0$（即 $p = 1, r = 1$）且 $\\neg p \\leftrightarrow q = 0$（因 $\\neg p = 0$，故需 $q = 1$）时，原公式为假，即成假指派有且仅有 $(p, q, r) = (1, 1, 1)$。其余 $7$ 个指派下公式均为真。\n\n因此：\n- **主合取范式**：\n  $$\\neg p \\lor \\neg q \\lor \\neg r$$\n- **主析取范式**：\n  $$(\\neg p \\land \\neg q \\land \\neg r) \\lor (\\neg p \\land \\neg q \\land r) \\lor (\\neg p \\land q \\land \\neg r) \\lor (\\neg p \\land q \\land r) \\lor (p \\land \\neg q \\land \\neg r) \\lor (p \\land \\neg q \\land r) \\lor (p \\land q \\land \\neg r)$$",
      "note": ""
    },
    {
      "id": "old_2016logic_02",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2016年哈工大《数理逻辑》A期末试题 第2题",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "完全联结词集",
        "Sheffer竖",
        "Peirce箭"
      ],
      "question": "分别用“$\\uparrow$”和“$\\downarrow$”等价表示公式 $(p \\land q) \\to (\\neg q \\land r)$。（10分）",
      "answer": "先将原公式等值化简：\n$$(p \\land q) \\to (\\neg q \\land r) \\Leftrightarrow \\neg(p \\land q) \\lor (\\neg q \\land r) \\Leftrightarrow \\neg p \\lor \\neg q \\lor (\\neg q \\land r) \\Leftrightarrow \\neg p \\lor \\neg q \\Leftrightarrow \\neg(p \\land q).$$\n（注：利用吸收律 $\\neg q \\lor (\\neg q \\land r) \\Leftrightarrow \\neg q$ 极大地化简了公式！）\n\n1. **用“$\\uparrow$”表示**：\n   $$(p \\land q) \\to (\\neg q \\land r) \\Leftrightarrow \\neg(p \\land q) \\Leftrightarrow p \\uparrow q.$$\n2. **用“$\\downarrow$”表示**：\n   $$(p \\land q) \\to (\\neg q \\land r) \\Leftrightarrow \\neg p \\lor \\neg q \\Leftrightarrow (p \\downarrow p) \\lor (q \\downarrow q) \\Leftrightarrow ((p \\downarrow p) \\downarrow (q \\downarrow q)) \\downarrow ((p \\downarrow p) \\downarrow (q \\downarrow q)).$$",
      "note": "化简意识极其重要：直接套用定义会非常冗长，利用吸收律一步化简成 $\\neg(p\\land q)$ 后“$\\uparrow$”就是 $p \\uparrow q$！"
    },
    {
      "id": "old_2016logic_03",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2016年哈工大《数理逻辑》A期末试题 第3题",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "一阶逻辑",
        "解释与指派",
        "全称量词"
      ],
      "question": "能否构造解释和指派使公式 $A \\to \\forall v A$ 为假？请举例说明。（5分）",
      "answer": "**可以**构造解释和指派使 $A \\to \\forall v A$ 为假（只需取含自由变元 $v$ 的公式 $A$）。\n例如，令 $A$ 为原子公式 $P(v)$，构造如下解释与指派：\n- **论域**：$D = \\{0, 1\\}$；\n- **谓词解释**：$\\overline{P}(0) = T,\\ \\overline{P}(1) = F$；\n- **自由变元指派**：$\\sigma(v) = 0$。\n\n在此解释和指派下：\n- 前件 $A$ 的真值为 $\\overline{P}(\\sigma(v)) = \\overline{P}(0) = T$；\n- 后件 $\\forall v\\, A$ 的真值为 $\\forall x \\in D,\\ \\overline{P}(x) = F$（因为在 $v = 1$ 处 $\\overline{P}(1) = F$）。\n因此公式 $A \\to \\forall v A$ 的真值为 $T \\to F = F$。",
      "note": "该反例直接说明了：一般地 $\\not\\vdash_{FC} A \\to \\forall v A$，尽管由全称推广规则有 $A \\vdash_{FC} \\forall v A$（证明了演绎定理在 $FC$ 中对全称推广施加自由变元限制的必要性）。"
    },
    {
      "id": "old_2016logic_04",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2016年哈工大《数理逻辑》A期末试题 第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "命题演算系统PC",
        "导出定理",
        "形式证明"
      ],
      "question": "在命题演算系统 $PC$ 中证明：（20分）\n(1) $\\vdash_{PC} \\neg(A \\to B) \\to (A \\to (B \\to C))$\n(2) $\\vdash_{PC} ((A \\to \\neg B) \\to \\neg(A \\to \\neg C)) \\to (\\neg B \\to C)$\n(3) $\\vdash_{PC} (C \\to \\neg(A \\to B)) \\to ((C \\to \\neg A) \\to \\neg C)$\n(4) $\\vdash_{PC} ((\\neg A \\to A) \\to \\neg B) \\to ((\\neg A \\to \\neg B) \\to \\neg B)$",
      "answer": "(1)\n1. $B \\to (A \\to B)$　—— ($A_1$)\n2. $\\neg(A \\to B) \\to \\neg B$　—— ($1$, 逆否)\n3. $\\neg B \\to (B \\to C)$　—— (定理 3.1.3)\n4. $\\neg(A \\to B) \\to (B \\to C)$　—— ($2, 3$, 三段论)\n5. $(B \\to C) \\to (A \\to (B \\to C))$　—— ($A_1$)\n6. $\\neg(A \\to B) \\to (A \\to (B \\to C))$　—— ($4, 5$, 三段论)\n\n(2)\n1. $\\neg B \\to (A \\to \\neg B)$　—— ($A_1$)\n2. $\\neg(A \\to \\neg B) \\to B$　—— ($1$, 逆否)\n3. $B \\to (\\neg B \\to C)$　—— (定理 3.1.3)\n4. $\\neg(A \\to \\neg B) \\to (\\neg B \\to C)$　—— ($2, 3$, 三段论)\n5. $\\neg C \\to (A \\to \\neg C)$　—— ($A_1$)\n6. $\\neg(A \\to \\neg C) \\to C$　—— ($5$, 逆否)\n7. $C \\to (\\neg B \\to C)$　—— ($A_1$)\n8. $\\neg(A \\to \\neg C) \\to (\\neg B \\to C)$　—— ($6, 7$, 三段论)\n9. $(\\neg(A \\to \\neg B) \\to (\\neg B \\to C)) \\to ((\\neg(A \\to \\neg C) \\to (\\neg B \\to C)) \\to (((A \\to \\neg B) \\to \\neg(A \\to \\neg C)) \\to (\\neg B \\to C)))$　—— (定理 3.1.14)\n10. $((A \\to \\neg B) \\to \\neg(A \\to \\neg C)) \\to (\\neg B \\to C)$　—— ($4, 8, 9,\\ r_{mp}$)\n\n(3)\n1. $\\neg C \\to ((C \\to \\neg A) \\to \\neg C)$　—— ($A_1$)\n2. $\\neg A \\to (A \\to B)$　—— (定理 3.1.3)\n3. $\\neg(A \\to B) \\to A$　—— ($2$, 逆否)\n4. $(C \\to \\neg A) \\to (A \\to \\neg C)$　—— (逆否)\n5. $A \\to ((C \\to \\neg A) \\to \\neg C)$　—— ($4$, 前件互换定理)\n6. $\\neg(A \\to B) \\to ((C \\to \\neg A) \\to \\neg C)$　—— ($3, 5$, 三段论)\n7. $(\\neg C \\to ((C \\to \\neg A) \\to \\neg C)) \\to ((\\neg(A \\to B) \\to ((C \\to \\neg A) \\to \\neg C)) \\to ((C \\to \\neg(A \\to B)) \\to ((C \\to \\neg A) \\to \\neg C)))$　—— (定理 3.1.14)\n8. $(C \\to \\neg(A \\to B)) \\to ((C \\to \\neg A) \\to \\neg C)$　—— ($1, 6, 7,\\ r_{mp}$)\n\n(4)\n1. $(\\neg A \\to \\neg B) \\to (\\neg A \\to \\neg B)$　—— (定理 3.1.1)\n2. $\\neg A \\to ((\\neg A \\to \\neg B) \\to \\neg B)$　—— ($1$, 前件互换定理)\n3. $A \\to (\\neg A \\to A)$　—— ($A_1$)\n4. $\\neg(\\neg A \\to A) \\to \\neg A$　—— ($3$, 逆否)\n5. $\\neg(\\neg A \\to A) \\to ((\\neg A \\to \\neg B) \\to \\neg B)$　—— ($2, 4$, 三段论)\n6. $\\neg B \\to ((\\neg A \\to \\neg B) \\to \\neg B)$　—— ($A_1$)\n7. $(\\neg(\\neg A \\to A) \\to ((\\neg A \\to \\neg B) \\to \\neg B)) \\to ((\\neg B \\to ((\\neg A \\to \\neg B) \\to \\neg B)) \\to (((\\neg A \\to A) \\to \\neg B) \\to ((\\neg A \\to \\neg B) \\to \\neg B)))$　—— (定理 3.1.14)\n8. $((\\neg A \\to A) \\to \\neg B) \\to ((\\neg A \\to \\neg B) \\to \\neg B)$　—— ($5, 6, 7,\\ r_{mp}$)",
      "note": ""
    },
    {
      "id": "old_2016logic_05",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2016年哈工大《数理逻辑》A期末试题 第6题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "自然演绎系统ND",
        "分配律",
        "形式证明"
      ],
      "question": "在自然演绎系统 $ND$ 中证明：（10分）\n(1) $\\vdash_{ND} ((\\neg A \\to B) \\to \\neg A) \\to \\neg A$\n(2) $\\vdash_{ND} (A \\lor B) \\land (A \\lor C) \\to A \\lor (B \\land C)$",
      "answer": "(1) 只需证 $(\\neg A \\to B) \\to \\neg A \\vdash_{ND} \\neg A$：\n1. $(\\neg A \\to B) \\to \\neg A,\\ A,\\ \\neg A \\vdash A$　—— (公理)\n2. $(\\neg A \\to B) \\to \\neg A,\\ A,\\ \\neg A \\vdash \\neg A$　—— (公理)\n3. $(\\neg A \\to B) \\to \\neg A,\\ A,\\ \\neg A \\vdash B$　—— ($1, 2,\\ \\neg\\text{消除}$)\n4. $(\\neg A \\to B) \\to \\neg A,\\ A \\vdash \\neg A \\to B$　—— ($3,\\ \\to\\text{引入}$)\n5. $(\\neg A \\to B) \\to \\neg A,\\ A \\vdash (\\neg A \\to B) \\to \\neg A$　—— (公理)\n6. $(\\neg A \\to B) \\to \\neg A,\\ A \\vdash \\neg A$　—— ($4, 5,\\ \\to\\text{消除}$)\n7. $(\\neg A \\to B) \\to \\neg A,\\ A \\vdash A$　—— (公理)\n8. $(\\neg A \\to B) \\to \\neg A \\vdash \\neg A$　—— ($6, 7,\\ \\neg\\text{引入}$)\n再由 $\\to\\text{引入}$ 得 $\\vdash_{ND} ((\\neg A \\to B) \\to \\neg A) \\to \\neg A$。\n\n(2) 只需证 $(A \\lor B) \\land (A \\lor C) \\vdash_{ND} A \\lor (B \\land C)$，记 $\\Gamma = \\{(A \\lor B) \\land (A \\lor C)\\}$：\n1. $\\Gamma,\\ A \\vdash A$　—— (公理)\n2. $\\Gamma,\\ A \\vdash A \\lor (B \\land C)$　—— ($1,\\ \\lor\\text{引入}$)\n3. $\\Gamma,\\ \\neg A \\vdash (A \\lor B) \\land (A \\lor C)$　—— (公理)\n4. $\\Gamma,\\ \\neg A \\vdash A \\lor B$　—— ($3,\\ \\land\\text{消除}$)\n5. $\\Gamma,\\ \\neg A,\\ A \\vdash \\neg A$　—— (公理)\n6. $\\Gamma,\\ \\neg A,\\ A \\vdash A$　—— (公理)\n7. $\\Gamma,\\ \\neg A,\\ A \\vdash B$　—— ($5, 6,\\ \\neg\\text{消除}$)\n8. $\\Gamma,\\ \\neg A,\\ B \\vdash B$　—— (公理)\n9. $\\Gamma,\\ \\neg A \\vdash B$　—— ($4, 7, 8,\\ \\lor\\text{消除}$)\n10. $\\Gamma,\\ \\neg A \\vdash A \\lor C$　—— ($3,\\ \\land\\text{消除}$)\n11. $\\Gamma,\\ \\neg A,\\ A \\vdash C$　—— ($5, 6,\\ \\neg\\text{消除}$)\n12. $\\Gamma,\\ \\neg A,\\ C \\vdash C$　—— (公理)\n13. $\\Gamma,\\ \\neg A \\vdash C$　—— ($10, 11, 12,\\ \\lor\\text{消除}$)\n14. $\\Gamma,\\ \\neg A \\vdash B \\land C$　—— ($9, 13,\\ \\land\\text{引入}$)\n15. $\\Gamma,\\ \\neg A \\vdash A \\lor (B \\land C)$　—— ($14,\\ \\lor\\text{引入}$)\n16. $\\Gamma \\vdash A \\lor (B \\land C)$　—— ($2, 15,\\ \\neg\\text{消除/反证分情况}$)\n再由 $\\to\\text{引入}$ 得证。",
      "note": ""
    },
    {
      "id": "old_2017alogic_01",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2017年哈工大《数理逻辑》A期末试题 第3题",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "逻辑蕴涵",
        "反证指派法",
        "真值指派"
      ],
      "question": "判断下列逻辑蕴涵式是否成立，给出理由，其中 $A, B, C, D, E, F$ 为任意命题公式。\n(1) $A \\to B \\lor D,\\ B \\to C \\lor E \\Rightarrow A \\to D \\lor E$\n(2) $A \\to B,\\ C \\to D,\\ E \\to F \\Rightarrow A \\land C \\land E \\to B \\land D \\land F$",
      "answer": "(1) **不成立**。\n构造反例指派：$A = T,\\ B = T,\\ C = T,\\ D = F,\\ E = F$。\n- 左侧：$A \\to B \\lor D = T \\to (T \\lor F) = T$；$B \\to C \\lor E = T \\to (T \\lor F) = T$，左侧前提全真；\n- 右侧：$A \\to D \\lor E = T \\to (F \\lor F) = F$，右侧结论为假。\n因此存在弄真左侧同时弄假右侧的指派，逻辑蕴涵式不成立。\n\n(2) **成立**。\n反证法：假设存在指派弄真左侧全部前提同时弄假右侧结论 $A \\land C \\land E \\to B \\land D \\land F$。\n- 为弄假右侧，必须 $A \\land C \\land E = T$（即 $A = T, C = T, E = T$）且 $B \\land D \\land F = F$；\n- 为弄真左侧前提 $A \\to B,\\ C \\to D,\\ E \\to F$，在 $A = C = E = T$ 下必须有 $B = T,\\ D = T,\\ F = T$；\n- 从而 $B \\land D \\land F = T$，与 $B \\land D \\land F = F$ 矛盾！\n故所有弄真左侧的指派均能弄真右侧，逻辑蕴涵式成立。",
      "note": ""
    },
    {
      "id": "old_2017alogic_02",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2017年哈工大《数理逻辑》A期末试题 第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "命题演算系统PC",
        "演绎定理",
        "形式证明"
      ],
      "question": "在命题演算系统 $PC$ 中证明：\n(1) $\\vdash_{PC} ((A \\to B) \\to (A \\to C)) \\to (A \\to (B \\to C))$\n(2) $\\vdash_{PC} (((A \\to B) \\to B) \\to C) \\to (A \\to C)$\n(3) $A \\to B,\\ (C \\to D) \\to \\neg B,\\ A \\vdash_{PC} C$\n(4) $\\vdash_{PC} (A \\to \\neg(B \\to B)) \\to \\neg A$",
      "answer": "(1) 由演绎定理，只需证 $(A \\to B) \\to (A \\to C),\\ A,\\ B \\vdash_{PC} C$：\n1. $(A \\to B) \\to (A \\to C)$　—— (前提)\n2. $B$　—— (前提)\n3. $B \\to (A \\to B)$　—— ($A_1$)\n4. $A \\to B$　—— ($2, 3,\\ r_{mp}$)\n5. $A \\to C$　—— ($1, 4,\\ r_{mp}$)\n6. $A$　—— (前提)\n7. $C$　—— ($5, 6,\\ r_{mp}$)\n连续应用三次演绎定理即得证。\n\n(2)\n1. $(A \\to B) \\to (A \\to B)$　—— (定理 3.1.1)\n2. $A \\to ((A \\to B) \\to B)$　—— ($1$, 前件互换定理)\n3. $(A \\to ((A \\to B) \\to B)) \\to ((((A \\to B) \\to B) \\to C) \\to (A \\to C))$　—— (加后件定理)\n4. $(((A \\to B) \\to B) \\to C) \\to (A \\to C)$　—— ($2, 3,\\ r_{mp}$)\n\n(3)\n1. $\\neg C \\to (C \\to D)$　—— (定理 3.1.3)\n2. $\\neg(C \\to D) \\to C$　—— ($1$, 逆否)\n3. $(C \\to D) \\to \\neg B$　—— (前提)\n4. $B \\to \\neg(C \\to D)$　—— ($3$, 逆否)\n5. $A \\to B$　—— (前提)\n6. $A$　—— (前提)\n7. $B$　—— ($5, 6,\\ r_{mp}$)\n8. $\\neg(C \\to D)$　—— ($4, 7,\\ r_{mp}$)\n9. $C$　—— ($2, 8,\\ r_{mp}$)\n\n(4)\n1. $\\neg A \\to \\neg A$　—— (定理 3.1.1)\n2. $B \\to B$　—— (定理 3.1.1)\n3. $(B \\to B) \\to (A \\to (B \\to B))$　—— ($A_1$)\n4. $A \\to (B \\to B)$　—— ($2, 3,\\ r_{mp}$)\n5. $\\neg(B \\to B) \\to \\neg A$　—— ($4$, 逆否)\n6. $(\\neg A \\to \\neg A) \\to ((\\neg(B \\to B) \\to \\neg A) \\to ((A \\to \\neg(B \\to B)) \\to \\neg A))$　—— (定理 3.1.14)\n7. $(A \\to \\neg(B \\to B)) \\to \\neg A$　—— ($1, 5, 6,\\ r_{mp}$)",
      "note": "注意第 (1) 小问 $\\vdash ((A\\to B)\\to(A\\to C))\\to(A\\to(B\\to C))$ 在 2017A、2017B 及 2023 秋三次作为压轴小题重复出现，务必熟练掌握！"
    },
    {
      "id": "old_2017alogic_03",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2017年哈工大《数理逻辑》A期末试题 第5题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "自然演绎系统ND",
        "等价引入",
        "析取消除"
      ],
      "question": "在自然演绎系统 $ND$ 中证明：\n(1) $\\vdash_{ND} (A \\lor B \\to C) \\leftrightarrow (A \\to C) \\land (B \\to C)$\n(2) $(A \\lor B) \\land (B \\to C) \\vdash_{ND} A \\lor C$",
      "answer": "(1) 先证 $(A \\lor B \\to C) \\vdash_{ND} (A \\to C) \\land (B \\to C)$：\n1. $A \\lor B \\to C,\\ A \\vdash A \\lor B \\to C$　—— (公理)\n2. $A \\lor B \\to C,\\ A \\vdash A$　—— (公理)\n3. $A \\lor B \\to C,\\ A \\vdash A \\lor B$　—— ($2,\\ \\lor\\text{引入}$)\n4. $A \\lor B \\to C,\\ A \\vdash C$　—— ($1, 3,\\ \\to\\text{消除}$)\n5. $A \\lor B \\to C \\vdash A \\to C$　—— ($4,\\ \\to\\text{引入}$)\n6–9. 同理得 $A \\lor B \\to C \\vdash B \\to C$；\n10. $A \\lor B \\to C \\vdash (A \\to C) \\land (B \\to C)$　—— ($5, 9,\\ \\land\\text{引入}$)\n11. $\\vdash (A \\lor B \\to C) \\to (A \\to C) \\land (B \\to C)$　—— ($10,\\ \\to\\text{引入}$)\n再证 $(A \\to C) \\land (B \\to C),\\ A \\lor B \\vdash_{ND} C$（记 $\\Gamma = \\{(A \\to C) \\land (B \\to C),\\ A \\lor B\\}$）：\n12. $\\Gamma \\vdash A \\lor B$　—— (公理)\n13. $\\Gamma,\\ A \\vdash (A \\to C) \\land (B \\to C)$　—— (公理)\n14. $\\Gamma,\\ A \\vdash A \\to C$　—— ($13,\\ \\land\\text{消除}$)\n15. $\\Gamma,\\ A \\vdash A$　—— (公理)\n16. $\\Gamma,\\ A \\vdash C$　—— ($14, 15,\\ \\to\\text{消除}$)\n17. $\\Gamma,\\ B \\vdash B \\to C$　—— ($\\land\\text{消除}$)\n18. $\\Gamma,\\ B \\vdash B$　—— (公理)\n19. $\\Gamma,\\ B \\vdash C$　—— ($17, 18,\\ \\to\\text{消除}$)\n20. $\\Gamma \\vdash C$　—— ($12, 16, 19,\\ \\lor\\text{消除}$)\n21. $\\vdash (A \\to C) \\land (B \\to C) \\to (A \\lor B \\to C)$　—— ($20$ 连续两次 $\\to\\text{引入}$)\n22. $\\vdash (A \\lor B \\to C) \\leftrightarrow (A \\to C) \\land (B \\to C)$　—— ($11, 21,\\ \\leftrightarrow\\text{引入}$)\n\n(2) 记 $\\Gamma = \\{(A \\lor B) \\land (B \\to C)\\}$：\n1. $\\Gamma \\vdash (A \\lor B) \\land (B \\to C)$　—— (公理)\n2. $\\Gamma \\vdash A \\lor B$　—— ($1,\\ \\land\\text{消除}$)\n3. $\\Gamma,\\ A \\vdash A$　—— (公理)\n4. $\\Gamma,\\ A \\vdash A \\lor C$　—— ($3,\\ \\lor\\text{引入}$)\n5. $\\Gamma,\\ B \\vdash (A \\lor B) \\land (B \\to C)$　—— (公理)\n6. $\\Gamma,\\ B \\vdash B \\to C$　—— ($5,\\ \\land\\text{消除}$)\n7. $\\Gamma,\\ B \\vdash B$　—— (公理)\n8. $\\Gamma,\\ B \\vdash C$　—— ($6, 7,\\ \\to\\text{消除}$)\n9. $\\Gamma,\\ B \\vdash A \\lor C$　—— ($8,\\ \\lor\\text{引入}$)\n10. $\\Gamma \\vdash A \\lor C$　—— ($2, 4, 9,\\ \\lor\\text{消除}$)",
      "note": ""
    },
    {
      "id": "old_2017alogic_04",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2017年哈工大《数理逻辑》A期末试题 第6题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "谓词演算系统FC",
        "量词辖域收缩",
        "形式证明"
      ],
      "question": "在谓词演算系统 $FC$ 中证明：$\\vdash_{FC} \\forall v(A \\to B) \\leftrightarrow (A \\to \\forall v B)$，其中 $v$ 在 $A$ 中无自由出现。",
      "answer": "先证 $\\vdash_{FC} \\forall v(A \\to B) \\to (A \\to \\forall v B)$，由演绎定理只需证 $\\forall v(A \\to B),\\ A \\vdash_{FC} \\forall v B$：\n1. $\\forall v(A \\to B),\\ A \\vdash \\forall v(A \\to B)$　—— (前提)\n2. $\\forall v(A \\to B),\\ A \\vdash \\forall v(A \\to B) \\to (\\forall v A \\to \\forall v B)$　—— ($AX_3$)\n3. $\\forall v(A \\to B),\\ A \\vdash \\forall v A \\to \\forall v B$　—— ($1, 2,\\ r_{mp}$)\n4. $\\forall v(A \\to B),\\ A \\vdash A$　—— (前提)\n5. $\\forall v(A \\to B),\\ A \\vdash \\forall v A$　—— ($4$, 全称推广，注意此处其实也可直接用公理 $A \\to \\forall v A$（$v$ 在 $A$ 中无自由出现）以避免演绎定理变元限制，因 $v$ 在 $A$ 中无自由出现，故全称推广完全合法！)\n6. $\\forall v(A \\to B),\\ A \\vdash \\forall v B$　—— ($3, 5,\\ r_{mp}$)\n应用两次演绎定理得 $\\vdash_{FC} \\forall v(A \\to B) \\to (A \\to \\forall v B)$。\n\n再证 $\\vdash_{FC} (A \\to \\forall v B) \\to \\forall v(A \\to B)$，只需证 $A \\to \\forall v B \\vdash_{FC} \\forall v(A \\to B)$：\n1. $A \\to \\forall v B \\vdash A \\to \\forall v B$　—— (前提)\n2. $\\forall v B \\to B$　—— (定理 5.2.1)\n3. $A \\to \\forall v B \\vdash A \\to B$　—— ($1, 2$, 三段论)\n4. $A \\to \\forall v B \\vdash \\forall v(A \\to B)$　—— ($3$, 全称推广，因 $v$ 在 $A$ 中无自由出现且在 $\\forall v B$ 中约束，故 $v$ 在前提 $A \\to \\forall v B$ 中无自由出现)\n应用演绎定理得 $\\vdash_{FC} (A \\to \\forall v B) \\to \\forall v(A \\to B)$。\n综合两方向即得 $\\vdash_{FC} \\forall v(A \\to B) \\leftrightarrow (A \\to \\forall v B)$。",
      "note": "2020秋数理逻辑回忆版第6题也考了左向右方向（当时笔误写成了 $v$ 在 $B$ 中无自由出现，而标准定理条件正是本题的“$v$ 在 $A$ 中无自由出现”）。"
    },
    {
      "id": "old_2017alogic_05",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2017年哈工大《数理逻辑》A期末试题 第8题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "谓词逻辑形式化",
        "饮者悖论",
        "一阶逻辑FC"
      ],
      "question": "将“班级里一定有一个人，如果她抽烟，则班级里所有同学都抽烟”形式化，并在谓词演算系统 $FC$ 中证明。",
      "answer": "设论域为班级里的全体同学（非空论域），令谓词 $P(v)$ 表示“$v$ 抽烟”，则命题形式化为：\n$$\\vdash_{FC} \\exists v\\, (P(v) \\to \\forall v\\, P(v)),$$\n即在 $FC$ 中证明 $\\vdash_{FC} \\neg \\forall v\\, \\neg(P(v) \\to \\forall v\\, P(v))$。\n\n**证明**：\n1. $\\neg P(v) \\to (P(v) \\to \\forall v\\, P(v))$　—— (定理 3.1.3)\n2. $\\neg(P(v) \\to \\forall v\\, P(v)) \\to P(v)$　—— ($1$, 逆否)\n3. $\\forall v\\, P(v) \\to (P(v) \\to \\forall v\\, P(v))$　—— ($A_1$)\n4. $\\neg(P(v) \\to \\forall v\\, P(v)) \\to \\neg \\forall v\\, P(v)$　—— ($3$, 逆否)\n5. $\\forall v\\, (\\neg(P(v) \\to \\forall v\\, P(v)) \\to P(v))$　—— ($2$, 全称推广)\n6. $\\forall v\\, (\\neg(P(v) \\to \\forall v\\, P(v)) \\to P(v)) \\to (\\forall v\\, \\neg(P(v) \\to \\forall v\\, P(v)) \\to \\forall v\\, P(v))$　—— ($AX_3$)\n7. $\\forall v\\, \\neg(P(v) \\to \\forall v\\, P(v)) \\to \\forall v\\, P(v)$　—— ($5, 6,\\ r_{mp}$)\n8. $\\forall v\\, (\\neg(P(v) \\to \\forall v\\, P(v)) \\to \\neg \\forall v\\, P(v))$　—— ($4$, 全称推广)\n9. $\\forall v\\, (\\neg(P(v) \\to \\forall v\\, P(v)) \\to \\neg \\forall v\\, P(v)) \\to (\\forall v\\, \\neg(P(v) \\to \\forall v\\, P(v)) \\to \\forall v\\, \\neg \\forall v\\, P(v))$　—— ($AX_3$)\n10. $\\forall v\\, \\neg(P(v) \\to \\forall v\\, P(v)) \\to \\forall v\\, \\neg \\forall v\\, P(v)$　—— ($8, 9,\\ r_{mp}$)\n11. $\\forall v\\, \\neg \\forall v\\, P(v) \\to \\neg \\forall v\\, P(v)$　—— (定理 5.2.1)\n12. $\\forall v\\, \\neg(P(v) \\to \\forall v\\, P(v)) \\to \\neg \\forall v\\, P(v)$　—— ($10, 11$, 三段论)\n13. $\\forall v\\, \\neg(P(v) \\to \\forall v\\, P(v)) \\vdash \\forall v\\, P(v)$　—— ($7$, 演绎定理逆用)\n14. $\\forall v\\, \\neg(P(v) \\to \\forall v\\, P(v)) \\vdash \\neg \\forall v\\, P(v)$　—— ($12$, 演绎定理逆用)\n15. $\\vdash_{FC} \\neg \\forall v\\, \\neg(P(v) \\to \\forall v\\, P(v))$　—— ($13, 14$, 反证法)\n即 $\\vdash_{FC} \\exists v\\, (P(v) \\to \\forall v\\, P(v))$。",
      "note": "哈工大数理逻辑超级经典真题（即逻辑学著名的“饮者悖论 Drinker Paradox”），直观理解：若所有人都抽烟则任选一人皆成立；若有人不抽烟，则选那位不抽烟的人，前件为假从而蕴涵式为真！"
    },
    {
      "id": "old_2017blogic_01",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2017年哈工大《数理逻辑》B期末试题 第2题",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "完全联结词集",
        "Peirce箭"
      ],
      "question": "用“$\\downarrow$”表示公式 $(p \\to q) \\to \\neg r$。",
      "answer": "利用等值演算化简并转化为“$\\downarrow$”（$A \\downarrow B \\Leftrightarrow \\neg(A \\lor B),\\ \\neg A \\Leftrightarrow A \\downarrow A,\\ A \\lor B \\Leftrightarrow (A \\downarrow B) \\downarrow (A \\downarrow B)$）：\n$$\\begin{aligned}\n(p \\to q) \\to \\neg r &\\Leftrightarrow \\neg(\\neg p \\lor q) \\lor \\neg r \\\\\n&\\Leftrightarrow (\\neg p \\downarrow q) \\lor \\neg r \\\\\n&\\Leftrightarrow ((\\neg p \\downarrow q) \\downarrow \\neg r) \\downarrow ((\\neg p \\downarrow q) \\downarrow \\neg r) \\\\\n&\\Leftrightarrow (((p \\downarrow p) \\downarrow q) \\downarrow (r \\downarrow r)) \\downarrow (((p \\downarrow p) \\downarrow q) \\downarrow (r \\downarrow r)).\n\\end{aligned}$$",
      "note": ""
    },
    {
      "id": "old_2017blogic_02",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2017年哈工大《数理逻辑》B期末试题 第3题",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "一阶逻辑FC",
        "全称推广",
        "演绎定理",
        "语义反例"
      ],
      "question": "设 $A, B$ 为 $FC$ 任意公式，举例说明 $A \\to B \\vdash_{FC} \\forall v A \\to \\forall v B$ 不一定成立。",
      "answer": "由 $FC$ 中的演绎定理（注意到 $A \\to B$ 可能含自由变元 $v$，实际上命题应理解为判定 $\\vdash_{FC} (A \\to B) \\to (\\forall v A \\to \\forall v B)$ 是否恒真，而因 $A \\to B \\vdash_{FC} \\forall v A \\to \\forall v B$ 若对任意 $A, B$ 均成立则对无自由变元或普遍有效性而言必有 $(A \\to B) \\to (\\forall v A \\to \\forall v B)$ 永真；具体可用 $A \\to B \\to (\\forall v A \\to \\forall v B)$ 在语义上的反例说明）：\n\n取公式 $A$ 为 $P(v)$，$B$ 为 $Q(v)$，构造如下解释与自由变元指派：\n- **论域**：$D = \\{0, 1\\}$；\n- **谓词解释**：$\\overline{P}(0) = T,\\ \\overline{P}(1) = T$；$\\overline{Q}(0) = T,\\ \\overline{Q}(1) = F$；\n- **自由变元指派**：$\\sigma(v) = 0$。\n\n检验真值：\n- 前提 $A \\to B$（即 $P(v) \\to Q(v)$）在 $\\sigma(v) = 0$ 下取值为 $\\overline{P}(0) \\to \\overline{Q}(0) = T \\to T = T$；\n- 结论 $\\forall v A \\to \\forall v B$（即 $\\forall v P(v) \\to \\forall v Q(v)$）中，$\\forall v P(v)$ 为 $T$，而 $\\forall v Q(v)$ 为 $F$（因为 $\\overline{Q}(1) = F$），故结论取值为 $T \\to F = F$。\n\n由于存在使前提 $A \\to B$ 为真而结论 $\\forall v A \\to \\forall v B$ 为假的解释与指派，由 $FC$ 的可靠性定理可知 $A \\to B \\vdash_{FC} \\forall v A \\to \\forall v B$ 不一定成立。（注：若加强前提为 $\\vdash_{FC} A \\to B$，则可由全称推广与 $AX_3$ 推出 $\\vdash_{FC} \\forall v A \\to \\forall v B$。）",
      "note": ""
    },
    {
      "id": "old_2017blogic_03",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2017年哈工大《数理逻辑》B期末试题 第5题(2)(3)(4)",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "命题演算系统PC",
        "演绎定理",
        "形式证明"
      ],
      "question": "在命题演算系统 $PC$ 中证明：（注：原第(1)小问与2017A第4(1)题完全相同，此处收其余三问）\n(2) $\\vdash_{PC} B \\to ((B \\to C) \\to (\\neg A \\to C))$\n(3) $\\vdash_{PC} (A \\to B) \\to (\\neg B \\to (A \\to \\neg A))$\n(4) $\\neg((A \\to B) \\to \\neg(B \\to A)),\\ A \\vdash_{PC} B$",
      "answer": "【参考解答】\n(2) 由演绎定理，只需证 $B,\\ B \\to C \\vdash_{PC} \\neg A \\to C$：\n1. $B$　—— (前提)\n2. $B \\to C$　—— (前提)\n3. $C$　—— ($1, 2,\\ r_{mp}$)\n4. $C \\to (\\neg A \\to C)$　—— ($A_1$)\n5. $\\neg A \\to C$　—— ($3, 4,\\ r_{mp}$)\n连续应用两次演绎定理，得 $\\vdash_{PC} B \\to ((B \\to C) \\to (\\neg A \\to C))$。\n\n(3) 由演绎定理，只需证 $A \\to B,\\ \\neg B \\vdash_{PC} A \\to \\neg A$：\n1. $A \\to B$　—— (前提)\n2. $\\neg B \\to \\neg A$　—— ($1$, 逆否)\n3. $\\neg B$　—— (前提)\n4. $\\neg A$　—— ($2, 3,\\ r_{mp}$)\n5. $\\neg A \\to (A \\to \\neg A)$　—— ($A_1$)\n6. $A \\to \\neg A$　—— ($4, 5,\\ r_{mp}$)\n连续应用两次演绎定理，得 $\\vdash_{PC} (A \\to B) \\to (\\neg B \\to (A \\to \\neg A))$。\n\n(4)\n1. $\\neg((A \\to B) \\to \\neg(B \\to A))$　—— (前提)\n2. $\\neg(A \\to B) \\to ((A \\to B) \\to \\neg(B \\to A))$　—— (定理 3.1.3)\n3. $\\neg((A \\to B) \\to \\neg(B \\to A)) \\to (A \\to B)$　—— ($2$, 逆否)\n4. $A \\to B$　—— ($1, 3,\\ r_{mp}$)\n5. $A$　—— (前提)\n6. $B$　—— ($4, 5,\\ r_{mp}$)",
      "note": ""
    },
    {
      "id": "old_2017blogic_04",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2017年哈工大《数理逻辑》B期末试题 第7题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "谓词演算系统FC",
        "存在量词",
        "形式证明"
      ],
      "question": "在谓词演算系统 $FC$ 中证明：\n(1) $\\vdash_{FC} (\\exists x A \\to \\forall x \\neg B) \\to \\forall x(A \\to \\neg B)$\n(2) $\\forall x(P(x) \\to Q(x)),\\ \\neg\\forall x(P(x) \\to \\neg R(x)) \\vdash_{FC} \\exists x \\neg(Q(x) \\to \\neg R(x))$",
      "answer": "【参考解答】\n(1) 由演绎定理，只需证 $\\exists x A \\to \\forall x \\neg B \\vdash_{FC} \\forall x(A \\to \\neg B)$（由于 $x$ 在前提 $\\exists x A \\to \\forall x \\neg B$ 中均为约束出现，无自由出现，故全称推广合法）：\n1. $\\exists x A \\to \\forall x \\neg B$　—— (前提)\n2. $A \\to \\exists x A$　—— (定理 5.2.2)\n3. $A \\to \\forall x \\neg B$　—— ($1, 2$, 三段论)\n4. $\\forall x \\neg B \\to \\neg B$　—— (定理 5.2.1)\n5. $A \\to \\neg B$　—— ($3, 4$, 三段论)\n6. $\\forall x(A \\to \\neg B)$　—— ($5$, 全称推广)\n应用演绎定理即得 $\\vdash_{FC} (\\exists x A \\to \\forall x \\neg B) \\to \\forall x(A \\to \\neg B)$。\n\n(2) 注意到 $\\exists x \\neg(Q(x) \\to \\neg R(x))$ 即 $\\neg \\forall x(Q(x) \\to \\neg R(x))$。记 $\\Gamma = \\{\\forall x(P(x) \\to Q(x)),\\ \\neg\\forall x(P(x) \\to \\neg R(x))\\}$，利用反证法，附加前提 $\\forall x(Q(x) \\to \\neg R(x))$：\n1. $\\Gamma,\\ \\forall x(Q(x) \\to \\neg R(x)) \\vdash \\forall x(P(x) \\to Q(x))$　—— (前提)\n2. $\\Gamma,\\ \\forall x(Q(x) \\to \\neg R(x)) \\vdash P(x) \\to Q(x)$　—— ($1$ 与定理 5.2.1, $r_{mp}$)\n3. $\\Gamma,\\ \\forall x(Q(x) \\to \\neg R(x)) \\vdash \\forall x(Q(x) \\to \\neg R(x))$　—— (前提)\n4. $\\Gamma,\\ \\forall x(Q(x) \\to \\neg R(x)) \\vdash Q(x) \\to \\neg R(x)$　—— ($3$ 与定理 5.2.1, $r_{mp}$)\n5. $\\Gamma,\\ \\forall x(Q(x) \\to \\neg R(x)) \\vdash P(x) \\to \\neg R(x)$　—— ($2, 4$, 三段论)\n6. $\\Gamma,\\ \\forall x(Q(x) \\to \\neg R(x)) \\vdash \\forall x(P(x) \\to \\neg R(x))$　—— ($5$, 全称推广，因 $x$ 在各前提中无自由出现)\n7. $\\Gamma,\\ \\forall x(Q(x) \\to \\neg R(x)) \\vdash \\neg \\forall x(P(x) \\to \\neg R(x))$　—— (前提)\n8. $\\Gamma \\vdash \\neg \\forall x(Q(x) \\to \\neg R(x))$，即 $\\Gamma \\vdash \\exists x \\neg(Q(x) \\to \\neg R(x))$　—— ($6, 7$, 反证法)",
      "note": ""
    },
    {
      "id": "old_2017blogic_05",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2017年哈工大《数理逻辑》B期末试题 第8题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "谓词逻辑形式化",
        "一阶逻辑FC",
        "逻辑推理"
      ],
      "question": "大学里的学生不是本科生就是研究生。有的学生是高材生。$\\mathrm{John}$ 不是研究生，但是高材生。则如果 $\\mathrm{John}$ 是大学里的学生必是本科生。请将上述逻辑推理用谓词公式表示出来，并在 $FC$ 中证明正确性。",
      "answer": "设谓词符号（论域为全体人）：\n- $S(x)$：$x$ 是大学里的学生；\n- $B(x)$：$x$ 是本科生；\n- $G(x)$：$x$ 是研究生；\n- $P(x)$：$x$ 是高材生；\n- 个体常元 $\\mathrm{John}$。\n\n**形式化表示**（记 $\\oplus$ 为互斥析取，即 $(B(x) \\land \\neg G(x)) \\lor (\\neg B(x) \\land G(x))$ 或 $\\neg(B(x) \\leftrightarrow G(x))$）：\n- 前提 1：$\\forall x\\, (S(x) \\to (B(x) \\oplus G(x)))$；\n- 前提 2：$\\exists x\\, P(x)$（注：若精确表“有的学生是高材生”可写 $\\exists x\\,(S(x)\\land P(x))$，推理中不用此前提）；\n- 前提 3：$\\neg G(\\mathrm{John}) \\land P(\\mathrm{John})$；\n- 结论：$S(\\mathrm{John}) \\to B(\\mathrm{John})$。\n\n**在 $FC$ 中证明**：记前提公式集为 $\\Gamma$，由演绎定理只需证 $\\Gamma,\\ S(\\mathrm{John}) \\vdash_{FC} B(\\mathrm{John})$，再使用反证法附加 $\\neg B(\\mathrm{John})$：\n1. $\\Gamma,\\ S(\\mathrm{John}),\\ \\neg B(\\mathrm{John}) \\vdash \\neg G(\\mathrm{John}) \\land P(\\mathrm{John})$　—— (前提)\n2. $\\neg G(\\mathrm{John}) \\land P(\\mathrm{John}) \\to \\neg G(\\mathrm{John})$　—— (定理 3.1.16)\n3. $\\Gamma,\\ S(\\mathrm{John}),\\ \\neg B(\\mathrm{John}) \\vdash \\neg G(\\mathrm{John})$　—— ($1, 2,\\ r_{mp}$)\n4. $\\neg G(\\mathrm{John}) \\to (\\neg B(\\mathrm{John}) \\to \\neg G(\\mathrm{John}))$　—— ($A_1$)\n5. $\\Gamma,\\ S(\\mathrm{John}),\\ \\neg B(\\mathrm{John}) \\vdash \\neg B(\\mathrm{John}) \\to \\neg G(\\mathrm{John})$　—— ($3, 4,\\ r_{mp}$)\n6. $\\Gamma,\\ S(\\mathrm{John}),\\ \\neg B(\\mathrm{John}) \\vdash G(\\mathrm{John}) \\to B(\\mathrm{John})$　—— ($5$, 逆否)\n7. $\\Gamma,\\ S(\\mathrm{John}),\\ \\neg B(\\mathrm{John}) \\vdash \\neg B(\\mathrm{John})$　—— (前提)\n8. $\\neg B(\\mathrm{John}) \\to (B(\\mathrm{John}) \\to G(\\mathrm{John}))$　—— (定理 3.1.3)\n9. $\\Gamma,\\ S(\\mathrm{John}),\\ \\neg B(\\mathrm{John}) \\vdash B(\\mathrm{John}) \\to G(\\mathrm{John})$　—— ($7, 8,\\ r_{mp}$)\n10. $\\Gamma,\\ S(\\mathrm{John}),\\ \\neg B(\\mathrm{John}) \\vdash B(\\mathrm{John}) \\leftrightarrow G(\\mathrm{John})$　—— ($6, 9$ 合取/等价定义)\n11. $\\Gamma,\\ S(\\mathrm{John}),\\ \\neg B(\\mathrm{John}) \\vdash \\forall x\\,(S(x) \\to (B(x) \\oplus G(x)))$　—— (前提)\n12. $\\forall x\\,(S(x) \\to (B(x) \\oplus G(x))) \\to (S(\\mathrm{John}) \\to (B(\\mathrm{John}) \\oplus G(\\mathrm{John})))$　—— (定理 5.2.1)\n13. $\\Gamma,\\ S(\\mathrm{John}),\\ \\neg B(\\mathrm{John}) \\vdash S(\\mathrm{John}) \\to (B(\\mathrm{John}) \\oplus G(\\mathrm{John}))$　—— ($11, 12,\\ r_{mp}$)\n14. $\\Gamma,\\ S(\\mathrm{John}),\\ \\neg B(\\mathrm{John}) \\vdash S(\\mathrm{John})$　—— (前提)\n15. $\\Gamma,\\ S(\\mathrm{John}),\\ \\neg B(\\mathrm{John}) \\vdash B(\\mathrm{John}) \\oplus G(\\mathrm{John})$，即 $\\neg(B(\\mathrm{John}) \\leftrightarrow G(\\mathrm{John}))$　—— ($13, 14,\\ r_{mp}$)\n16. $\\Gamma,\\ S(\\mathrm{John}) \\vdash B(\\mathrm{John})$　—— ($10, 15$, 反证法)\n17. $\\Gamma \\vdash S(\\mathrm{John}) \\to B(\\mathrm{John})$　—— ($16$, 演绎定理)",
      "note": "注意原答案 PDF 文件把本题的解答错放进了《2015-数理逻辑-期末试题及答案.pdf》第 2-3 页。"
    },
    {
      "id": "old_2020logic_01",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2020秋数理逻辑试卷回忆版（卷面标2022春）第1题",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "主合取范式",
        "主析取范式",
        "命题逻辑"
      ],
      "question": "求出公式 $(p \\land \\neg q) \\to (q \\lor \\neg r)$ 的主合取范式和主析取范式。（10分）",
      "answer": "【参考解答】\n先利用等值演算化简该公式：\n$$(p \\land \\neg q) \\to (q \\lor \\neg r) \\Leftrightarrow \\neg(p \\land \\neg q) \\lor (q \\lor \\neg r) \\Leftrightarrow \\neg p \\lor q \\lor \\neg r.$$\n该公式仅含一个极大项 $\\neg p \\lor q \\lor \\neg r$（对应成假赋值 $p=1, q=0, r=1$，即极小项编号 $m_5$，极大项编号 $M_5$）。\n因此：\n- **主合取范式**：\n  $$\\neg p \\lor q \\lor \\neg r \\quad (\\text{即 } M_5).$$\n- **主析取范式**（其余 $7$ 个成真指派对应的极小项之析取）：\n  $$(\\neg p \\land \\neg q \\land \\neg r) \\lor (\\neg p \\land \\neg q \\land r) \\lor (\\neg p \\land q \\land \\neg r) \\lor (\\neg p \\land q \\land r) \\lor (p \\land \\neg q \\land \\neg r) \\lor (p \\land q \\land \\neg r) \\lor (p \\land q \\land r).$$",
      "note": "小技巧：若先化简成单一简单析取式 $\\neg p \\lor q \\lor \\neg r$，直接看出仅 $p=1,q=0,r=1$ 时为假，可省去画 8 行真值表。"
    },
    {
      "id": "old_2020logic_02",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2020秋数理逻辑试卷回忆版（卷面标2022春）第2题",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "完全联结词集",
        "Sheffer竖",
        "Peirce箭"
      ],
      "question": "分别用“$\\uparrow$”（与非）和“$\\downarrow$”（或非）表示公式 $(p \\lor \\neg q) \\to (q \\land r)$。（10分）",
      "answer": "【参考解答】\n先进行等值化简：\n$$(p \\lor \\neg q) \\to (q \\land r) \\Leftrightarrow \\neg(p \\lor \\neg q) \\lor (q \\land r) \\Leftrightarrow (\\neg p \\land q) \\lor (q \\land r) \\Leftrightarrow q \\land (\\neg p \\lor r).$$\n1. **用“$\\uparrow$”表示**（利用 $A \\uparrow B \\Leftrightarrow \\neg(A \\land B)$，$\\neg A \\Leftrightarrow A \\uparrow A$，$A \\land B \\Leftrightarrow (A \\uparrow B) \\uparrow (A \\uparrow B)$，$A \\lor B \\Leftrightarrow (A \\uparrow A) \\uparrow (B \\uparrow B)$）：\n   - $\\neg p \\lor r \\Leftrightarrow (\\neg p \\uparrow \\neg p) \\uparrow (r \\uparrow r) \\Leftrightarrow p \\uparrow (r \\uparrow r)$；\n   - $q \\land (\\neg p \\lor r) \\Leftrightarrow (q \\uparrow (p \\uparrow (r \\uparrow r))) \\uparrow (q \\uparrow (p \\uparrow (r \\uparrow r)))$。\n2. **用“$\\downarrow$”表示**（利用 $A \\downarrow B \\Leftrightarrow \\neg(A \\lor B)$，$\\neg A \\Leftrightarrow A \\downarrow A$，$A \\lor B \\Leftrightarrow (A \\downarrow B) \\downarrow (A \\downarrow B)$，$A \\land B \\Leftrightarrow (A \\downarrow A) \\downarrow (B \\downarrow B)$）：\n   - $\\neg p \\lor r \\Leftrightarrow ((p \\downarrow p) \\downarrow r) \\downarrow ((p \\downarrow p) \\downarrow r)$，于是 $\\neg(\\neg p \\lor r) \\Leftrightarrow (p \\downarrow p) \\downarrow r$；\n   - $q \\land (\\neg p \\lor r) \\Leftrightarrow (q \\downarrow q) \\downarrow (\\neg(\\neg p \\lor r)) \\Leftrightarrow (q \\downarrow q) \\downarrow ((p \\downarrow p) \\downarrow r)$。",
      "note": ""
    },
    {
      "id": "old_2020logic_03",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2020秋数理逻辑试卷回忆版（卷面标2022春）第3题",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "逻辑等价",
        "逻辑蕴涵",
        "反证指派法"
      ],
      "question": "判断下列逻辑等价式和逻辑蕴涵式是否成立，并给出理由，其中 $A, B, C, D$ 是命题公式。（10分）\n(a) $A \\to (A \\to B) \\Leftrightarrow A \\to B$\n(b) $A \\land B \\to \\neg C,\\ C \\lor \\neg D,\\ D \\Rightarrow A \\to \\neg B$",
      "answer": "【参考解答】\n(a) **成立**。\n理由：$A \\to (A \\to B) \\Leftrightarrow \\neg A \\lor (\\neg A \\lor B) \\Leftrightarrow (\\neg A \\lor \\neg A) \\lor B \\Leftrightarrow \\neg A \\lor B \\Leftrightarrow A \\to B$。\n\n(b) **成立**。\n理由（反证法）：假设存在一种真值指派使左侧前提全真而右侧结论 $A \\to \\neg B$ 为假。\n- 由 $A \\to \\neg B$ 为假，得 $A = T$ 且 $\\neg B = F$，即 $B = T$；\n- 由前提 $D$ 为真，得 $D = T$；\n- 由前提 $C \\lor \\neg D$ 为真及 $D = T$（即 $\\neg D = F$），得 $C = T$；\n- 将 $A = T, B = T, C = T$ 代入前提 $A \\land B \\to \\neg C$，得 $(T \\land T) \\to F = F$，与左侧全真矛盾！\n故该逻辑蕴涵式成立。",
      "note": ""
    },
    {
      "id": "old_2020logic_04",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2020秋数理逻辑试卷回忆版（卷面标2022春）第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "命题演算系统PC",
        "演绎定理",
        "形式证明"
      ],
      "question": "在命题演算系统 $PC$ 中证明：（20分）\n(a) $\\vdash_{PC} (A \\to (A \\to B)) \\to (A \\to B)$\n(b) $\\vdash_{PC} ((A \\to B) \\to C) \\to ((C \\to A) \\to A)$\n(c) $\\vdash_{PC} (A \\to \\neg(A \\to A)) \\to \\neg A$\n(d) $\\vdash_{PC} ((A \\to \\neg A) \\to B) \\to ((A \\to B) \\to B)$",
      "answer": "【参考解答】\n(a) 由演绎定理，只需证 $A \\to (A \\to B),\\ A \\vdash_{PC} B$：\n1. $A \\to (A \\to B)$　—— (前提)\n2. $A$　—— (前提)\n3. $A \\to B$　—— ($1, 2,\\ r_{mp}$)\n4. $B$　—— ($2, 3,\\ r_{mp}$)\n连续应用两次演绎定理即得 $\\vdash_{PC} (A \\to (A \\to B)) \\to (A \\to B)$。\n\n(b) 由演绎定理，只需证 $(A \\to B) \\to C,\\ C \\to A \\vdash_{PC} A$：\n1. $\\neg A \\to (A \\to B)$　—— (定理 3.1.3)\n2. $(A \\to B) \\to C$　—— (前提)\n3. $\\neg A \\to C$　—— ($1, 2$, 三段论)\n4. $C \\to A$　—— (前提)\n5. $\\neg A \\to A$　—— ($3, 4$, 三段论)\n6. $(\\neg A \\to A) \\to A$　—— (归谬律/定理 3.1.11，或由 $\\neg A \\vdash A$ 及 $\\neg A \\vdash \\neg A$ 用反证法)\n7. $A$　—— ($5, 6,\\ r_{mp}$)\n应用两次演绎定理得证。\n\n(c) 由演绎定理及反证法，只需证 $A \\to \\neg(A \\to A),\\ A \\vdash_{PC} \\bot$（同时推出 $A \\to A$ 与 $\\neg(A \\to A)$）：\n1. $A \\to \\neg(A \\to A)$　—— (前提)\n2. $A$　—— (前提)\n3. $\\neg(A \\to A)$　—— ($1, 2,\\ r_{mp}$)\n4. $A \\to A$　—— (定理 3.1.1)\n由 $3, 4$ 及反证法得 $A \\to \\neg(A \\to A) \\vdash_{PC} \\neg A$，再由演绎定理得 $\\vdash_{PC} (A \\to \\neg(A \\to A)) \\to \\neg A$。\n\n(d) 由演绎定理及反证法，记 $\\Gamma = \\{(A \\to \\neg A) \\to B,\\ A \\to B\\}$，只需证 $\\Gamma,\\ \\neg B \\vdash_{PC} (A \\to \\neg A)$ 且 $\\Gamma,\\ \\neg B \\vdash_{PC} \\neg(A \\to \\neg A)$：\n1. $\\Gamma,\\ \\neg B \\vdash (A \\to \\neg A) \\to B$　—— (前提)\n2. $\\Gamma,\\ \\neg B \\vdash \\neg B \\to \\neg(A \\to \\neg A)$　—— ($1$, 逆否)\n3. $\\Gamma,\\ \\neg B \\vdash \\neg B$　—— (前提)\n4. $\\Gamma,\\ \\neg B \\vdash \\neg(A \\to \\neg A)$　—— ($2, 3,\\ r_{mp}$)\n5. $\\Gamma,\\ \\neg B \\vdash A \\to B$　—— (前提)\n6. $\\Gamma,\\ \\neg B \\vdash \\neg B \\to \\neg A$　—— ($5$, 逆否)\n7. $\\Gamma,\\ \\neg B \\vdash \\neg A$　—— ($3, 6,\\ r_{mp}$)\n8. $\\Gamma,\\ \\neg B \\vdash \\neg A \\to (A \\to \\neg A)$　—— ($A_1$)\n9. $\\Gamma,\\ \\neg B \\vdash A \\to \\neg A$　—— ($7, 8,\\ r_{mp}$)\n由 $4, 9$ 及反证法得 $\\Gamma \\vdash_{PC} B$，再应用两次演绎定理得证。",
      "note": ""
    },
    {
      "id": "old_2020logic_05",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2020秋数理逻辑试卷回忆版（卷面标2022春）第5题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "自然演绎系统ND",
        "合取引入",
        "吸收律"
      ],
      "question": "在自然演绎系统 $ND$ 中证明：（15分）\n(a) $(A \\lor C) \\land (B \\lor C),\\ \\neg C \\vdash_{ND} A \\land B$（原卷简记为 $\\vdash_{ND} (A \\lor C) \\land (B \\lor C), \\neg C \\to A \\land B$）\n(b) $\\vdash_{ND} A \\lor (A \\land B) \\leftrightarrow A$",
      "answer": "【参考解答】\n(a) 记 $\\Gamma = \\{(A \\lor C) \\land (B \\lor C),\\ \\neg C\\}$：\n1. $\\Gamma \\vdash (A \\lor C) \\land (B \\lor C)$　—— (公理)\n2. $\\Gamma \\vdash A \\lor C$　—— ($1,\\ \\land\\text{消除}$)\n3. $\\Gamma \\vdash B \\lor C$　—— ($1,\\ \\land\\text{消除}$)\n4. $\\Gamma,\\ A \\vdash A$　—— (公理)\n5. $\\Gamma,\\ C \\vdash C$　—— (公理)\n6. $\\Gamma,\\ C \\vdash \\neg C$　—— (公理)\n7. $\\Gamma,\\ C \\vdash A$　—— ($5, 6,\\ \\neg\\text{消除}$)\n8. $\\Gamma \\vdash A$　—— ($2, 4, 7,\\ \\lor\\text{消除}$)\n9. $\\Gamma,\\ B \\vdash B$　—— (公理)\n10. $\\Gamma,\\ C \\vdash B$　—— ($5, 6,\\ \\neg\\text{消除}$)\n11. $\\Gamma \\vdash B$　—— ($3, 9, 10,\\ \\lor\\text{消除}$)\n12. $\\Gamma \\vdash A \\land B$　—— ($8, 11,\\ \\land\\text{引入}$)\n\n(b) 先证 $A \\lor (A \\land B) \\vdash_{ND} A$：\n1. $A \\lor (A \\land B) \\vdash A \\lor (A \\land B)$　—— (公理)\n2. $A \\lor (A \\land B),\\ A \\vdash A$　—— (公理)\n3. $A \\lor (A \\land B),\\ A \\land B \\vdash A \\land B$　—— (公理)\n4. $A \\lor (A \\land B),\\ A \\land B \\vdash A$　—— ($3,\\ \\land\\text{消除}$)\n5. $A \\lor (A \\land B) \\vdash A$　—— ($1, 2, 4,\\ \\lor\\text{消除}$)\n6. $\\vdash A \\lor (A \\land B) \\to A$　—— ($5,\\ \\to\\text{引入}$)\n再证 $A \\vdash_{ND} A \\lor (A \\land B)$：\n7. $A \\vdash A$　—— (公理)\n8. $A \\vdash A \\lor (A \\land B)$　—— ($7,\\ \\lor\\text{引入}$)\n9. $\\vdash A \\to A \\lor (A \\land B)$　—— ($8,\\ \\to\\text{引入}$)\n最后由等价引入：\n10. $\\vdash A \\lor (A \\land B) \\leftrightarrow A$　—— ($6, 9,\\ \\leftrightarrow\\text{引入}$)",
      "note": ""
    },
    {
      "id": "old_2020logic_06",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2020秋数理逻辑试卷回忆版（卷面标2022春）第7题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "谓词演算系统FC",
        "存在量词",
        "形式证明"
      ],
      "question": "在谓词演算系统 $FC$ 中证明：$\\vdash_{FC} (A \\to \\exists x B) \\to \\exists x(A \\to B)$。（10分）",
      "answer": "【参考解答】\n注意到 $\\exists x(A \\to B)$ 即 $\\neg \\forall x \\neg(A \\to B)$。由演绎定理与反证法，记 $\\Gamma = \\{A \\to \\exists x B,\\ \\forall x \\neg(A \\to B)\\}$，只需证明 $\\Gamma \\vdash_{FC} \\exists x B$ 且 $\\Gamma \\vdash_{FC} \\neg \\exists x B$（即 $\\forall x \\neg B$）：\n1. $\\Gamma \\vdash \\forall x \\neg(A \\to B)$　—— (前提)\n2. $\\Gamma \\vdash \\neg(A \\to B)$　—— ($1$ 与定理 5.2.1 $\\forall x X \\to X,\\ r_{mp}$)\n3. $\\neg(A \\to B) \\to A$　—— ($PC$ 定理，由 $\\neg A \\to (A \\to B)$ 逆否)\n4. $\\Gamma \\vdash A$　—— ($2, 3,\\ r_{mp}$)\n5. $\\Gamma \\vdash A \\to \\exists x B$　—— (前提)\n6. $\\Gamma \\vdash \\exists x B$（即 $\\neg \\forall x \\neg B$）　—— ($4, 5,\\ r_{mp}$)\n7. $B \\to (A \\to B)$　—— ($A_1$)\n8. $\\neg(A \\to B) \\to \\neg B$　—— ($7$, 逆否)\n9. $\\forall x(\\neg(A \\to B) \\to \\neg B)$　—— ($8$, 全称推广，因无前提依赖)\n10. $\\forall x \\neg(A \\to B) \\to \\forall x \\neg B$　—— ($9$ 与 $AX_3,\\ r_{mp}$)\n11. $\\Gamma \\vdash \\forall x \\neg B$　—— ($1, 10,\\ r_{mp}$)\n由 $6$ 与 $11$ 及反证法，得 $A \\to \\exists x B \\vdash_{FC} \\neg \\forall x \\neg(A \\to B)$，即 $A \\to \\exists x B \\vdash_{FC} \\exists x(A \\to B)$。再由演绎定理，得 $\\vdash_{FC} (A \\to \\exists x B) \\to \\exists x(A \\to B)$。",
      "note": "注意本题无需附加“$x$ 在 $A$ 中无自由出现”的条件即可恒真且可证。"
    },
    {
      "id": "old_2020logic_07",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2020秋数理逻辑试卷回忆版（卷面标2022春）第8题",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "一阶逻辑",
        "解释与指派",
        "可满足性"
      ],
      "question": "找出语义解释和指派使得谓词公式 $\\forall x\\, P(f(x), a) \\to Q(g(x), b)$ 为真。（10分）",
      "answer": "【参考解答】\n构造如下解释 $I$ 与变元指派 $\\sigma$（注意后件中的 $x$ 是自由变元）：\n- **论域**：取 $D = \\{0\\}$（单元素集）；\n- **个体常元解释**：$\\overline{a} = 0,\\ \\overline{b} = 0$；\n- **函数符号解释**：$\\overline{f}(0) = 0,\\ \\overline{g}(0) = 0$；\n- **谓词符号解释**：$\\overline{P}(0, 0) = T,\\ \\overline{Q}(0, 0) = T$；\n- **自由变元指派**：$\\sigma(x) = 0$。\n\n在此解释和指派下：\n- 前件 $\\forall x\\, P(f(x), a)$ 的真值为 $\\overline{P}(\\overline{f}(0), \\overline{a}) = \\overline{P}(0, 0) = T$；\n- 后件 $Q(g(x), b)$ 的真值为 $\\overline{Q}(\\overline{g}(\\sigma(x)), \\overline{b}) = \\overline{Q}(0, 0) = T$；\n故整个蕴涵式真值为 $T \\to T = T$。（注：也可令 $\\overline{P}(0,0) = F$，此时前件为 $F$，蕴涵式同样为 $T$。）",
      "note": ""
    },
    {
      "id": "old_2023_05",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2023秋哈工大《数理逻辑与近世代数》期末试题（回忆版）第6题",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "逻辑蕴涵",
        "反证指派法",
        "命题逻辑"
      ],
      "question": "判断下列逻辑蕴涵是否成立并给出理由：$(A \\land B) \\to C,\\ \\neg D,\\ \\neg C \\lor D \\Rightarrow \\neg A \\lor \\neg B$。（10分）",
      "answer": "【参考解答】\n该逻辑蕴涵式**成立**。\n用反证法证明：假设此逻辑蕴涵式不成立，则必存在一种真值指派使得左侧前提全真而右侧结论为假。\n1. 为使右侧 $\\neg A \\lor \\neg B$ 为假，必有 $\\neg A = F$ 且 $\\neg B = F$，从而 $A = T, B = T$；\n2. 为使左侧前提 $\\neg D$ 为真，必有 $D = F$；\n3. 为使左侧前提 $\\neg C \\lor D$ 为真且 $D = F$，必有 $\\neg C = T$，从而 $C = F$；\n4. 将 $A = T, B = T, C = F$ 代入左侧前提 $(A \\land B) \\to C$，得 $(T \\land T) \\to F = F$，与左侧前提全真矛盾！\n故不存在弄真左侧同时弄假右侧的指派，原逻辑蕴涵式成立。",
      "note": ""
    },
    {
      "id": "old_2023_06",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2023秋哈工大《数理逻辑与近世代数》期末试题（回忆版）第8(1)题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "命题演算系统PC",
        "公理系统",
        "形式证明"
      ],
      "question": "在命题演算系统 $PC$ 上证明：$\\vdash_{PC} \\neg A \\to (A \\to B)$，要求**只能用 $PC$ 上 3 个公理（$A_1, A_2, A_3$）和分离规则 $r_{mp}$**。（10分）",
      "answer": "【参考解答】\n$PC$ 的三条公理为：\n- $A_1: X \\to (Y \\to X)$\n- $A_2: (X \\to (Y \\to Z)) \\to ((X \\to Y) \\to (X \\to Z))$\n- $A_3: (\\neg X \\to \\neg Y) \\to (Y \\to X)$\n\n严格仅使用 $A_1, A_2, A_3$ 与 $r_{mp}$ 证明如下：\n1. $\\neg A \\to (\\neg B \\to \\neg A)$　—— ($A_1$)\n2. $(\\neg B \\to \\neg A) \\to (A \\to B)$　—— ($A_3$)\n3. $((\\neg B \\to \\neg A) \\to (A \\to B)) \\to (\\neg A \\to ((\\neg B \\to \\neg A) \\to (A \\to B)))$　—— ($A_1$)\n4. $\\neg A \\to ((\\neg B \\to \\neg A) \\to (A \\to B))$　—— ($2, 3,\\ r_{mp}$)\n5. $(\\neg A \\to ((\\neg B \\to \\neg A) \\to (A \\to B))) \\to ((\\neg A \\to (\\neg B \\to \\neg A)) \\to (\\neg A \\to (A \\to B)))$　—— ($A_2$)\n6. $(\\neg A \\to (\\neg B \\to \\neg A)) \\to (\\neg A \\to (A \\to B))$　—— ($4, 5,\\ r_{mp}$)\n7. $\\neg A \\to (A \\to B)$　—— ($1, 6,\\ r_{mp}$)",
      "note": "必考细节：题目明确禁止使用演绎定理、逆否定理和三段论等导出定理，必须用 $A_1, A_2$ 手动完成两步复合（先用 $A_1$ 给结论套前件，再用 $A_2$ 拆开）。"
    },
    {
      "id": "old_2023_07",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2023秋哈工大《数理逻辑与近世代数》期末试题（回忆版）第9题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "自然演绎系统ND",
        "析取消除",
        "形式证明"
      ],
      "question": "在自然演绎系统 $ND$ 上证明：$A \\lor C,\\ \\neg A \\lor D \\vdash_{ND} C \\lor D$，要求只能用 1 条公理和 14 条规则。（10分）",
      "answer": "【参考解答】\n记 $\\Gamma = \\{A \\lor C,\\ \\neg A \\lor D\\}$，证明如下：\n1. $\\Gamma \\vdash A \\lor C$　—— (公理)\n2. $\\Gamma,\\ C \\vdash C$　—— (公理)\n3. $\\Gamma,\\ C \\vdash C \\lor D$　—— ($2,\\ \\lor\\text{引入}$)\n4. $\\Gamma,\\ A \\vdash \\neg A \\lor D$　—— (公理)\n5. $\\Gamma,\\ A,\\ D \\vdash D$　—— (公理)\n6. $\\Gamma,\\ A,\\ D \\vdash C \\lor D$　—— ($5,\\ \\lor\\text{引入}$)\n7. $\\Gamma,\\ A,\\ \\neg A \\vdash A$　—— (公理)\n8. $\\Gamma,\\ A,\\ \\neg A \\vdash \\neg A$　—— (公理)\n9. $\\Gamma,\\ A,\\ \\neg A \\vdash C \\lor D$　—— ($7, 8,\\ \\neg\\text{消除}$)\n10. $\\Gamma,\\ A \\vdash C \\lor D$　—— ($4, 6, 9,\\ \\lor\\text{消除}$)\n11. $\\Gamma \\vdash C \\lor D$　—— ($1, 3, 10,\\ \\lor\\text{消除}$)",
      "note": ""
    },
    {
      "id": "old_2023_08",
      "chapter": 5,
      "chapter_name": "第5章 逻辑演算",
      "source_type": "exam_old",
      "source_detail": "2023秋哈工大《数理逻辑与近世代数》期末试题（回忆版）第10题",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "一阶逻辑FC",
        "形式化",
        "群公理"
      ],
      "question": "在谓词演算系统 $FC$ 上形式化群的公理化定义。（5分）",
      "answer": "【参考解答】\n引入二元函数符号 $*$（或 $f(x,y)$）、个体常元 $e$（单位元）以及等词谓词 $E(x,y)$（简记为 $x = y$）。由于二元函数 $*$ 在非空论域 $G$ 上本身蕴含了封闭性，群的公理化定义可在 $FC$ 上形式化为如下合取公式（若显式包含存在单位元与等词公理，则等价展开）：\n1. **结合律**：$\\forall x \\forall y \\forall z\\, ((x * y) * z = x * (y * z))$\n2. **单位元存在性**（若不用常元 $e$ 而用存在量词）：$\\exists e \\forall x\\, (e * x = x \\land x * e = x \\land \\exists y\\, (x * y = e \\land y * x = e))$\n   （或使用常元 $e$ 将单位元与逆元公理分写为：\n   - $\\forall x\\, (e * x = x \\land x * e = x)$\n   - $\\forall x \\exists y\\, (x * y = e \\land y * x = e)$）\n3. **等词公理**（若 $FC$ 不内置等词）：\n   - 自反、对称、传递性：$\\forall x\\, E(x,x)$，$\\forall x \\forall y\\, (E(x,y) \\to E(y,x))$，$\\forall x \\forall y \\forall z\\, (E(x,y) \\land E(y,z) \\to E(x,z))$；\n   - 函数替换性：$\\forall x_1 \\forall x_2 \\forall y_1 \\forall y_2\\, (E(x_1, x_2) \\land E(y_1, y_2) \\to E(x_1 * y_1, x_2 * y_2))$。",
      "note": "结合第 5 章与第 10 章的典型跨章题。若将二元运算写成三元谓词 $P(x,y,z)$（表示 $x*y=z$），还需额外补充封闭性与单值性 $\\forall x\\forall y\\exists z\\,(P(x,y,z)\\land\\forall w\\,(P(x,y,w)\\to w=z))$。"
    },
    {
      "id": "exam_2023a_c10",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》一、选择题第10题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "有向通道",
        "有向迹",
        "有向图"
      ],
      "question": "对于图 1 所示的有向图 $D$，下列四个选项中____是有向通道但不是有向迹？（注：原卷图 1 中有向图 $D$ 含 $4$ 个顶点 $v_1, v_2, v_3, v_4$，有向边集为 $\\{(v_1,v_2), (v_2,v_3), (v_3,v_4), (v_1,v_4), (v_3,v_1), (v_4,v_2)\\}$。）\nA. $v_1 v_4 v_2 v_3 v_1 v_2$\nB. $v_1 v_4 v_2$\nC. $v_1 v_4 v_2 v_3 v_1$\nD. $v_1 v_2 v_3 v_1 v_2$",
      "answer": "D。选项 D 的边序列为 $(v_1,v_2), (v_2,v_3), (v_3,v_1), (v_1,v_2)$，其中有向边 $(v_1,v_2)$ 重复出现，因此是有向通道但不是有向迹；A、B、C 中各条有向边均互不重复，均为有向迹。",
      "note": ""
    },
    {
      "id": "exam_2023a_f02",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》二、填空题第2题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "中国邮路问题",
        "欧拉开迹"
      ],
      "question": "设 $G$ 是一个恰有两个顶点的度为奇数的图，$G$ 的中国邮路问题的解是________。",
      "answer": "两个奇度顶点间的最短路径加上 $G$ 的欧拉开迹。",
      "note": ""
    },
    {
      "id": "exam_2023a_f04",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》二、填空题第4题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "图同构",
        "完全二分图"
      ],
      "question": "图 2 中的两个图同构吗？________。（注：见原卷图 2，左图为 $6$ 个顶点分成上下两排各 $3$ 点的完全二分图 $K_{3,3}$，共有 $9$ 条边且每个顶点度数均为 $3$、不含三角形；右图有 $6$ 个顶点，包含左右各 $1$ 个顶点及中间 $2\\times 2$ 网格状连接的 $4$ 个顶点，其中左端顶点与中间左侧上下两顶点构成三角形，且中间顶点度数为 $4$。）",
      "answer": "不同构。左图是完全二分图 $K_{3,3}$，所有顶点度数为 $3$ 且不含长度为 $3$ 的圈；右图含有长度为 $3$ 的圈（三角形）及度数为 $4$ 的顶点，故不同构。",
      "note": ""
    },
    {
      "id": "exam_2023a_f05",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》二、填空题第5题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "邻接矩阵",
        "可达矩阵",
        "弱连通"
      ],
      "question": "如何利用图 $G$ 的邻接矩阵 $B$ 判断图 $G$ 是弱连通的？________。",
      "answer": "$R(B \\lor B^{-1})$ 的元素全为 $1$（或“$B \\lor B^{-1}$ 的可达矩阵的元素全为 $1$”，注：此处 $B^{-1}$ 表示矩阵转置 $B^T$）。",
      "note": ""
    },
    {
      "id": "exam_2023a_f10",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》二、填空题第10题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "导出子图",
        "无向图子图"
      ],
      "question": "给定如图 3 所示的图 $G$，请画出 $G$ 的由 $\\{v_1, v_2, v_4\\}$ 导出的子图。（注：见原卷图 3，图 $G$ 有 $4$ 个顶点 $v_1, v_2, v_3, v_4$，边集为 $\\{v_1v_2, v_2v_3, v_1v_4, v_1v_3, v_2v_4\\}$，即 $K_4$ 去掉底边 $v_3v_4$。）",
      "answer": "由 $\\{v_1, v_2, v_4\\}$ 导出的子图 $G[\\{v_1, v_2, v_4\\}]$ 含顶点集 $\\{v_1, v_2, v_4\\}$，边集为 $\\{v_1v_2, v_1v_4, v_2v_4\\}$（即一个 $3$-圈 $K_3$）。",
      "note": ""
    },
    {
      "id": "exam_2023a_s03",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》三、简答题第3题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "最长路法",
        "正则图",
        "树",
        "2-可着色",
        "数学归纳法"
      ],
      "question": "(1) 用最长路法证明 $4$-正则图中有长至少为 $5$ 的圈。\n(2) 用数学归纳法证明树是 $2$-可着色的。",
      "answer": "(1) 【证明】假设 $4$-正则图中的最长路为 $v_1 v_2 \\cdots v_{k-1} v_k$，则 $\\deg(v_1) = 4$，且与 $v_1$ 邻接的顶点全部都在最长路 $v_1 v_2 \\cdots v_{k-1} v_k$ 上，按照它们在最长路上出现的顺序依次记为 $v_{i_1}, v_{i_2}, v_{i_3}, v_{i_4}$。易见 $i_1 = 2$，$i_4 \\ge 5$，则 $v_1 v_2 \\cdots v_{i_4 - 1} v_{i_4} v_1$ 就是一个长度至少为 $5$ 的圈。\n\n(2) 【证明】假设 $T = (V, E)$ 是一棵 $p$ 阶树，今用数学归纳法证明 $T$ 是 $2$-可着色的，施归纳于 $p$。\n当 $p = 1, 2$ 时显然是 $2$-可着色的。假设 $p = k$（$k \\ge 2$）的树是 $2$-可着色的，往证 $p = k + 1$ 时 $T$ 是 $2$-可着色的。从 $T$ 中任选一个叶子顶点 $v$（度为 $1$），则 $T - v$ 是 $k$ 阶树，由归纳假设 $T - v$ 是 $2$-可着色的。为 $T - v$ 用两种颜色 $c_1, c_2$ 着色完毕，设 $T$ 中与 $v$ 邻接的唯一顶点着颜色 $c_1$，则在此着色基础上将 $v$ 染成 $c_2$ 色，即可得到 $T$ 的一个正常 $2$-着色，从而 $T$ 是 $2$-可着色的。",
      "note": ""
    },
    {
      "id": "exam_2024sim_c08",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》一、选择题第8题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "欧拉图",
        "哈密顿图",
        "完全图"
      ],
      "question": "已知 $n$ 为正整数且 $n \\ge 3$，则无向完全图 $K_n$ 必然为（ ）。\nA. 欧拉图和哈密顿图\nB. 欧拉图\nC. 哈密顿图\nD. 非欧拉图和非哈密顿图",
      "answer": "C。对任意 $n \\ge 3$，$K_n$ 必含经过全部顶点的圈，故必为哈密顿图；而只有当 $n$ 为奇数时每个顶点度数 $n-1$ 为偶数才是欧拉图。",
      "note": ""
    },
    {
      "id": "exam_2024sim_f03",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》二、填空题第3题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "图同构",
        "度序列"
      ],
      "question": "图 1 中的两个图同构吗？________。（注：见原卷图 1，左图由外圈五边形及中心一点组成，共 $6$ 个顶点，中心点连接全部 $5$ 个外圈顶点，此外左上方与右上方两外圈顶点之间还连有 $1$ 条边，度序列为 $(5,4,4,3,3,3)$；右图由外圈大三角形及内嵌小三角形组成，共 $6$ 个顶点，其中内三角形上顶点连向全部其余 $5$ 个顶点，外三角形左下与右下顶点分别连向内三角形左下与右下顶点，度序列同为 $(5,4,4,3,3,3)$。）",
      "answer": "同构。两图均为 $6$ 阶 $11$ 边图，度序列均为 $(5,4,4,3,3,3)$，将左图中心（度 $5$）对应右图内三角形上顶点，左图左上与右上两点（度 $4$）对应右图外三角形左下与右下两点，其余三点依次对应，即得保邻接双射。",
      "note": ""
    },
    {
      "id": "exam_2024sim_f10",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》二、填空题第10题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "强连通分支",
        "有向图"
      ],
      "question": "给定如图 2(1) 所示的有向图 $G$，请在图 2(2) 中画出 $G$ 的强支。（注：见原卷图 2(1)，有向图 $G$ 含 $6$ 个顶点：上排 $A, B, C$，下排 $D, E, F$；有向边集为 $\\{(A,B), (B,C), (C,F), (B,E), (E,D), (D,A), (D,B), (E,C)\\}$。）",
      "answer": "非平凡强支（极大强连通子图）为由顶点 $\\{A, B, D, E\\}$ 诱导的子图，含弧 $(A,B), (B,E), (E,D), (D,A), (D,B)$；另外顶点 $C$ 和 $F$ 各自构成单点平凡强支（注：原卷图 2(2) 给出了 $\\{A, B, D, E\\}$ 的子图）。",
      "note": ""
    },
    {
      "id": "exam_2025a_06",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "exam_main",
      "source_detail": "《2025秋离散数学A卷回忆题》第6题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "图的连通性",
        "极大边数",
        "反证法"
      ],
      "question": "设简单无向图 $G$ 有 $p \\ge 2$ 个顶点和 $q$ 条边。若 $q > \\frac{(p-1)(p-2)}{2}$，证明图 $G$ 连通。",
      "answer": "【证明】采用反证法。假设图 $G$ 不连通，取其中一个连通分支，设其顶点数为 $k$（$1 \\le k \\le p - 1$）。\n该连通分支与其余 $p - k$ 个顶点之间没有任何边相连，因此这 $k(p - k)$ 对顶点之间均无边，故总边数满足\n$$q \\le \\binom{p}{2} - k(p - k).$$\n注意到\n$$k(p - k) - (p - 1) = kp - k^2 - p + 1 = (k - 1)(p - k - 1) \\ge 0$$\n（因为 $1 \\le k \\le p - 1$），从而 $k(p - k) \\ge p - 1$。因此\n$$q \\le \\binom{p}{2} - (p - 1) = \\frac{p(p-1)}{2} - (p - 1) = \\frac{(p-1)(p-2)}{2},$$\n这与题设 $q > \\frac{(p-1)(p-2)}{2}$ 矛盾。故图 $G$ 必连通。",
      "note": ""
    },
    {
      "id": "hw_ch06_01",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "hw_26fall",
      "source_detail": "26秋第6章作业第1题",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "无圈连通图",
        "树",
        "完全双图",
        "星图"
      ],
      "question": "假设 $G=(V,E)$ 是一个没有圈的连通图，则 $G$ 满足什么条件时是一个完全双图？",
      "answer": "【参考解答】设 $|V|=p$。因为 $G$ 是没有圈的连通图，所以 $G$ 是一棵树。若 $G$ 是完全双图 $K_{m,n}$（按完全双图定义一般要求两个部均非空，即 $m,n \\ge 1$ 且 $m+n=p \\ge 2$），则当 $m \\ge 2$ 且 $n \\ge 2$ 时，$K_{m,n}$ 中必含有长度为 $4$ 的圈，这与 $G$ 无圈矛盾。因此必有 $m=1$ 或 $n=1$，即 $G \\cong K_{1,p-1}$（星图）。\n\n等价地，$G$ 满足下列任一条件时为完全双图：\n1. $p \\ge 2$ 且 $G$ 同构于星图 $K_{1,p-1}$（即 $G$ 中存在一个度为 $p-1$ 的顶点，其余 $p-1$ 个顶点的度均为 $1$；当 $p=2$ 时即 $K_2$）；\n2. $p=2$ 或 $G$ 的直径等于 $2$。\n（注：当 $p=1$ 时，$G=K_1$ 无法划分为两个非空顶点子集，故不是完全双图。）",
      "note": "与《离散数学基础教程》第7章习题第8题（“什么样的树是完全双图？”）及第9题（“直径等于2的树当且仅当是星形图”）相通。"
    },
    {
      "id": "hw_ch06_02",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "hw_26fall",
      "source_detail": "26秋第6章作业第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "补图",
        "连通图",
        "连通分支"
      ],
      "question": "证明：若 $G=(V,E)$ 是不连通图，则 $G$ 的补图 $G^c$ 是连通的。",
      "answer": "【证明】因为 $G$ 不连通，所以 $G$ 至少有两个连通分支。设 $G_1=(V_1, E_1)$ 是其中之一，剩下的所有分支合并记为 $G_2=(V_2, E_2)$（显然 $V_1 \\neq \\varnothing, V_2 \\neq \\varnothing$，$V_1 \\cap V_2 = \\varnothing$ 且 $V_1 \\cup V_2 = V$）。\n\n对任意两个不同的顶点 $u, v \\in V$（$u \\neq v$），分两种情形讨论：\n(1) $u, v \\in V_1$ 或 $u, v \\in V_2$。\n若 $u, v \\in V_1$，则对任意 $w \\in V_2$，在 $G$ 中 $uw \\notin E$ 且 $vw \\notin E$，从而在补图 $G^c=(V, E^c)$ 中 $uw \\in E^c$ 且 $vw \\in E^c$，于是 $G^c$ 中 $u, v$ 之间有路 $uwv$；\n同理，若 $u, v \\in V_2$，则对任意 $w \\in V_1$，有 $uw \\in E^c$ 且 $vw \\in E^c$，从而 $G^c$ 中 $u, v$ 之间也有路 $uwv$。\n(2) $u \\in V_1, v \\in V_2$ 或者 $u \\in V_2, v \\in V_1$。\n这两种情形下在 $G$ 中均无边 $uv$，故 $uv \\in E^c$，即在 $G^c$ 中 $u, v$ 之间有长度为 $1$ 的路 $uv$。\n\n综上可知，对任意 $u, v \\in V$，在 $G^c$ 中 $u, v$ 之间均有路（且长度不超过 $2$），因此 $G^c$ 是连通的。",
      "note": "高频基础证明题，常与“若 $G$ 的直径大于 $3$ 则 $G^c$ 的直径小于 $3$”对比考查。"
    },
    {
      "id": "hw_ch06_03",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "hw_26fall",
      "source_detail": "26秋第6章作业第3题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "2-划分",
        "导出子图",
        "最大割",
        "极值原理"
      ],
      "question": "设 $G=(V,E)$ 是一个 $(p,q)$ 图，试证明：存在 $V$ 的一个 $2$-划分 $\\{V_1, V_2\\}$ 使得 $V_1$ 和 $V_2$ 的导出子图的边数均不超过 $q/3$。",
      "answer": "【参考解答】当 $p \\le 1$ 时不存在非空 $2$-划分；当 $p \\ge 2$ 且 $q=0$ 时，任取 $V$ 的一个 $2$-划分 $\\{V_1, V_2\\}$，两个导出子图的边数均为 $0 \\le 0$，结论成立。下面设 $p \\ge 2$。\n\n由于 $V$ 是有穷集合，$V$ 的所有 $2$-划分 $\\{V_1, V_2\\}$（其中 $V_1 \\neq \\varnothing, V_2 \\neq \\varnothing, V_1 \\cup V_2 = V, V_1 \\cap V_2 = \\varnothing$）仅有有限个。因此存在一个 $2$-划分 $\\{V_1, V_2\\}$，使得跨越 $V_1$ 与 $V_2$ 的边数\n$$c = |\\{uv \\in E \\mid u \\in V_1, v \\in V_2\\}|$$\n达到最大值。记 $e_1 = |E(G[V_1])|$，$e_2 = |E(G[V_2])|$，则 $q = e_1 + e_2 + c$。\n\n先证 $e_1 \\le q/3$：\n- 若 $|V_1| = 1$，则 $e_1 = 0 \\le q/3$；\n- 若 $|V_1| \\ge 2$，对任意 $v \\in V_1$，将 $v$ 从 $V_1$ 移入 $V_2$ 可得一个新的 $2$-划分 $\\{V_1 \\setminus \\{v\\}, V_2 \\cup \\{v\\}\\}$。由 $c$ 的极大性可知，移动后跨接边数不能增加，从而 $v$ 在 $V_1$ 中的邻接顶点数不超过它在 $V_2$ 中的邻接顶点数，即 $\\deg_{V_1}(v) \\le \\deg_{V_2}(v)$。对所有 $v \\in V_1$ 求和，由握手定理得\n$$2e_1 = \\sum_{v \\in V_1} \\deg_{V_1}(v) \\le \\sum_{v \\in V_1} \\deg_{V_2}(v) = c.$$\n代入 $q = e_1 + e_2 + c$，得\n$$q \\ge e_1 + e_2 + 2e_1 = 3e_1 + e_2 \\ge 3e_1,$$\n即 $e_1 \\le q/3$。\n\n同理，按 $|V_2|=1$ 与 $|V_2| \\ge 2$ 讨论，亦可证得 $2e_2 \\le c$，从而 $q \\ge e_1 + 3e_2 \\ge 3e_2$，即 $e_2 \\le q/3$。\n\n综上，存在 $V$ 的 $2$-划分 $\\{V_1, V_2\\}$ 使得 $V_1$ 和 $V_2$ 的导出子图的边数均不超过 $q/3$。",
      "note": "极值法（最大割思想），与课件习题选解第19题（黑白染色使异色邻接点数不少于同色邻接点数）思路完全一致。"
    },
    {
      "id": "hw_ch06_04",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "hw_26fall",
      "source_detail": "26秋第6章作业第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "哈密顿图",
        "必要条件",
        "非哈密顿图判定"
      ],
      "question": "请给出哈密顿图的四个必要条件并证明图 6.1 所示的图不是哈密顿图。\n（图 6.1 说明：该图共 $20$ 个顶点，按 $4$ 行 $5$ 列排布，自上而下、自左至右分别为第 $1$ 行 $v_1,v_2,v_3,v_4,v_5$，第 $2$ 行 $v_6,v_7,v_8,v_9,v_{10}$，第 $3$ 行 $v_{11},v_{12},v_{13},v_{14},v_{15}$，第 $4$ 行 $v_{16},v_{17},v_{18},v_{19},v_{20}$。其边集包含：全部 $5$ 列的竖边 $v_1v_6, v_6v_{11}, v_{11}v_{16}$、$v_2v_7, v_7v_{12}, v_{12}v_{17}$、$v_3v_8, v_8v_{13}, v_{13}v_{18}$、$v_4v_9, v_9v_{14}, v_{14}v_{19}$、$v_5v_{10}, v_{10}v_{15}, v_{15}v_{20}$；第 $1$ 行全部横边 $v_1v_2, v_2v_3, v_3v_4, v_4v_5$；第 $2$ 行横边 $v_6v_7, v_8v_9$；第 $3$ 行横边 $v_{12}v_{13}, v_{14}v_{15}$；第 $4$ 行全部横边 $v_{16}v_{17}, v_{17}v_{18}, v_{18}v_{19}, v_{19}v_{20}$。）",
      "answer": "【参考解答】\n**一、哈密顿图的四个必要条件：**\n设 $G=(V,E)$ 是哈密顿图，$C$ 为 $G$ 的一个哈密顿圈，则有：\n1. $p=|V| \\ge 3$ 且 $G$ 连通（特别地，$G$ 中无桥和割点，且对任意非空真子集 $S \\subset V$，有 $\\omega(G-S) \\le |S|$）；\n2. 若顶点 $v$ 满足 $\\deg(v)=2$，则与 $v$ 关联的 $2$ 条边必都在 $C$ 上；\n3. 若顶点 $v$ 满足 $\\deg(v)=3$，则与 $v$ 关联的 $3$ 条边中恰有 $2$ 条在 $C$ 上（一般地，$C$ 在每个顶点处恰关联 $2$ 条边）；\n4. 哈密顿圈 $C$ 的任意非空真边子集不能构成圈（即不可能形成长度小于 $p$ 的子圈）。\n\n**二、证明图 6.1 不是哈密顿图：**\n采用反证法。假设图 6.1 存在哈密顿圈 $C$。\n1. 图中度为 $2$ 的顶点有 $v_1, v_5, v_{10}, v_{11}, v_{16}, v_{20}$。由必要条件 2，它们的全部关联边均在 $C$ 上，即：\n   $v_1v_2, v_1v_6, v_4v_5, v_5v_{10}, v_{10}v_{15}, v_6v_{11}, v_{11}v_{16}, v_{16}v_{17}, v_{15}v_{20}, v_{19}v_{20} \\in E(C)$。\n2. 考察 $v_6$（邻接 $v_1, v_7, v_{11}$）：已有 $v_1v_6, v_6v_{11} \\in E(C)$，由必要条件 3 知 $v_6v_7 \\notin E(C)$。于是 $v_7$ 仅余两条关联边 $v_2v_7, v_7v_{12}$，故 $v_2v_7, v_7v_{12} \\in E(C)$。\n3. 考察 $v_2$（邻接 $v_1, v_3, v_7$）：已有 $v_1v_2, v_2v_7 \\in E(C)$，故 $v_2v_3 \\notin E(C)$。于是 $v_3$ 仅余 $v_3v_4, v_3v_8$，故 $v_3v_4, v_3v_8 \\in E(C)$。\n4. 考察 $v_4$（邻接 $v_3, v_5, v_9$）：已有 $v_3v_4, v_4v_5 \\in E(C)$，故 $v_4v_9 \\notin E(C)$。于是 $v_9$ 仅余 $v_8v_9, v_9v_{14}$，故 $v_8v_9, v_9v_{14} \\in E(C)$。\n5. 对称地，考察 $v_{15}$（邻接 $v_{10}, v_{14}, v_{20}$）：已有 $v_{10}v_{15}, v_{15}v_{20} \\in E(C)$，故 $v_{14}v_{15} \\notin E(C)$，从而 $v_{14}$ 仅余的 $v_9v_{14}, v_{14}v_{19} \\in E(C)$。\n6. 考察 $v_{19}$（邻接 $v_{14}, v_{18}, v_{20}$）：已有 $v_{14}v_{19}, v_{19}v_{20} \\in E(C)$，故 $v_{18}v_{19} \\notin E(C)$，从而 $v_{18}$ 仅余的 $v_{13}v_{18}, v_{17}v_{18} \\in E(C)$。\n7. 考察 $v_{17}$（邻接 $v_{12}, v_{16}, v_{18}$）：已有 $v_{16}v_{17}, v_{17}v_{18} \\in E(C)$，故 $v_{12}v_{17} \\notin E(C)$，从而 $v_{12}$ 仅余的 $v_7v_{12}, v_{12}v_{13} \\in E(C)$。\n\n此时，$E(C)$ 已经被迫包含两个互不相交的长度为 $10$ 的子圈：\n$$C_1 = v_1v_2v_7v_{12}v_{13}v_{18}v_{17}v_{16}v_{11}v_6v_1, \\qquad C_2 = v_3v_4v_5v_{10}v_{15}v_{20}v_{19}v_{14}v_9v_8v_3,$$\n这与必要条件 4 矛盾。因此，图 6.1 不是哈密顿图。",
      "note": "注意图 6.1 满足双图等部条件（黑白各10点）且存在2-因子 $C_1 \\cup C_2$（从而也满足 $\\omega(G-S) \\le |S|$），必须利用度为2和度为3顶点的边强迫规则导出闭子圈矛盾。"
    },
    {
      "id": "hw_ch06_05",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "hw_26fall",
      "source_detail": "26秋第6章作业第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "比赛图",
        "有向路",
        "抽屉原理",
        "破圈法"
      ],
      "question": "设 $p=mn+1$，$D=(V,A)$ 是一个具有 $p$ 个顶点的比赛图。将 $D$ 的弧任意染上红色与黄色之一，试证：$D$ 中存在一条长至少为 $m$ 的由红色弧组成的有向路，或存在一条长至少为 $n$ 的由黄色弧组成的有向路。",
      "answer": "【证明】采用反证法。设 $D_1=(V, A_1)$ 是由 $D$ 中全部红色弧构成的 $D$ 的生成子图，其中 $V=\\{u_1, u_2, \\dots, u_p\\}$。令 $D_1' = D_1 - E_1$，其中 $E_1$ 是使 $D_1$ 不含有向圈所需去掉的最少弧集，即对任意 $x \\in E_1$，$D_1' + x$ 均含有有向圈。\n\n对每个 $u_i \\in V$，记 $D_1'$ 中以 $u_i$ 为起点的最长红色有向路为 $P_{u_i}$，其长度记为 $l_{u_i}$。假设结论不成立，即 $D$ 中不存在长至少为 $m$ 的红色有向路，也不存在长至少为 $n$ 的黄色有向路。则必有 $0 \\le l_{u_i} \\le m-1$（$i=1,2,\\dots,p$）。\n\n因为 $p = mn + 1$，由抽屉原理，$l_{u_1}, l_{u_2}, \\dots, l_{u_p}$ 中必有至少 $n+1$ 个值相等，即 $P_{u_1}, P_{u_2}, \\dots, P_{u_p}$ 中必有长度相同的至少 $n+1$ 条路。设这 $n+1$ 条路的起点分别为 $u_{i_1}, u_{i_2}, \\dots, u_{i_{n+1}}$。\n\n首先，在 $D_1'$ 中，$u_{i_1}, u_{i_2}, \\dots, u_{i_{n+1}}$ 的任意两点间均不存在红色弧（若存在红色弧 $u_{i_x}u_{i_y}$，由于 $D_1'$ 无圈，$P_{u_{i_y}}$ 不经过 $u_{i_x}$，从而在 $u_{i_x}u_{i_y}$ 后接上 $P_{u_{i_y}}$ 可得长度为 $l_{u_{i_y}}+1$ 的红色路，导致 $l_{u_{i_x}} \\ge l_{u_{i_y}} + 1$，与 $l_{u_{i_x}} = l_{u_{i_y}}$ 矛盾）。\n\n其次，在 $D_1$ 中，$u_{i_1}, u_{i_2}, \\dots, u_{i_{n+1}}$ 的任意两点间也不存在红色弧。否则，假设 $u_{i_x}$ 到 $u_{i_y}$ 间有属于 $E_1$ 的红色弧 $u_{i_x}u_{i_y}$，由 $E_1$ 的极小性，$D_1' + u_{i_x}u_{i_y}$ 含有有向圈，这意味着 $D_1'$ 中存在从 $u_{i_y}$ 到 $u_{i_x}$ 的红色有向路；在该路前接上以 $u_{i_x}$ 为终点的路或直接由 $u_{i_y}$ 出发经 $u_{i_x}$ 接上 $P_{u_{i_x}}$（因 $D_1'$ 无圈，该路上顶点与 $P_{u_{i_x}}$ 仅在 $u_{i_x}$ 相交），必有 $l_{u_{i_y}} > l_{u_{i_x}}$，与 $l_{u_{i_y}} = l_{u_{i_x}}$ 矛盾。\n\n于是，$u_{i_1}, u_{i_2}, \\dots, u_{i_{n+1}}$ 在 $D$ 中导出一个具有 $n+1$ 个顶点的全由黄色弧构成的比赛图。因为任意具有 $n+1$ 个顶点的比赛图必存在经过所有顶点的哈密顿有向路（长度为 $n$），故 $D$ 中存在长为 $n$ 的黄色有向路，与假设矛盾。原命题得证。",
      "note": "同源《离散数学基础教程》第6章习题第14题与第6章PPT习题选解第20题（Gallai–Roy定理的特例）。"
    },
    {
      "id": "tbex_ch06_01",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章例6.3",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "欧拉图",
        "哥尼斯堡七桥问题",
        "图模型",
        "顶点度"
      ],
      "question": "（哥尼斯堡七桥问题）在东普鲁士的哥尼斯堡有七座桥将普林格尔河中的两个岛和两岸联结在一起（见原书图6.5），对应的图模型 $G$（见原书图6.6）有 $4$ 个顶点 $A, B, C, D$，边集为：$A$ 与 $C$ 之间有 $2$ 条平行边，$A$ 与 $B$ 之间有 $2$ 条平行边，$A$ 与 $D$、$B$ 与 $D$、$C$ 与 $D$ 之间各有 $1$ 条边。试证明：不能从四块陆地中的任何一块出发，经过每一座桥正好一次再回到起点。",
      "answer": "将每一块陆地抽象为一个顶点（$A,B,C,D$），将每一座桥抽象为联结相应两顶点的一条边，得到多重图 $G$（见原书图6.6）。问题等价于判断能否从某个顶点出发将图 $G$ 一笔画成并回到起点（即 $G$ 中是否存在欧拉闭迹）。\n\n根据欧拉判定法则（欧拉定理）：对于任意一个给定的图，可以一笔画成并回到起点的充要条件是图连通且每个顶点关联偶数条边（即每个顶点的度均为偶数）。\n\n在图 6.6 中，各顶点的度分别为：$\\deg(A)=5$，$\\deg(B)=3$，$\\deg(C)=3$，$\\deg(D)=3$，四个顶点的度均为奇数。因此不存在满足条件的闭迹，哥尼斯堡七桥问题无解。",
      "note": "图论起源的经典例题，也是欧拉定理（连通且全偶度）的原型题。"
    },
    {
      "id": "tbex_ch06_02",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章例6.6",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "图模型",
        "伪图",
        "2-正则子图",
        "四色方柱问题"
      ],
      "question": "（四色方柱问题）四个大小相同的立方体 ①、②、③、④，每个立方体的每个面涂上红（$R$）、蓝（$B$）、绿（$G$）和黄（$Y$）四色之一。已涂色的四个立方体面展开图见原书图6.8，其中每个立方体的三对相对面颜色如下：立方体 ① 为 $(R,R),(R,G),(B,Y)$；立方体 ② 为 $(R,B),(R,Y),(G,Y)$；立方体 ③ 为 $(G,G),(R,B),(B,Y)$；立方体 ④ 为 $(R,G),(G,Y),(B,Y)$。试将四个立方体堆成一个柱体，使得四种颜色在柱体的每个侧面上同时出现，并说明基于图论的构造解法。",
      "answer": "（1）建立单立方体图模型：以四种颜色 $R,B,G,Y$ 为四个顶点，将立方体的一对相对面所对应的颜色间连一条边（若相对面同色则构成环），得到四个带有标号的图（见原书图6.9）。\n（2）重叠为伪图 $H$（见原书图6.10）：将四个立方体对应的边重叠在顶点集 $\\{R,B,G,Y\\}$ 上，每条边标上所属立方体编号（$1,2,3,4$），则 $H$ 中包含：顶点 $R$ 处的环（标号 $1$），顶点 $G$ 处的环（标号 $3$），$R$ 与 $B$ 间的 $2$ 条平行边（标号 $2,3$），$R$ 与 $G$ 间的 $2$ 条平行边（标号 $1,4$），$R$ 与 $Y$ 间的 $1$ 条边（标号 $2$），$G$ 与 $Y$ 间的 $2$ 条平行边（标号 $2,4$），$B$ 与 $Y$ 间的 $3$ 条平行边（标号 $1,3,4$）。\n（3）在 $H$ 中寻找两个子图 $H_1$ 和 $H_2$，使其满足：(a) $H_1$ 和 $H_2$ 没有公共边且每个顶点均关联两条边（即均为 2-正则生成子图）；(b) $H_1$ 和 $H_2$ 的边标号中 $1,2,3,4$ 均恰出现一次。\n在本例中，$H_1$ 与 $H_2$ 存在（见原书图6.11）：\n- $H_1$ 为 4-圈 $R - B - Y - G - R$，各边标号依次为 $RB(3), BY(1), YG(2), GR(4)$；\n- $H_2$ 为 4-圈 $R - B - Y - G - R$，各边标号依次为 $RB(2), BY(3), YG(4), GR(1)$。\n（4）由 $H_1$ 确定堆成柱体的前后面对应颜色，由 $H_2$ 确定左右面对应颜色（定向使每个 4-圈中各顶点入度与出度均为 $1$），即可按序摆出四个立方体，使四个侧面上均同时出现 $R,B,G,Y$ 四种颜色。",
      "note": "注：原书图6.9②中将立方体②的一条边绘作 $BG$，而展开图6.8②与重叠伪图6.10均给出该边为 $RY$（标号2），题解以图6.8②与图6.10为准。"
    },
    {
      "id": "tbex_ch06_03",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章例6.20（及定理6.3）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "顶点度",
        "图模型",
        "反证法"
      ],
      "question": "$n$（$n \\ge 2$）个人组成的团体中必有两个人，这两个人在此团体中的朋友数相同。试用图论方法证明。",
      "answer": "【证明】首先建立图模型：每个人作为顶点，顶点集记为 $V$（$|V|=p=n$）。如果两个人是朋友关系（相互的），则在这两个人对应的顶点间连一条边，边集记为 $E$，于是得到无向简单图 $G=(V,E)$，各人的朋友数即对应顶点的度。问题转化为证明定理 6.3：设 $G=(V,E)$，$|V|=p \\ge 2$，则 $\\exists u,v \\in V, u \\neq v$，使得 $\\deg u = \\deg v$。\n\n采用反证法。假设结论不成立，即 $G$ 中任意两个顶点的度都不相同。由于简单图中每个顶点的度只能取 $0,1,2,\\dots,p-1$ 中的整数，共 $p$ 种可能取值，因此 $p$ 个顶点的度必恰好分别为 $0,1,2,\\dots,p-1$。然而，这意味着 $G$ 中既有度为 $0$ 的孤立顶点（不与任何顶点邻接），又有度为 $p-1$ 的顶点（与其余所有 $p-1$ 个顶点均邻接），二者矛盾。因此必存在 $u,v \\in V, u \\neq v$，使得 $\\deg u = \\deg v$，即必有两个人在团体中的朋友数相同。",
      "note": "注意：这里“不用抽屉原理的直接证明”利用了 $0$ 度顶点与 $(p-1)$ 度顶点不可能同时存在于同一个简单图中。"
    },
    {
      "id": "tbex_ch06_04",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章例6.23",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "最长路法",
        "圈",
        "最小度",
        "图模型"
      ],
      "question": "$n$ 个人的宴会上，每个人至少有 $m$（$m \\ge 2$）个朋友，试证明：存在不少于 $m+1$ 个人坐在一个圆桌上，使得每个人的左右两边均为自己的朋友。",
      "answer": "【证明】建立图模型：以每人作为一个顶点，两人为朋友则在其对应顶点间连一条边，得到 $(n,q)$ 简单图 $G=(V,E)$，由题意知图 $G$ 的最小度 $\\delta(G) \\ge m \\ge 2$。问题等价于证明：$G$ 中存在一个长度至少为 $m+1$ 的圈（因为圈上相邻顶点对应圆桌上相邻的人）。\n\n采用最长路法。考察 $G$ 中的一条最长路 $P = v_1 v_2 \\cdots v_k$。因为 $\\deg v_1 \\ge \\delta(G) \\ge m \\ge 2$ 且 $P$ 是最长路，所以 $G$ 中所有与 $v_1$ 邻接的顶点必都在路 $P$ 上（否则若存在路外顶点 $w$ 与 $v_1$ 邻接，则 $w v_1 v_2 \\cdots v_k$ 是比 $P$ 更长的路，矛盾）。\n\n不妨设与 $v_1$ 邻接的顶点在路 $P$ 上依次为 $v_{i_1}, v_{i_2}, \\dots, v_{i_d}$，其中 $d = \\deg v_1 \\ge m$ 且 $2 = i_1 < i_2 < \\dots < i_d \\le k$。由于 $i_1=2$，必有最大下标 $i_d \\ge d+1 \\ge m+1$。于是 $v_1 v_2 \\cdots v_{i_d} v_1$ 构成 $G$ 中一个长度为 $i_d \\ge m+1$ 的圈。将该圈上的 $i_d$ 个人按圈的顺序围坐圆桌，即满足要求。",
      "note": "最长路法是图论证明存在长圈或哈密顿性的核心技巧，该结论亦是定理 6.9 的推广。"
    },
    {
      "id": "tbex_ch06_05",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章例6.24（及定理6.15）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "补图",
        "Ramsey数",
        "抽屉原理",
        "三角形"
      ],
      "question": "证明：任何六个个人的团体中，或有三个人互相认识，或有三个人互相不认识（并说明为何人数为 $5$ 时结论不成立）。",
      "answer": "【证明】建立图论模型（定理 6.15）：以顶点代表人，边代表两人互相认识，则得到一个具有 $6$ 个顶点的图 $G=(V,E)$。问题等价于证明：$G$ 中有一个三角形（$K_3$），或者其补图 $G^c$ 中有一个三角形。\n\n任取 $u \\in V$，则在其余 $5$ 个顶点中，每个顶点在 $G$ 中要么与 $u$ 邻接，要么与 $u$ 不邻接（即在 $G^c$ 中与 $u$ 邻接）。由抽屉原理，必有至少 $3$ 个顶点同时在 $G$ 中与 $u$ 邻接，或同时在 $G^c$ 中与 $u$ 邻接。由 $G$ 与 $G^c$ 的对称性，不妨设在 $G$ 中有 $3$ 个顶点 $v_1, v_2, v_3$ 与 $u$ 邻接，下面分两种情况讨论（见原书图6.29）：\n（1）若 $v_1, v_2, v_3$ 中有某 $2$ 个顶点邻接（譬如 $v_2 v_3 \\in E$），则 $u v_2 v_3 u$ 在 $G$ 中构成一个三角形；\n（2）若 $v_1, v_2, v_3$ 中任意两个顶点都不邻接，则 $v_1 v_2, v_2 v_3, v_1 v_3 \\in E^c$，此时 $v_1, v_2, v_3$ 在补图 $G^c$ 中构成一个三角形。\n\n综上，$G$ 或 $G^c$ 中必有三角形，即至少有三个人互相认识或互相不认识（即 Ramsey 数 $R(3,3)=6$）。\n\n反例说明 $5$ 个顶点的图不成立：取 $G$ 为 $5$ 阶圈 $C_5$（见原书图6.30），则 $G$ 及其补图 $G^c$（五角星形，仍同构于 $C_5$）均不含三角形子图。",
      "note": "高频考点：$R(3,3)=6$ 的经典证明，常见于补图与鸽巢原理结合的证明题。"
    },
    {
      "id": "tbex_ch06_06",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章例6.25",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "偶图",
        "极值图论",
        "无三角形图"
      ],
      "question": "已知完全偶图 $K_{m,n}$ 中不含三角形且有 $mn$ 条边。设 $G=(V,E)$ 是一个 $(p,q)$ 偶图，分别在 $p$ 为偶数和 $p$ 为奇数时，确定 $p$ 阶完全偶图最多能有多少条边。",
      "answer": "完全偶图 $K_{m,n}$ 满足 $m+n=p$（$m,n$ 为正整数，当 $p=1$ 时退化为平凡图 $0$ 条边），其边数为 $mn$。\n由均值不等式，$mn \\le \\left(\\frac{m+n}{2}\\right)^2 = \\frac{p^2}{4}$，当且仅当 $|m-n|$ 尽可能小时 $mn$ 取到最大值：\n（1）当 $p$ 为偶数时，取 $m=n=p/2$，完全偶图 $K_{p/2, p/2}$ 的边数最多，共有 $p^2/4$ 条边；\n（2）当 $p$ 为奇数时，取 $m=(p-1)/2, n=(p+1)/2$，完全偶图 $K_{(p-1)/2, (p+1)/2}$ 的边数最多，共有 $\\frac{p^2-1}{4} = \\lfloor p^2/4 \\rfloor$ 条边。",
      "note": "该例题是导出 Mantel 定理（定理6.17）与 Turán 定理（定理6.18）的极值图构型。"
    },
    {
      "id": "tbex_ch06_07",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章例6.26",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "极值图论",
        "Mantel定理",
        "握手定理"
      ],
      "question": "在九个人的群中，有一个人认识（这里认识即互相认识）另外两个人，有两个人认识另外四个人，有四个人认识另外五个人，余下的两个每人认识另外六个人。证明：有三个人互相认识。",
      "answer": "【证明】将问题建模为一个 $(p,q)$ 无向简单图 $G=(V,E)$，其中 $p=9$，每个人对应一个顶点，互相认识则在对应顶点间连一条边，每人认识的人数即对应顶点的度。\n由题意知，图 $G$ 中度为 $2$ 的顶点有 $1$ 个，度为 $4$ 的顶点有 $2$ 个，度为 $5$ 的顶点有 $4$ 个，度为 $6$ 的顶点有 $2$ 个。\n由握手定理，总度数为：\n$$1 \\times 2 + 2 \\times 4 + 4 \\times 5 + 2 \\times 6 = 42,$$\n因此边数 $q = 42 / 2 = 21$。\n由于 $\\lfloor p^2/4 \\rfloor = \\lfloor 9^2/4 \\rfloor = 20$，从而 $q = 21 > p^2/4$。由 Mantel 定理（定理 6.17）可知，$G$ 中必有一个三角形，因此有三个人互相认识。",
      "note": "勘误提示：原书解答第一句误印为“其中度为2的顶点有2个”，但紧接着的总度数算式仍按“1×2”计算，此处已按题意修正为1个。"
    },
    {
      "id": "tbex_ch06_08",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章例6.27",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "极值图论",
        "Turán定理",
        "完全偶图",
        "数学归纳法"
      ],
      "question": "证明：唯一没有三角形的 $(p, \\lfloor p^2/4 \\rfloor)$ 图是完全偶图 $K_{\\lceil p/2 \\rceil, \\lfloor p/2 \\rfloor}$。",
      "answer": "【证明】已知 $K_{\\lceil p/2 \\rceil, \\lfloor p/2 \\rfloor}$ 是无三角形的 $(p, \\lfloor p^2/4 \\rfloor)$ 图。下面证明其唯一性，设 $G=(V,E)$ 是一个无三角形的 $(p, \\lfloor p^2/4 \\rfloor)$ 图。\n\n因为 $G$ 中没有三角形，所以对 $G$ 的任意一条边 $uv \\in E$，不存在公共邻点 $w$ 同时与 $u,v$ 邻接，故 $\\deg u + \\deg v \\le p$。\n若存在一条边 $uv \\in E$ 使得 $\\deg u + \\deg v < p$，则从 $G$ 中去掉顶点 $u$ 和 $v$（从而去掉了与 $u$ 或 $v$ 关联的共 $(\\deg u + \\deg v - 1)$ 条边），所得子图 $G - \\{u,v\\}$ 的边数为：\n$$\\lfloor p^2/4 \\rfloor - (\\deg u + \\deg v - 1) > \\lfloor p^2/4 \\rfloor - p + 1 = \\lfloor (p-2)^2/4 \\rfloor.$$\n由 Turán 定理（定理 6.18），$G - \\{u,v\\}$ 中必含三角形，这与 $G$ 无三角形矛盾。因此，对 $G$ 的每一条边 $uv \\in E$ 均有 $\\deg u + \\deg v = p$，从而 $G - \\{u,v\\}$ 恰有 $\\lfloor (p-2)^2/4 \\rfloor$ 条边。\n\n对 $p$ 的奇偶性分别使用数学归纳法（当 $p=1,2,3$ 时结论显然成立）：由归纳假设，$G - \\{u,v\\}$ 是完全偶图 $K_{\\lceil (p-2)/2 \\rceil, \\lfloor (p-2)/2 \\rfloor}$。设其二划分为 $(A,B)$。又因为 $G$ 无三角形，所以 $u$ 与 $v$ 在 $A$ 与 $B$ 中的邻点各自不能同时既有 $A$ 又有 $B$ 中的点（且 $u$ 与 $v$ 不能同连向同一个部），再由 $\\deg u + \\deg v = p$（其中 $u$ 除 $v$ 外有 $\\deg u - 1$ 个邻点在 $G-\\{u,v\\}$ 中，$v$ 除 $u$ 外有 $\\deg v - 1$ 个邻点在 $G-\\{u,v\\}$ 中，二者之和恰好为 $p-2$），推得 $u$ 必与其中一部的所有顶点邻接、$v$ 必与另一部的所有顶点邻接，从而 $G$ 必为偶图 $K_{\\lceil p/2 \\rceil, \\lfloor p/2 \\rfloor}$。",
      "note": "原书解答末尾简写“对p的奇偶性分别使用归纳法，即知G是偶图”，解答中已补全由 $G-\\{u,v\\}$ 到 $G$ 的衔接步骤。"
    },
    {
      "id": "tbex_ch06_09",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章问题6.1",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "极值图论",
        "Turán定理",
        "图模型",
        "平面点集"
      ],
      "question": "（工兵排雷问题）一个 $n$ 个人组成的小组在一个平原地区执行一项排雷任务，任意两个人的距离如果不超过 $g$ 米，则可用无线电保持联系；如果发生触雷意外，地雷的杀伤半径为 $h$ 米。问：在任意两人均能保持联系的条件下，平均伤亡人数最低的可能值是多少？试以 $g=1, h=1/\\sqrt{2}$ 为例建立图论模型求解：求任意两点距离不超过 $1$ 时，距离大于 $1/\\sqrt{2}$ 的点对最多有多少对。",
      "answer": "【分析与建模】\n（1）为保持通信，所有排雷工兵相互之间距离不能超过 $g$ 米，即任意两人间距离 $\\le g$；\n（2）若某人 $x$ 触雷，与 $x$ 距离大于 $h$ 米的人安全，故平均伤亡人数最低等价于使“任意两人距离不超过 $g$ 米时，距离大于 $h$ 米的点对”尽可能多。\n设 $n$ 个工兵的集合为 $A=\\{x_1, x_2, \\dots, x_n\\}$，以每个工兵为顶点，两顶点间连边当且仅当对应工兵间的直线距离大于 $h$ 米。下面以 $g=1, h=1/\\sqrt{2}$ 求解最大边数。\n\n【求解】可以证明该图族中的任何图 $G$ 均不包含完全图 $K_4$。若 $G$ 中包含 $K_4$，则对应平面上 $4$ 个点 $1,2,3,4$ 只可能出现如下两种凸包构型（见原书图6.34）：\n- 构型（a）：一点在其余三点构成的三角形内部（如点 $2$ 在 $\\triangle 134$ 内部），此时 $\\angle 123 + \\angle 124 + \\angle 324 = 360^\\circ$，故 $\\angle 123, \\angle 124, \\angle 324$ 中至少有一个角大于 $90^\\circ$；\n- 构型（b）：四点构成凸四边形 $1234$，内角和为 $360^\\circ$，故 $\\angle 143, \\angle 432, \\angle 321, \\angle 214$ 中至少有一个角大于或等于 $90^\\circ$。\n在任一构型中，因为 $K_4$ 中任意两顶点间距离均大于 $1/\\sqrt{2}$，由余弦定理，大于或等于 $90^\\circ$ 的角所对的边长度满足：\n$$d > \\sqrt{\\left(\\frac{1}{\\sqrt{2}}\\right)^2 + \\left(\\frac{1}{\\sqrt{2}}\\right)^2} = 1,$$\n这与任意两点距离不超过 $g=1$ 的要求相矛盾，因此 $G$ 中不含 $K_4$。\n\n根据 Turán 定理（对不含 $K_4$ 的 $(p,q)$ 图，有 $q \\le \\lfloor p^2/3 \\rfloor$），可得距离大于 $1/\\sqrt{2}$ 的点对最大数目为 $\\lfloor n^2/3 \\rfloor$。对应地，若每人触雷概率相等，每次触雷的最小可能平均伤亡人数为 $n - \\frac{2\\lfloor n^2/3 \\rfloor}{n}$。",
      "note": "极值图论中 Turán 定理应用于几何图论的经典案例。"
    },
    {
      "id": "tbex_ch06_10",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章例6.28",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "哈密顿图",
        "二部图染色法",
        "非哈密顿图判定"
      ],
      "question": "原书图 6.36 所示的 $16$ 顶点无向图 $G$ 是哈密顿图吗？试用染色法判定。该图 $G$ 的结构如下：外圈为 $6$-圈 $u_1 u_2 u_3 u_4 u_5 u_6 u_1$（$u_1$ 在顶、$u_4$ 在底），内圈顶点 $v_1,v_2,v_3,v_4,v_5,v_6$ 与中心子结构顶点 $w_1,w_2,w_3,w_4$ 满足：$v_1$ 连向 $u_1, v_2, v_6, w_1, w_2$；$v_2$ 连向 $u_2, v_1, v_3$；$v_3$ 连向 $u_3, v_2, v_4, w_2, w_4$；$v_4$ 连向 $v_3, v_5, w_3$；$v_5$ 连向 $u_5, v_4, v_6, w_1, w_4$；$v_6$ 连向 $u_6, v_5, v_1$；$w_3$ 连向 $w_1, w_2, v_4$；$w_4$ 连向 $u_4, v_3, v_5$。",
      "answer": "【解】不是哈密顿图。用黑、白两种颜色对图 6.36 的顶点进行 2-染色，使得每条边的两个端点染不同颜色（即验证该图为偶图）：\n- 染黑色的顶点（共 $9$ 个）：$u_1, u_3, u_5, v_2, v_4, v_6, w_1, w_2, w_4$；\n- 染白色的顶点（共 $7$ 个）：$u_2, u_4, u_6, v_1, v_3, v_5, w_3$。\n经检验，图 6.36 中的每一条边都连接一个黑点和一个白点。如果一个图存在哈密顿圈，那么沿着该圈黑白顶点必然交替出现，因此染黑色与染白色的顶点个数必须相等。而该图中黑点有 $9$ 个、白点有 $7$ 个，$9 \\neq 7$，故该图不是哈密顿图。",
      "note": "注：染色法（利用偶图两部顶点数不等）仅能用于证明非哈密顿图；当两色顶点数相等时不能得出结论。"
    },
    {
      "id": "tbex_ch06_11",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章例6.32",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "最短路",
        "Dijkstra算法",
        "带权图"
      ],
      "question": "对原书图 6.48 所示的带权无向图 $G$，采用 Dijkstra 算法找出从 $v_1$ 到其他各顶点的最短路径。图 $G$ 的顶点集为 $V=\\{v_1, v_2, v_3, v_4, v_5, v_6\\}$，边及权值为：$w(v_1 v_2)=4$，$w(v_1 v_3)=8$，$w(v_2 v_3)=3$，$w(v_2 v_4)=4$，$w(v_2 v_5)=6$，$w(v_3 v_4)=2$，$w(v_3 v_5)=2$，$w(v_4 v_5)=4$，$w(v_5 v_6)=4$，$w(v_4 v_6)=9$。",
      "answer": "【解】设 $\\mathrm{dist}[i]$ 记录 $v_1$ 到 $v_i$ 的当前最短距离上界，$\\mathrm{path}[i]$ 记录对应路径，$S$ 为已确定最短路的顶点集合。初始化：$S=\\{v_1\\}$，$\\mathrm{dist}=[0, 4, 8, \\infty, \\infty, \\infty]$，$\\mathrm{path}(v_1\\text{出发})=[v_1, v_1 v_2, v_1 v_3, -, -, -]$。\n\n- 第 1 轮：在未选顶点中 $\\mathrm{dist}[2]=4$ 最小，选中 $v_m=v_2$ 加入 $S$。利用 $v_2$ 松弛邻接点：$v_3$ 更新为 $4+3=7$（路 $v_1 v_2 v_3$），$v_4$ 更新为 $4+4=8$（路 $v_1 v_2 v_4$），$v_5$ 更新为 $4+6=10$（路 $v_1 v_2 v_5$）。此时 $\\mathrm{dist}=[0, 4, 7, 8, 10, \\infty]$。\n- 第 2 轮：在未选顶点中 $\\mathrm{dist}[3]=7$ 最小，选中 $v_m=v_3$ 加入 $S$。松弛邻接点：$v_4$ 为 $7+2=9 > 8$（不更新），$v_5$ 更新为 $7+2=9$（路 $v_1 v_2 v_3 v_5$）。此时 $\\mathrm{dist}=[0, 4, 7, 8, 9, \\infty]$。\n- 第 3 轮：在未选顶点中 $\\mathrm{dist}[4]=8$ 最小，选中 $v_m=v_4$ 加入 $S$。松弛邻接点：$v_5$ 为 $8+4=12 > 9$（不更新），$v_6$ 更新为 $8+9=17$（路 $v_1 v_2 v_4 v_6$）。此时 $\\mathrm{dist}=[0, 4, 7, 8, 9, 17]$。\n- 第 4 轮：在未选顶点中 $\\mathrm{dist}[5]=9$ 最小，选中 $v_m=v_5$ 加入 $S$。松弛邻接点：$v_6$ 更新为 $9+4=13$（路 $v_1 v_2 v_3 v_5 v_6$）。此时 $\\mathrm{dist}=[0, 4, 7, 8, 9, 13]$。\n\n共 $p-2=4$ 轮后结束，最终得到 $v_1$ 到各顶点的最短路径及长度为：\n- $v_1 \\to v_2$：$v_1 - v_2$，长度 $4$；\n- $v_1 \\to v_3$：$v_1 - v_2 - v_3$，长度 $7$；\n- $v_1 \\to v_4$：$v_1 - v_2 - v_4$，长度 $8$；\n- $v_1 \\to v_5$：$v_1 - v_2 - v_3 - v_5$，长度 $9$；\n- $v_1 \\to v_6$：$v_1 - v_2 - v_3 - v_5 - v_6$，长度 $13$。",
      "note": "勘误提示：原书图6.48中边 $v_4 v_6$ 漏印了权值，由书中第3轮迭代结果 $\\mathrm{dist}[6]=17=8+9$ 可知该边权值为 $9$，题干已补全。"
    },
    {
      "id": "tbex_ch06_12",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章6.9习题选解 例6.33",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "连通图",
        "补图",
        "距离"
      ],
      "question": "证明：若 $G=(V,E)$ 是不连通的，则 $G$ 的补图 $G^c$ 是连通的。（并证明附加结论：若 $G$ 不连通，则 $G^c$ 中任意两点间的距离均小于或等于 $2$。）",
      "answer": "【证明】因为 $G$ 不连通，所以 $G$ 至少有两个连通分支。设 $G_1=(V_1,E_1)$ 是其中一个分支，其余分支记为 $G_2=(V_2,E_2)$（显然 $V_1 \\cup V_2 = V, V_1 \\cap V_2 = \\varnothing$，且 $V_1$ 与 $V_2$ 间无边）。对 $\\forall u,v \\in V, u \\neq v$，分两种情况讨论：\n（1）$u,v \\in V_1$ 或 $u,v \\in V_2$：如果 $u,v \\in V_1$，则对于 $\\forall w \\in V_2$，有 $uw \\notin E$ 且 $vw \\notin E$，即 $uw \\in E^c$ 且 $vw \\in E^c$，此时在 $G^c$ 中 $u,v$ 间有长为 $2$ 的路 $uwv$；如果 $u,v \\in V_2$，则对于 $\\forall w \\in V_1$，同理有 $uw \\in E^c$ 且 $vw \\in E^c$，此时在 $G^c$ 中 $u,v$ 间也有长为 $2$ 的路 $uwv$。\n（2）$u \\in V_1, v \\in V_2$ 或 $u \\in V_2, v \\in V_1$：这两种情况下均有 $uv \\notin E$，即 $uv \\in E^c$，亦即在 $G^c$ 中 $u$ 与 $v$ 间有长为 $1$ 的路 $uv$。\n\n综上可知，$\\forall u,v \\in V$，在 $G^c$ 中 $u$ 与 $v$ 间均有路（且路长不超过 $2$），因此 $G^c$ 是连通的，且 $G^c$ 中任意两点间的距离均小于或等于 $2$。",
      "note": "勘误提示：原书第197页“附加结论”末尾误印为“则 $G$ 中任意两点间的距离均小于或等于2”，实为补图 $G^c$ 中任意两点距离 $\\le 2$（即 $\\mathrm{diam}(G^c) \\le 2$）。"
    },
    {
      "id": "tbex_ch06_13",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章6.9习题选解 例6.34",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "连通图",
        "边数下界",
        "数学归纳法",
        "生成树"
      ],
      "question": "证明：连通的 $(p,q)$ 图中，$q \\ge p-1$。",
      "answer": "【证明方法一】证明其逆否命题：如果 $q < p-1$，则 $G$ 不连通。采用数学归纳法，施归纳于 $p$。\n- 当 $p=2$ 时，$q < 1$ 即 $q=0$，结论显然成立（$p=1$ 时 $q \\ge 0$ 亦显然）。\n- 假设对 $p$（$p \\ge 2$）阶图结论成立，考虑 $p+1$ 阶图 $G$ 且 $q < p$。由握手定理 $\\sum_{v \\in V} \\deg v = 2q \\le 2p-2 < 2(p+1)$，若 $G$ 中有孤立顶点则 $G$ 已不连通；否则每点度至少为 $1$，且因平均度小于 $2$，必存在一个顶点 $u$ 使得 $\\deg u = 1$（原书取 $\\deg u = 1$）。此时 $G-u$ 有 $p$ 个顶点和 $q-1 < p-1$ 条边，由归纳假设知 $G-u$ 不连通，而去掉一个 $1$ 度顶点不改变连通分支数，故 $G$ 也不连通。\n\n【证明方法二】采用反证法。假设 $q < p-1$。由于具有 $p$ 个顶点的零图具有 $p$ 个连通分支，向图中每加一条边最多减少一个分支，因此加入 $q$ 条边后，图 $G$ 至多减少 $q$ 个分支，至少还剩下 $p - q > p - (p-1) = 1$ 个分支，即至少两个分支，因此 $G$ 不连通，矛盾。故 $q \\ge p-1$。\n\n【证明方法三】利用树的性质（第7章）：因为 $G$ 连通，所以 $G$ 有生成树 $T$，而 $p$ 阶树 $T$ 恰有 $p-1$ 条边，因此 $q \\ge q(T) = p-1$。",
      "note": "一题多解经典题，三种证法分别对应归纳法、分支计数与生成树。"
    },
    {
      "id": "tbex_ch06_14",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章6.9习题选解 例6.35",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "连通图",
        "边数充分条件",
        "补图",
        "数学归纳法"
      ],
      "question": "设 $G=(V,E)$ 是一个 $(p,q)$ 图且 $q > \\frac{(p-1)(p-2)}{2}$，证明：$G$ 是连通的。",
      "answer": "【证明方法一】利用补图：图 $G$ 的补图 $G^c$ 的边数为\n$$q(G^c) = \\frac{p(p-1)}{2} - q < \\frac{p(p-1)}{2} - \\frac{(p-1)(p-2)}{2} = p - 1.$$\n由例 6.34 可知，$G^c$ 必不连通；再由例 6.33（不连通图的补图必连通），可知 $(G^c)^c = G$ 是连通的。\n\n【证明方法二】采用数学归纳法，施归纳于 $p$。\n- 当 $p=3$ 时，$q > 1$ 即 $q \\ge 2$，易见 $3$ 阶图有至少 $2$ 条边必连通（$p=1,2$ 亦显然成立）。\n- 假设 $p=k$（$k \\ge 3$）时结论成立，考虑 $p=k+1$ 且 $q > \\frac{k(k-1)}{2}$ 的图 $G$。任取一个顶点 $v$ 去掉，对 $\\deg v$ 分 $3$ 种情况讨论：\n  （1）$\\deg v = 0$：此时 $q > \\frac{k(k-1)}{2}$，但 $k$ 个顶点的图至多有 $\\frac{k(k-1)}{2}$ 条边，这不可能；\n  （2）$\\deg v = k$：则 $v$ 与其余所有 $k$ 个顶点均邻接，因此 $G$ 显然是连通的；\n  （3）$0 < \\deg v \\le k-1$：设 $G-v$ 是 $(k, q')$ 图，则\n$$q' = q - \\deg v > \\frac{k(k-1)}{2} - (k-1) = \\frac{(k-1)(k-2)}{2}.$$\n由归纳假设，$G-v$ 是连通的；又因为 $\\deg v > 0$，即 $v$ 至少与 $G-v$ 中一个顶点邻接，从而 $G$ 也是连通的。",
      "note": "高频必考定理：利用补图结合例6.33与例6.34的证法极为巧妙。"
    },
    {
      "id": "tbex_ch06_15",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章6.9习题选解 例6.36",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "圈",
        "边不相交圈",
        "数学归纳法",
        "围长"
      ],
      "question": "设 $G=(V,E)$ 是一个 $(p,q)$ 图，试证明：\n（1）如果 $q \\ge p$，则 $G$ 中有圈；\n（2）如果 $q \\ge p+4$，则 $G$ 包含两个边不相交的圈。",
      "answer": "【证明】\n（1）因为 $q \\ge p$，所以 $G$ 不是平凡图也不是零图，且 $p \\ge 3$。采用数学归纳法证明其逆否命题：如果 $G$ 中没有圈，则 $q \\le p-1$。\n施归纳于 $p$：显然，当 $p=3$ 且 $G$ 中没有圈时，$q \\le 2 = p-1$，结论成立。假设 $p=k$ 时结论成立，往证 $p=k+1$ 时结论也成立。此时 $G$ 是一个 $(k+1, q)$ 无圈图，由无圈图必有度至多为 $1$ 的顶点（原书取 $\\deg v = 1$，若为 $0$ 度孤立点去掉后边数不变同样成立），去掉该顶点 $v$ 后，$G-v$ 是一个无圈的 $(k, q')$ 图（其中 $q' \\ge q-1$）。根据归纳假设 $q-1 \\le q' \\le k-1$，即 $q \\le (k+1)-1 = p-1$，证毕。\n\n（2）只需证 $q = p+4$ 时结论成立即可（边数更多时可删边化归），施归纳于 $p$。当 $p=5$ 时，$q=9$（由 $K_5$ 删去 $1$ 条边得到），易验证必存在两个边不相交的三角形，结论成立。\n若 $G$ 中有三角形或四边形（记这样的圈为 $C_1$），则从 $G$ 中去掉圈 $C_1$ 上的所有边得图 $G_1$。此时 $G_1$ 的边数至少为 $(p+4)-4 = p$，由（1）知 $G_1$ 中必有圈 $C_2$，于是 $G$ 中存在边不相交的圈 $C_1$ 和 $C_2$。因此，不妨设 $G$ 中最小圈长（围长）至少为 $5$。\n假设 $p \\le k$ 时结论成立，往证 $p=k+1$ 时结论也成立，设 $G=(V,E)$ 是 $(k+1, k+5)$ 图且围长 $\\ge 5$：\n① 如果 $\\exists v \\in V$ 使得：(a) $\\deg v = 0$，则令 $G_1 = G - v - x$（任取 $x \\in E$）；(b) $\\deg v = 1$，则令 $G_1 = G - v$；(c) $\\deg v = 2$（不妨设 $v_1 v, v v_2 \\in E$），则令 $G_1 = G - v + v_1 v_2$（因围长 $\\ge 5$，故 $v_1 v_2 \\notin E$）。不难看出，这三种情况下 $G_1$ 均为 $(k, q_1)$ 图且 $q_1 \\ge k+4$，满足归纳假设，于是 $G_1$ 中有两个边不相交的圈，还原顶点 $v$ 后易见 $G$ 中也有两个边不相交的圈。\n② 若 $\\forall v \\in V$ 均有 $\\deg v \\ge 3$ 且最小圈长 $\\ge 5$：一方面，$p+4 = q \\ge \\frac{3p}{2}$，即 $p \\le 8$；另一方面，设最小圈长为 $g \\ge 5$，取长为 $g$ 的圈 $C_g$，令 $S_0$ 为 $C_g$ 上的顶点集（$|S_0|=g$）。由于 $\\deg v \\ge 3$ 且无长度 $< g$ 的圈（注：若 $S_0$ 中某两点共有一个 $C_g$ 外的邻点，因该两点沿 $C_g$ 距离 $\\le \\lfloor g/2 \\rfloor$，必形成长度 $\\le \\lfloor g/2 \\rfloor + 2 < g$ 的圈，矛盾），所以 $S_0$ 中每个顶点至少有一条伸向 $C_g$ 外的边，且它们的圈外邻点互不相同。记 $C_g$ 外与 $S_0$ 距离为 $1$ 的顶点集为 $S_1$，则 $|S_1| \\ge |S_0| = g \\ge 5$，于是 $p \\ge |S_1| + |S_0| \\ge 2g \\ge 10$，这与 $p \\le 8$ 相矛盾。故情况 ② 不可能发生，结论成立。",
      "note": "注意 $q=p+3$ 时不一定存在两个边不相交的圈（例如彼得森图缩去两个相邻边或 $K_{3,3}$ 的特殊构型：$p=6, q=9=p+3$ 的 $K_{3,3}$ 仅含偶数圈且任意两圈必交于至少一条边）。"
    },
    {
      "id": "tbex_ch06_16",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章6.9习题选解 例6.37",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "图的同构",
        "4阶图枚举"
      ],
      "question": "画出具有 $4$ 个顶点的所有无向图，同构的只画一个。",
      "answer": "【解】设 $G=(V,E)$ 是一个 $(4,q)$ 无向简单图，边数 $q \\in \\{0,1,2,3,4,5,6\\}$。按边数 $q$ 分类，共有 $11$ 个互不同构的图（见原书图6.49）：\n- $q=0$（$1$ 个）：$4$ 个孤立顶点（$4K_1$）。\n- $q=1$（$1$ 个）：$1$ 条边和 $2$ 个孤立顶点（$K_2 \\cup 2K_1$）。\n- $q=2$（$2$ 个）：（1）两条相邻的边加 $1$ 个孤立顶点（$P_3 \\cup K_1$）；（2）两条不相交的边（$2K_2$）。\n- $q=3$（$3$ 个）：（1）$1$ 个三角形加 $1$ 个孤立顶点（$K_3 \\cup K_1$）；（2）长为 $3$ 的路（$P_4$）；（3）星图（$K_{1,3}$，即一个中心顶点连向其余 $3$ 个顶点）。\n- $q=4$（$2$ 个）：（1）$4$-圈（$C_4$）；（2）三角形加一条悬挂边（即 $K_3$ 的一个顶点接出一条边到第 $4$ 个顶点）。\n- $q=5$（$1$ 个）：$K_4$ 去掉任意一条边（$K_4 - e$）。\n- $q=6$（$1$ 个）：$4$ 阶完全图（$K_4$）。",
      "note": "同构枚举题需注意按边数 $q$（及度序列、连通性）分类不重不漏，且 $q$ 与 $6-q$ 互为补图呈现对称计数（$1,1,2,3,2,1,1$）。"
    },
    {
      "id": "tbex_ch06_17",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章6.9习题选解 例6.38",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "图的同构",
        "三次图",
        "3-正则图"
      ],
      "question": "分别画出具有 $6, 8, 10$ 个顶点的两个同构的三次图（即对 $p=6,8,10$ 分别给出同一种 $3$-正则图的两种不同同构画法）。",
      "answer": "【解】设 $G=(V,E)$ 是一个 $(p,q)$ 三次图（每个顶点的度均为 $3$），对于 $p=6,8,10$ 分别可构造如下两个同构图（见原书图6.50）：\n（1）$p=6$（$q=9$，均为 $K_{3,3}$）：\n- 画法一（偶图画法）：上排 $3$ 个顶点 $u_1,u_2,u_3$，下排 $3$ 个顶点 $v_1,v_2,v_3$，上排每点均与下排 $3$ 点连边；\n- 画法二（正六边形画法）：外圈为 $6$-圈 $a_1 a_2 a_3 a_4 a_5 a_6 a_1$，再连接 $3$ 条主对角线 $a_1 a_4, a_2 a_5, a_3 a_6$。\n（2）$p=8$（$q=12$，均为 $3$ 维超立方体 $Q_3$）：\n- 画法一（偶图画法，$K_{4,4}$ 去掉一个完美匹配）：上排 $4$ 个顶点 $u_1,u_2,u_3,u_4$，下排 $4$ 个顶点 $v_1,v_2,v_3,v_4$，每个 $u_i$ 与所有 $v_j$（$j \\neq i$）相连；\n- 画法二（嵌套方形画法）：外 $4$-圈 $a_1 a_2 a_3 a_4 a_1$ 与内 $4$-圈 $b_1 b_2 b_3 b_4 b_1$，并连接对应边 $a_i b_i$（$i=1,2,3,4$）。\n（3）$p=10$（$q=15$，均为 Petersen 图）：\n- 画法一（标准五边形-五角星画法）：外圈 $5$-圈 $v_1 v_2 v_3 v_4 v_5 v_1$，内五角星 $u_1 u_3 u_5 u_2 u_4 u_1$，以及辐射边 $v_i u_i$（$i=1,\\dots,5$）；\n- 画法二（2-交叉三角形布局）：以中心点 $o$ 连向 $3$ 个内部辐点 $s_1,s_2,s_3$，外围为 $3$ 个角点 $a,b,c$ 及 $3$ 条边上的中点 $m_1$（在 $ab$ 上）、$m_2$（在 $ac$ 上）、$m_3$（在 $bc$ 上），$a$ 连 $s_1$、$b$ 连 $s_2$、$c$ 连 $s_3$，再连 $3$ 条弧线 $s_1 m_3$、$s_2 m_2$、$s_3 m_1$。",
      "note": "本题展示同一经典三次图（$K_{3,3}$、$Q_3$、Petersen 图）的两种同构表示；注意同构图虽然图解外观不同，但度序列、围长等结构不变量完全一致。"
    },
    {
      "id": "tbex_ch06_18",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章6.9习题选解 例6.39",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "哈密顿图",
        "闭包定理",
        "度之和条件"
      ],
      "question": "设 $G=(V,E)$ 是一个 $(p,q)$ 图，$p \\ge 3$。$u$ 和 $v$ 是 $G$ 的两个不邻接的顶点，并且 $\\deg u + \\deg v \\ge p$，证明：$G$ 是哈密顿图当且仅当 $G+uv$ 是哈密顿图。",
      "answer": "【证明】\n必要性（$\\Rightarrow$）：设 $G$ 是哈密顿图，则 $G$ 中的哈密顿圈也是 $G+uv$ 的哈密顿圈，故显然 $G+uv$ 也是哈密顿图。\n\n充分性（$\\Leftarrow$）：采用反证法。已知 $G+uv$ 是哈密顿图，假设 $G$ 不是哈密顿图。那么 $G+uv$ 的任意哈密顿圈必包含边 $uv$，从该圈中去掉边 $uv$ 即得 $G$ 中一条从 $u$ 到 $v$ 的哈密顿路，记为 $u v_2 v_3 \\cdots v_{p-1} v$（即 $v_1 v_2 \\cdots v_p$，其中 $v_1=u, v_p=v$）。\n令 $\\deg u = k$。因为在 $G$ 中没有哈密顿圈，所以在该哈密顿路上，$v$ 不能与“任何和 $u$ 邻接的顶点的前一个顶点”邻接（否则若存在 $i \\in \\{2,\\dots,p\\}$ 使得 $u v_i \\in E$ 且 $v v_{i-1} \\in E$，则 $u v_i v_{i+1} \\cdots v v_{i-1} v_{i-2} \\cdots u$ 构成 $G$ 的一个哈密顿圈，矛盾）。\n在路 $v_1 v_2 \\cdots v_{p-1}$ 中共有 $p-1$ 个顶点，上述不能与 $v$ 邻接的顶点恰好有 $k$ 个（且不包括 $v$ 自身），因此 $\\deg v \\le p - 1 - k$。从而 $\\deg u + \\deg v \\le k + (p - 1 - k) = p - 1$，这与已知条件 $\\deg u + \\deg v \\ge p$ 相矛盾。因此 $G$ 是哈密顿图。",
      "note": "该引理是 Bondy-Chvátal 闭包定理（定理 6.29）的核心证明步骤，也是 Ore 定理的直接推论。"
    },
    {
      "id": "tbex_ch06_19",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章6.9习题选解 例6.40",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "哈密顿图",
        "Ore定理",
        "边数充分条件"
      ],
      "question": "设 $G=(V,E)$ 是一个 $(p,q)$ 图，证明：若 $q \\ge \\frac{(p-1)(p-2)}{2} + 2$，则 $G$ 是哈密顿图。",
      "answer": "【证明】由条件知 $p \\ge 3$（若 $p \\le 2$ 则不等式右端 $\\ge 2 > \\binom{p}{2}$，无此图）。完全图 $K_p$ 有 $\\frac{p(p-1)}{2}$ 条边，故 $G^c$ 的边数为\n$$q(G^c) = \\frac{p(p-1)}{2} - q \\le \\frac{p(p-1)}{2} - \\frac{(p-1)(p-2)}{2} - 2 = p - 3.$$\n亦即 $G$ 是从 $K_p$ 中去掉至多 $p-3$ 条边得到的。\n不管怎样从 $K_p$ 中去掉至多 $p-3$ 条边，$G$ 的任意两个不邻接顶点 $u$ 与 $v$ 仍然满足 $\\deg u + \\deg v \\ge p$：实际上，在完全图 $K_p$ 中 $u$ 与 $v$ 的度数和为 $2(p-1)$，现在至多去掉了 $p-3$ 条边，最极端情况下这 $p-3$ 条边均与 $u$ 或 $v$ 相关联，而且其中必有一条是 $uv$（因为 $u$ 与 $v$ 在 $G$ 中不邻接），边 $uv$ 的删除同时使 $u$ 和 $v$ 的度各减 $1$，其余至多 $p-4$ 条边每条至多使度数和减 $1$，亦即 $\\deg u + \\deg v$ 最多减少 $(p-3) + 1 = p - 2$。于是\n$$\\deg u + \\deg v \\ge 2(p-1) - (p-2) = p.$$\n由 Ore 定理（定理 6.25）可知，$G$ 是哈密顿图。",
      "note": "注：对比例 6.35，连通的边数充分条件为 $q > (p-1)(p-2)/2$，而哈密顿图的边数充分条件只需在此基础上再多 $1$ 条边（即 $\\ge (p-1)(p-2)/2 + 2$）。"
    },
    {
      "id": "tbex_ch06_20",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第6章6.9习题选解 例6.41",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "哈密顿图",
        "Petersen图",
        "反证法",
        "分支讨论"
      ],
      "question": "证明原书图 6.51（a）所示的 Petersen 图（外五边形 $v_1 v_2 v_3 v_4 v_5 v_1$，内五角星 $u_1 u_3 u_5 u_2 u_4 u_1$，以及连接内外对应顶点的 $5$ 条边 $v_1 u_1, v_2 u_2, v_3 u_3, v_4 u_4, v_5 u_5$）不是哈密顿图。",
      "answer": "【证明】假设 Petersen 图 $G$ 是哈密顿图，设 $C$ 是 $G$ 的一个哈密顿圈。首先，外五边形 $v_1 v_2 v_3 v_4 v_5 v_1$ 上的 $5$ 条边不能全在 $C$ 上（否则直接形成长为 $5$ 的圈，矛盾）。其次，外五边形上不可能只有 $1$ 条或 $2$ 条边在 $C$ 上（因为每个 $v_i$ 的度为 $3$，在 $C$ 中必须关联 $2$ 条边，故至少要关联 $1$ 条外五边形的边；而 $1$ 条或 $2$ 条外五边形的边至多只能覆盖 $4$ 个 $v_i$，必有一个 $v_i$ 没有外边在 $C$ 上，导致其在 $C$ 中度数 $\\le 1$，矛盾）。因此外五边形在 $C$ 中只能有 $3$ 条或 $4$ 条边，下面分情况讨论：\n\n（1）若外五边形有 $3$ 条边在 $C$ 上，则有两条外边不在 $C$ 上，分两种情况：\n- 第一种情况（两条缺失外边相邻，见原书图6.51(b)）：不妨设边 $v_1 v_2$ 和边 $v_5 v_1$ 不在 $C$ 上，于是与 $v_1$ 关联的边在 $C$ 上至多只有 $v_1 u_1$ 一条，这与 $C$ 为哈密顿圈矛盾；\n- 第二种情况（两条缺失外边不相邻，见原书图6.51(c)）：不妨设边 $v_1 v_5$ 和边 $v_2 v_3$ 不在 $C$ 上，于是外边 $v_1 v_2, v_3 v_4, v_4 v_5$ 在 $C$ 上，同时辐射边 $u_1 v_1, u_2 v_2, u_3 v_3, u_5 v_5$ 必须在 $C$ 上，而 $u_4 v_4$ 不在 $C$ 上（因 $v_4$ 已有两条外边在 $C$ 上）。由于 $\\deg(u_4)=3$ 且 $u_4 v_4 \\notin C$，与 $u_4$ 关联的另两条边 $u_4 u_1, u_4 u_2$ 必须在 $C$ 上，此时 $u_4 u_2 v_2 v_1 u_1 u_4$ 在 $C$ 上形成了长为 $5$ 的圈，矛盾。\n\n（2）若外五边形有 $4$ 条边在 $C$ 上（见原书图6.51(d)）：不妨设 $v_5 v_1$ 不在 $C$ 上，则其余 $4$ 条外边 $v_1 v_2, v_2 v_3, v_3 v_4, v_4 v_5$ 均在 $C$ 上。于是 $u_1 v_1, u_5 v_5$ 必须在 $C$ 上，而 $u_2 v_2, u_3 v_3, u_4 v_4$ 均不在 $C$ 上。又因 $u_3 v_3 \\notin C$，与 $u_3$ 关联的另两条边 $u_3 u_1, u_3 u_5$ 必须在 $C$ 上，此时 $v_1 v_2 v_3 v_4 v_5 u_5 u_3 u_1 v_1$ 在 $C$ 上形成了长为 $8$ 的圈，矛盾。\n\n综上所述，假设不成立，Petersen 图不是哈密顿图。",
      "note": "注：原书印作“Peterson 图”，标准译名为“Petersen 图”（彼得森图）。"
    },
    {
      "id": "tb_ch06_01",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第6章习题第1题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "连通图",
        "边数下界",
        "简单图"
      ],
      "question": "证明连通 $(p, q)$ 图满足 $q \\ge p - 1$。",
      "answer": "从一个顶点开始，每次用一条新边把一个未到达的顶点接进来。只要还有顶点未到达，连通性就保证有边可选。接入其余 $p - 1$ 个顶点，至少用 $p - 1$ 条边。",
      "note": "注：全章中 $(p, q)$ 图指有 $p$ 个顶点、$q$ 条边的图，无向图按简单图理解。"
    },
    {
      "id": "tb_ch06_02",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第6章习题第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "补图",
        "连通性",
        "简单图"
      ],
      "question": "证明若 $G$ 不连通，则其补图 $G^c$ 连通。",
      "answer": "不同分支的两点在补图中直接相邻。同一分支的两点可借助另一分支的任意点，在补图中用两条边连起来。",
      "note": "高频结论：图 $G$ 与其补图 $G^c$ 至少有一个连通。"
    },
    {
      "id": "tb_ch06_03",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第6章习题第3题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "连通性",
        "边数充分条件",
        "简单图"
      ],
      "question": "证明 $q > (p - 1)(p - 2)/2$ 的 $(p, q)$ 图连通。",
      "answer": "若图不连通，把一个分支与其余顶点分成两组，大小为 $a, p - a$。两组间至少缺 $a(p - a) \\ge p - 1$ 条边，所以 $q \\le \\binom{p}{2} - (p - 1) = (p - 1)(p - 2)/2$，矛盾。",
      "note": "极值情况为一个 $K_{p-1}$ 加一个孤立点。"
    },
    {
      "id": "tb_ch06_04",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第6章习题第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "最长路",
        "圈长下界",
        "最小度"
      ],
      "question": "宴会中有 $n$ 人，每人至少有 $m$ 个朋友（$2 \\le m \\le n$）。证明可选至少 $m + 1$ 人围坐，使每人左右都是自己的朋友。",
      "answer": "以人为顶点、友谊为边，取一条最长简单路 $v_0, v_1, \\dots, v_k$。$v_0$ 的邻点都在路上，否则还能延长。它至少有 $m$ 个邻点，最远的一个 $v_j$ 必有 $j \\ge m$。沿路到 $v_j$，再沿边回到 $v_0$，得到至少 $m + 1$ 人的围坐顺序。题面允许写 $m = n$，但每人最多有 $n - 1$ 个朋友，这时前提无法满足。",
      "note": "经典结论：若 $\\delta(G) \\ge m \\ge 2$，则 $G$ 含长度至少为 $m + 1$ 的圈。"
    },
    {
      "id": "tb_ch06_05",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第6章习题第5题",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "圈",
        "边不相交圈",
        "连通三次图"
      ],
      "question": "证明：（1）若 $q \\ge p$，则 $G$ 有圈；（2）若 $q \\ge p + 4$，则 $G$ 有两个边不相交的圈。",
      "answer": "（1）无圈图是森林，每个有 $r$ 个顶点的树分支仅有 $r - 1$ 条边，全图至多有 $p - 1$ 条边。\n（2）反设没有两个边不相交的圈。删去所有桥后，只有一个含边的连通分支 $H$，否则两个分支各可取一圈。$H$ 没有割点。若 $H - v$ 分成多个分支，每个分支至少用两条边连到 $v$（只用一条就有桥），不同分支便各能和 $v$ 组成一圈。$H$ 中也没有度数至少为 $4$ 的点。否则在连通的 $H - v$ 内，两两连接四个不同的邻点，分别与 $v$ 组成两个圈，把它们的边取对称差，得到一个各顶点度数均为偶数、且 $v$ 度数为 $4$ 的子图。偶度子图可分解成边不相交的圈，度数为 $4$ 说明至少有两个，矛盾。\n因此 $H$ 各点度数为 $2$ 或 $3$。删桥后确实仍有圈，因为原图已有圈，且任何圈都不含桥。设原图有 $c$ 个分支，删桥时“边数减顶点数加分支数”保持不变，故 $|E(H)| - |V(H)| + 1 = q - p + c \\ge 5$。此式排除了 $H$ 是单个圈的情形。把 $H$ 的每段内部为 $2$ 度点的路径缩为一条边，得到连通三次图，可能有平行边或自环。缩短一段路径会减去同样多的边和顶点，故所得图有 $h$ 个顶点和 $3h/2$ 条边，且 $h/2 + 1 \\ge 5$，即 $h \\ge 8$。缩短后的边不相交圈可以展开回去。\n在缩短后的图取最短圈，设长度 $l$。若 $l \\ge 5$，图无自环或平行边。该圈无弦，且圈外点至多与圈相连一次。否则该点和圈上两邻点间的较短弧会给出更短的圈。圈上各点还有一条边通向外部，故圈外非空，其中每点至少有两条边留在圈外，圈外必另有圈。若 $l \\le 4$，删去圈的 $l$ 个顶点至多删 $2l$ 条边（每点度为 $3$，圈的 $l$ 条边各被数两次）。余图至少有 $3h/2 - 2l \\ge h - l$ 条边，余图非空（$h \\ge 8, l \\le 4$），其边数至少等于顶点数，故有圈。两种情况都矛盾。",
      "note": "第（2）问证明较长且极富技巧性（Pósa 定理）。"
    },
    {
      "id": "tb_ch06_06",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第6章习题第6题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "Petersen图",
        "哈密顿圈",
        "模5表示"
      ],
      "question": "证明图 6.52 的 Petersen 图没有哈密顿圈。用下标模 $5$ 表示该图：外圈边 $v_i v_{i+1}$，内圈边 $u_i u_{i+2}$，辐条边 $v_i u_i$。",
      "answer": "一个哈密顿圈穿过内外两组的次数必须是正偶数，只能用 $2$ 或 $4$ 根辐条。若用 $2$ 根，外圈与内圈各须留下一条覆盖本组的路，两根辐条的下标必须在外圈相差 $\\pm 1$、在内圈相差 $\\pm 2$，不可能。若用 $4$ 根，令没用的是下标 $0$ 的辐条。外圈必须取 $v_4 v_0, v_0 v_1, v_2 v_3$，内圈必须取 $u_2 u_0, u_0 u_3, u_1 u_4$，与四根辐条合起来得到两个分开的 $5$ 圈。",
      "note": "Petersen 图（见原书图 6.52）是非哈密顿图的经典反例。"
    },
    {
      "id": "tb_ch06_07",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第6章习题第7题",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "图同构",
        "无向简单图",
        "同构类枚举"
      ],
      "question": "画出 $4$ 个顶点上的所有无向简单图，每个同构类只画一个。",
      "answer": "固定顶点 $1, 2, 3, 4$（按正方形四角布局：左上为 $1$、右上为 $2$、左下为 $3$、右下为 $4$，图中斜线交叉处无顶点）。下列每组边都定义一幅图，未出现的顶点画成孤立点，按边数 $0 \\sim 6$ 共有 $11$ 个同构类（其中 $ij$ 表示边 $i-j$）：\n- 边数 $0$：$\\varnothing$（0，4 个孤立点）；\n- 边数 $1$：$\\{12\\}$（1，1 条边 $1-2$）；\n- 边数 $2$：$\\{12, 13\\}$（2a，相邻两边），$\\{12, 34\\}$（2b，两条独立边）；\n- 边数 $3$：$\\{12, 23, 13\\}$（3a，三角形加孤立点 $4$），$\\{12, 13, 14\\}$（3b，星图 $K_{1,3}$），$\\{12, 23, 34\\}$（3c，长 $3$ 的路 $P_4$）；\n- 边数 $4$：$\\{14, 23, 24, 34\\}$（4a，三角形加一条悬挂边），$\\{13, 14, 23, 24\\}$（4b，4 圈 $C_4$）；\n- 边数 $5$：$\\{13, 14, 23, 24, 34\\}$（5，$K_4$ 缺一条边 $12$）；\n- 边数 $6$：$\\{12, 13, 14, 23, 24, 34\\}$（6，完全图 $K_4$）。\n两条边可相邻或分离。三条边若有圈则是三角形，否则必是四点树，只可能是星或路。边数 $4, 5, 6$ 的类数由取补得到。",
      "note": "利用补图对偶性可以迅速验证同构类个数并防漏。"
    },
    {
      "id": "tb_ch06_08",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第6章习题第8题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "哈密顿圈",
        "Ore定理",
        "边数充分条件"
      ],
      "question": "证明若简单 $(p, q)$ 图满足 $q = (p - 1)(p - 2)/2 + 2$，则有哈密顿圈。",
      "answer": "图共缺 $p - 3$ 条边。对任意不相邻的 $u, v$，两点合计少了至多 $p - 2$ 个邻点名额，因为缺边 $uv$ 在两端各算一次，其他缺边至多算一次。因此 $\\deg u + \\deg v \\ge 2(p - 1) - (p - 2) = p$。\n这就满足 Ore 定理。其证明可简述如下：若原图无哈密顿圈，逐条加边至刚要变成哈密顿图。最后一条新边 $uv$ 必在新圈上，去掉它就得到此前图的一条全顶点路 $u = v_1, \\dots, v_p = v$。由于两端度数和至少为 $p$，在 $1, \\dots, p - 1$ 中必有同一个 $i$ 同时满足 $uv_{i+1}, vv_i$ 是边。沿路从 $u$ 到 $v_i$，再跳到 $v$，逆行至 $v_{i+1}$ 后回 $u$，得到此前图已有的哈密顿圈，矛盾。",
      "note": "直接证明了哈密顿图的经典边数充分条件。"
    },
    {
      "id": "tb_ch06_09",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第6章习题第9题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "中国邮路问题",
        "欧拉图",
        "最短路"
      ],
      "question": "邮递员从邮局出发并返回，每条街至少走一次。（1）用图论表述最短投递路线问题。（2）说明中国邮路问题与欧拉图、最短路的联系。",
      "answer": "（1）用连通带权无向图表示双向街道，路口为顶点、街道为边、长度为权。求从邮局顶点出发、覆盖所有边的最短闭合游走。\n（2）若各点度数为偶数，欧拉回路每边恰走一次，已最短。否则对所有奇度点两两配对，以每对间的最短路长度为代价，选总代价最小的配对并重复这些路径。重复边使所有度数变偶，再走欧拉回路。任何可行路线多走的那些边都须以原图的奇度点为奇度顶点，可拆成配对路径及若干圈，因此额外代价至少为最便宜的配对代价。",
      "note": "注意当奇度点个数为 2 或 4 时考试常出具体求解题。"
    },
    {
      "id": "tb_ch06_10",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第6章习题第10题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "图同构",
        "Petersen图",
        "顶点映射"
      ],
      "question": "判断图 6.53 的两个图是否同构。左图是第 6 题所定义的 Petersen 图。右图把外三角形的顶、左下角、右下角分别记为 $a, f, g$，左、右、底边上各一个中间点记为 $d, e, h$。竖直线上的两个内点从上到下记为 $b, c$，左下和右下斜线上的内点记为 $i, j$。右图边为外圈 $a - d - f - h - g - e - a$、$ab, bc, ci, cj, fi, gj, dj, ei, hb$。",
      "answer": "同构。取右图的外圈对应序列 $(a, d, f, i, e)$，从这五点接到其余五点的辐条依次到 $(b, j, h, c, g)$。后五点之间恰好连接下标相差 $2$ 的点，正是左图内圈的连接方式。因而可将 $v_0, \\dots, v_4$ 和 $u_0, \\dots, u_4$ 分别按这两个序列一一对应。",
      "note": "原书图 6.53 展示了 Petersen 图的另一种对称画法（三角形框架画法）。"
    },
    {
      "id": "tb_ch06_11",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第6章习题第11题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "正则图",
        "途径计数",
        "度数列"
      ],
      "question": "会议中任意两位相识者无共同熟人，任意两位不相识者恰有两位共同熟人。证明每人熟人数相同。",
      "answer": "记每人熟人数为 $d(u)$。数从 $u$ 到 $v$ 的三步走法，允许回走。若 $u, v$ 不相识，按第一步到达的人计数。$u$ 的 $d(u)$ 位熟人中有 $2$ 位与 $v$ 相识，贡献 $0$，其余各贡献 $2$ 种两步走法，共 $2(d(u) - 2)$。若 $u, v$ 相识，第一步到 $v$ 贡献 $d(v)$，其余 $d(u) - 1$ 位都不认识 $v$，各贡献 $2$，共 $d(v) + 2(d(u) - 1)$。无论哪种情况，反向数得到交换 $u, v$ 后的同一个总数，均推出 $d(u) = d(v)$。",
      "note": "双计数法（数三步游走）的典型应用；本题描述的是强正则图 $srg(n, k, 0, 2)$。"
    },
    {
      "id": "tb_ch06_12",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第6章习题第12题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "无圈图",
        "森林边数",
        "图论建模"
      ],
      "question": "10 个学生做 10 道题，每人的答对题目集合各异。证明可删去一道题，使答对题目集合仍两两不同。",
      "answer": "把每位学生的结果当作一个 $10$ 位二进制串。若每道题都不能删，那么每题各有一对学生只在该题不同，把那一对连成边并标该题题号。$10$ 条边的标号互异。沿任意圈回到原串，每一位必须翻转偶数次，所以不能有圈。可 $10$ 个顶点的森林至多 $9$ 条边，矛盾。",
      "note": "经典组合图论构造（Bondy 定理的简化特例）。"
    },
    {
      "id": "tb_ch06_13",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第6章习题第13题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "极值原理",
        "顶点二染色",
        "局部优化"
      ],
      "question": "证明任意图都能把顶点染成黑白两色，使每个顶点的异色邻点至少和同色邻点一样多。",
      "answer": "在所有染法中挑异色边最多的一种。若某顶点有更多同色邻点，单独翻转它的颜色便会增加异色边，矛盾。也可用第 1 章第 9 题逐点翻色的算法。",
      "note": "等价于证明每个图都存在二分生成子图，使各点在子图中的度至少为原图度数的一半。"
    },
    {
      "id": "tb_ch06_14",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第6章习题第14题",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "竞赛图",
        "有向路",
        "二染色"
      ],
      "question": "有 $mn + 1$ 个顶点的竞赛图，每条弧染红或黄。证明存在长至少 $m$ 的全红有向路，或长至少 $n$ 的全黄有向路。",
      "answer": "假设没有长 $m$ 的红路。从红弧中选一个极大的无有向圈子图，保留全部顶点。给每个顶点标上在此子图中以它结尾的最长路长度，只能取 $0, \\dots, m - 1$。保留的红弧两端标号严格递增。未保留的红弧 $x \\to y$ 加入会形成有向圈，所以已有从 $y$ 到 $x$ 的路，标号也不同。因此同标号顶点之间全是黄弧。某一类至少 $n + 1$ 个顶点，得到全黄竞赛图。竞赛图必有经过所有顶点的有向路：逐个插入新顶点 $w$，在现有路上找第一个被 $w$ 指向的点，将 $w$ 插在它前面。若找不到就放在最后。于是黄路至少长 $n$。",
      "note": "Gallai-Roy 定理与竞赛图存在哈密顿有向路定理的结合。"
    },
    {
      "id": "tb_ch06_15",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第6章习题第15题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "最长路",
        "连通图",
        "公共顶点"
      ],
      "question": "证明连通图中任意两条最长路都有公共顶点。",
      "answer": "若两条长度均为 $L$ 的最长路不交，由连通性可取一条连接它们、内部与两路都不交的最短连接路。从两个连接端点分别沿原来的路选较长的一段，各自至少长 $L/2$。把这两段和至少一条边的连接路拼起来，得到长于 $L$ 的简单路，矛盾。",
      "note": "最长路常见反证技巧；注意与任意三条最长路未必有公共顶点区分。"
    },
    {
      "id": "tb_ch06_16",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第6章习题第16题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "非哈密顿图",
        "必要条件",
        "连通分支数"
      ],
      "question": "用书中定理 6.23 判定图 6.54 非哈密顿。按从上到下把中央三点记为 $a, b, c$，两侧从内侧高处到外侧低处分别记为 $d, e, f$ 与 $g, h, i$。图的边为 $ab, bc, ae, ah, bf, bi, cd, cg, dg, de, ef, gh, hi, ei, hf$。",
      "answer": "删除 $\\{b, e, h\\}$，留下孤点 $a, f, i$ 和三角形 $c, d, g$，一共 $4$ 个分支。若有哈密顿圈，删除 $3$ 个顶点后，该圈留下的路段至多有 $3$ 条，且覆盖其余所有顶点。原图删除同样的顶点后只可能把这些路段进一步连在一起。因此分支至多 $3$ 个，与 $4$ 个矛盾。",
      "note": "原书定理 6.23 即哈密顿图必要条件：对任意非空真子集 $S \\subset V(G)$，必有 $\\omega(G - S) \\le |S|$（见原书图 6.54）。"
    },
    {
      "id": "ppt_ch06_01",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第20页例6.17、例6.18",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "正则图",
        "完全图",
        "3次图",
        "握手定理"
      ],
      "question": "(1) 分别构造（画出）$0$-正则图、$1$-正则图、$2$-正则图和 $3$-正则图；具有 $p$ 个顶点的 $(p-1)$-正则图是什么图？\n(2) 画出完全图 $K_1, K_2, K_3, K_4, K_5$。\n(3) 分别构造具有 $4$、$6$、$8$ 个顶点的 $3$ 次图（$3$-正则图）。",
      "answer": "【参考解答】\n(1) 正则图构造（以简单无向图为例）：\n- $0$-正则图：所有顶点度均为 $0$ 的零图（孤立点集），例如 $p=1$ 时的 $K_1$ 或 $p$ 个孤立顶点 $N_p$。\n- $1$-正则图：若干条互不相交的孤立边，例如 $K_2$（$2$ 个顶点 $1$ 条边）或 $2K_2$（$4$ 个顶点 $2$ 条不相邻边）。\n- $2$-正则图：圈图 $C_n$（$n \\ge 3$）或其不交并，例如三角形 $C_3$、正方形 $C_4$。\n- $3$-正则图：每个顶点度为 $3$，如 $K_4$。\n- 具有 $p$ 个顶点的 $(p-1)$-正则简单图是 $p$ 阶完全图 $K_p$，其边数为 $\\frac{p(p-1)}{2}$。\n\n(2) 完全图 $K_1, K_2, K_3, K_4, K_5$：$K_p$ 的顶点集 $V=\\{v_1,\\dots,v_p\\}$，任意两不同顶点之间均有一条边相连（$K_1$ 为孤立点；$K_2$ 为一条线段；$K_3$ 为三角形；$K_4$ 为正方形加两条对角线；$K_5$ 为正五边形加内部五角星形全部对角线）。\n\n(3) 构造 $4, 6, 8$ 个顶点的 $3$ 次图（注：由握手定理 $\\sum_{v\\in V}\\deg(v)=3p=2q$，故 $3$ 次图的顶点数 $p$ 必为偶数）：\n- $4$ 个顶点：完全图 $K_4$，顶点 $V=\\{v_1,v_2,v_3,v_4\\}$，边集 $E=\\{v_iv_j \\mid 1 \\le i < j \\le 4\\}$（共 $6$ 条边）。\n- $6$ 个顶点：完全二部图 $K_{3,3}$ 或三棱柱图 $C_3 \\square K_2$。以三棱柱图为例：$V=\\{u_1,u_2,u_3,v_1,v_2,v_3\\}$，$E=\\{u_1u_2,u_2u_3,u_3u_1, v_1v_2,v_2v_3,v_3v_1, u_1v_1,u_2v_2,u_3v_3\\}$（共 $9$ 条边）。\n- $8$ 个顶点：立方体图 $Q_3$（或 $C_8$ 加四条主对角线）。以 $C_8$ 加对角线为例：$V=\\{v_0,v_1,\\dots,v_7\\}$，$E=\\{v_iv_{(i+1)\\bmod 8} \\mid 0\\le i\\le 7\\} \\cup \\{v_0v_4, v_1v_5, v_2v_6, v_3v_7\\}$（共 $12$ 条边）。",
      "note": "$k$-正则图（$k$ 为奇数）的顶点数必为偶数，这是握手定理的经典直接应用。"
    },
    {
      "id": "ppt_ch06_02",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第21页例6.20",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "图模型",
        "顶点度",
        "反证法",
        "零点与满度点互斥"
      ],
      "question": "证明：$n$ 个人组成的团体中必有两个人，这两个人在此团体中的朋友数相等（假设认识/朋友关系是相互的，且 $n \\ge 2$）。",
      "answer": "【证明】建立简单无向图模型 $G=(V,E)$：以 $n$ 个人为顶点集 $V$（$|V|=p=n \\ge 2$），两人互为朋友当且仅当对应顶点之间有一条边，于是每个人的朋友数即为对应顶点的度数。问题转化为：证明存在 $u, v \\in V$（$u \\ne v$），使得 $\\deg(u) = \\deg(v)$。\n\n采用反证法。假设结论不成立，即 $p$ 个顶点的度数两两互不相等。由于简单图中每个顶点的度数只能取 $0, 1, 2, \\dots, p-1$ 这 $p$ 个整数值，故这 $p$ 个顶点的度恰好分别为 $0, 1, 2, \\dots, p-1$。\n因此，图 $G$ 中必存在一个度为 $0$ 的孤立顶点 $v_0$（与其余 $p-1$ 个顶点均不邻接），同时又存在一个度为 $p-1$ 的顶点 $v_1$（与其余所有 $p-1$ 个顶点均邻接，特别是与 $v_0$ 邻接）。这显然矛盾！\n故假设不成立，团体中必有两人在此团体中的朋友数相等。",
      "note": "PPT特别提示：此题核心不是单纯使用抽屉原理，而是利用度为 $0$ 的顶点与度为 $p-1$ 的顶点不可能在同一简单图中同时存在。"
    },
    {
      "id": "ppt_ch06_03",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第24页例6.19'",
      "q_type": "构造题",
      "importance": 1,
      "tags": [
        "图的同构",
        "有向图枚举",
        "同构等价类"
      ],
      "question": "画出 $3$ 个顶点的所有简单有向图（不含自环与平行同向弧），同构的图只算一个。",
      "answer": "【参考解答】设顶点集为 $V=\\{v_1, v_2, v_3\\}$，共有 $6$ 条可能的有向弧。按弧数 $q$（$0 \\le q \\le 6$）分类枚举非同构简单有向图，共有 $16$ 个：\n1. $q=0$（$1$ 个）：空图（无弧）。\n2. $q=1$（$1$ 个）：仅有 $1$ 条弧 $(v_1,v_2)$。\n3. $q=2$（$4$ 个）：\n   - 互逆双向弧：$\\{(v_1,v_2),(v_2,v_1)\\}$；\n   - 长度为 $2$ 的有向路：$\\{(v_1,v_2),(v_2,v_3)\\}$；\n   - 同出（出度为 $2$）：$\\{(v_1,v_2),(v_1,v_3)\\}$；\n   - 同入（入度为 $2$）：$\\{(v_2,v_1),(v_3,v_1)\\}$。\n4. $q=3$（$4$ 个）：\n   - 定向 $3$-圈：$\\{(v_1,v_2),(v_2,v_3),(v_3,v_1)\\}$；\n   - 传递竞赛图：$\\{(v_1,v_2),(v_2,v_3),(v_1,v_3)\\}$；\n   - 双向弧加一出弧（从双向点出发）：$\\{(v_1,v_2),(v_2,v_1),(v_1,v_3)\\}$；\n   - 双向弧加一入弧（指向双向点）：$\\{(v_1,v_2),(v_2,v_1),(v_3,v_1)\\}$。\n5. $q=4$（$4$ 个，与 $q=2$ 补图一一对应）：\n   - 两对双向弧：$\\{(v_1,v_2),(v_2,v_1),(v_2,v_3),(v_3,v_2)\\}$；\n   - 一对双向弧加同向路（补为有向路）：$\\{(v_1,v_2),(v_2,v_1),(v_1,v_3),(v_3,v_2)\\}$；\n   - 一对双向弧加两出弧（补为同入）：$\\{(v_1,v_2),(v_2,v_1),(v_1,v_3),(v_2,v_3)\\}$ 的反图即入度 $2$ 加上对边：$\\{(v_2,v_3),(v_3,v_2),(v_1,v_2),(v_1,v_3)\\}$；\n   - 一对双向弧加两入弧（补为同出）：$\\{(v_2,v_3),(v_3,v_2),(v_2,v_1),(v_3,v_1)\\}$。\n6. $q=5$（$1$ 个，与 $q=1$ 补图对应）：完全对称有向图 $K_3^*$ 删去 $1$ 条弧。\n7. $q=6$（$1$ 个，与 $q=0$ 补图对应）：完全对称有向图 $K_3^*$。",
      "note": "利用补图对称性（$D_1 \\cong D_2 \\iff D_1^c \\cong D_2^c$）可大大简化计数与检查，总数 $1+1+4+4+4+1+1=16$。"
    },
    {
      "id": "ppt_ch06_04",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第32页定理6.9",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "最长路法",
        "偶度顶点",
        "圈的判定"
      ],
      "question": "设 $G=(V,E)$ 是一个简单图，且至少有一个顶点的度不为 $0$，若 $G$ 中每个顶点的度数均为偶数，证明：$G$ 中有圈。进而说明若 $\\delta(G) \\ge 2$，则 $G$ 中有一个长度至少为 $3$ 的圈。",
      "answer": "【证明】\n(1) 设 $P = v_0 v_1 \\dots v_k$ 是 $G$ 中的一条**最长路**。由于 $G$ 至少有一个顶点度不为 $0$，故 $G$ 至少有一条边，从而最长路的长度 $k \\ge 1$。\n考虑端点 $v_0$。因为 $P$ 是最长路，所以 $v_0$ 在 $G$ 中的所有邻接点必都在路径 $P$ 上（否则若存在 $w \\notin V(P)$ 与 $v_0$ 邻接，则 $w v_0 v_1 \\dots v_k$ 是比 $P$ 更长的路，矛盾）。\n由于 $v_0$ 的度数 $\\deg(v_0)$ 为偶数且 $\\deg(v_0) \\ge 1$（至少邻接 $v_1$），故 $\\deg(v_0) \\ge 2$。因此 $v_0$ 除了在 $P$ 上邻接 $v_1$ 之外，至少还与 $P$ 上的另一个顶点 $v_j$（$2 \\le j \\le k$）邻接。\n于是 $v_0 v_1 \\dots v_j v_0$ 构成 $G$ 中一个长度至少为 $3$ 的圈。\n\n(2) 推论证明：若 $\\delta(G) \\ge 2$，上述证明中只需用到 $\\deg(v_0) \\ge 2$（无需全图偶度条件），同样可得 $v_0$ 必与 $P$ 上除 $v_1$ 外的某顶点 $v_j$（$j \\ge 2$）邻接，从而 $G$ 中必有长度至少为 $3$ 的圈。",
      "note": "“考查图中的最长路并利用端点邻接点全在路上的限界性质”是第6章最核心的证明方法。"
    },
    {
      "id": "ppt_ch06_05",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第32页例6.23",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "图模型",
        "最长路法",
        "最小度",
        "圈长下界"
      ],
      "question": "$n$ 个人的宴会上，每个人至少有 $m$（$m \\ge 2$）个朋友（朋友关系对称）。证明：可以从中选出不少于 $m+1$ 个人坐在一个圆桌上，使得每个人左右相邻的两个人都是他的朋友。",
      "answer": "【证明】建立简单无向图模型 $G=(V,E)$，其中顶点集 $V$ 代表 $n$ 个人，两人互为朋友当且仅当对应顶点间有边。由题意，$\\delta(G) \\ge m \\ge 2$。问题等价于证明：$G$ 中包含一个长度至少为 $m+1$ 的圈。\n\n设 $P = v_0 v_1 \\dots v_k$ 是 $G$ 中的一条**最长路**。考虑端点 $v_0$：因为 $P$ 最长，故 $v_0$ 的所有邻接点都必须在 $P$ 上，即 $N(v_0) \\subseteq \\{v_1, v_2, \\dots, v_k\\}$。\n记 $t = \\max\\{j \\mid v_0 v_j \\in E\\}$。因为 $\\deg(v_0) \\ge \\delta(G) \\ge m$，而 $N(v_0) \\subseteq \\{v_1, \\dots, v_t\\}$，所以 $t \\ge \\deg(v_0) \\ge m$。\n于是，圈 $C = v_0 v_1 \\dots v_t v_0$ 由 $t+1$ 个顶点组成，其长度为 $t+1 \\ge m+1$。\n让这 $t+1$ 个人按 $v_0, v_1, \\dots, v_t$ 的顺序围坐圆桌，每人左右皆为朋友，且人数不少于 $m+1$。",
      "note": "本质即证明：对简单图 $G$，若 $\\delta(G) \\ge 2$，则 $G$ 包含长度至少为 $\\delta(G)+1$ 的圈（与6.9习题选解第12题相同）。"
    },
    {
      "id": "ppt_ch06_06",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第33页定理6.10",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "路与圈",
        "两条不同路径"
      ],
      "question": "设 $G=(V,E)$ 是一个图，如果 $G$ 中两顶点 $u$ 和 $v$ 之间有两条不同的路，证明：$G$ 中有圈。",
      "answer": "【证明】设 $P_1 = (u = x_0, x_1, \\dots, x_r = v)$ 与 $P_2 = (u = y_0, y_1, \\dots, y_s = v)$ 是 $u$ 和 $v$ 之间两条不同的（简单）路（所谓两条路不同，是指它们的边序列不完全相同，在简单图中即顶点序列不完全相同）。\n\n从起点 $u$ 开始沿着两条路向 $v$ 同步比较，必存在第一个使两条路产生分歧的顶点（因为 $P_1 \\ne P_2$，且均起于 $u$ 终于 $v$）：设 $k \\ge 0$ 满足 $x_0 = y_0, x_1 = y_1, \\dots, x_k = y_k$，但 $x_{k+1} \\ne y_{k+1}$（或对应边 $e_k \\ne e'_k$，涵盖多重边情形）。\n记分歧点 $w = x_k = y_k$。从 $x_{k+1}$ 起沿 $P_1$ 继续走到 $v$，设第一个再次落回 $P_2$（即出现在 $\\{y_{k+1}, \\dots, y_s\\}$）上的顶点为 $z = x_i = y_j$（其中 $i \\ge k+1, j \\ge k+1$；因为终点 $v = x_r = y_s$ 必在两者上，故这样的 $z$ 一定存在）。\n由 $z$ 的首次相交性，路 $x_k x_{k+1} \\dots x_i$ 与路 $y_k y_{k+1} \\dots y_j$ 除起点 $w$ 和终点 $z$ 外内部顶点互不相交（且第一条边也不同），将这两条路首尾相接即构成 $G$ 中的一个圈：$w \\to x_{k+1} \\to \\dots \\to z \\to y_{j-1} \\to \\dots \\to y_{k+1} \\to w$。",
      "note": "若图是多重图（允许重边），则 $x_{k+1}=y_{k+1}$ 时即构成长度为 $2$ 的圈，上述找首次分歧边与首次汇合点的证法同样适用。"
    },
    {
      "id": "ppt_ch06_07",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第41-42页例6.24、定理6.15",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "补图",
        "Ramsey定理",
        "三角形",
        "抽屉原理"
      ],
      "question": "证明：任给 $6$ 个人，其中必有 $3$ 个人互相认识，或者有 $3$ 个人互相不认识。（即图论命题：设 $G=(V,E)$ 是一个 $(6,q)$ 简单图，则 $G$ 中有一个三角形或补图 $G^c$ 中有一个三角形，即 $R(3,3) \\le 6$。）",
      "answer": "【证明】建立图模型 $G=(V,E)$：以 $6$ 个人为顶点集 $V$（$|V|=6$），两人认识则连边（属于 $G$），不认识则不连边（属于 $G^c$）。问题转化为证明 $G$ 或 $G^c$ 中必包含三角形 $K_3$。\n\n任取一参考顶点 $u \\in V$，考虑它与其余 $5$ 个顶点的关系。在完全图 $K_6$ 中，其余 $5$ 个顶点要么在 $G$ 中与 $u$ 邻接，要么在 $G^c$ 中与 $u$ 邻接。由抽屉原理（$5 = 2 \\times 2 + 1$），至少有 $3$ 个顶点在 $G$ 中与 $u$ 邻接，或至少有 $3$ 个顶点在 $G^c$ 中与 $u$ 邻接。\n由 $G$ 与 $G^c$ 的对称性，不妨设在 $G$ 中至少有 $3$ 个顶点 $v_1, v_2, v_3$ 与 $u$ 邻接：\n- 情形 1：若 $v_1, v_2, v_3$ 中存在某两个顶点（不妨设为 $v_1, v_2$）在 $G$ 中邻接，则 $u, v_1, v_2$ 两两相邻，在 $G$ 中构成一个三角形；\n- 情形 2：若 $v_1, v_2, v_3$ 两两在 $G$ 中均不邻接，则它们在补图 $G^c$ 中两两邻接，从而 $v_1, v_2, v_3$ 在 $G^c$ 中构成一个三角形。\n同理，若至少有 $3$ 个顶点在 $G^c$ 中与 $u$ 邻接，亦可得 $G$ 或 $G^c$ 中存在三角形。命题得证。",
      "note": "注意 $5$ 个人时结论不成立（$C_5$ 与其补图 $C_5^c \\cong C_5$ 均无三角形），故 Ramsey 数 $R(3,3)=6$。"
    },
    {
      "id": "ppt_ch06_08",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第56页例6.28",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "哈密顿图",
        "图染色法",
        "二部图",
        "必要条件"
      ],
      "question": "采用图染色法判断如图所示的 $16$ 顶点图 $G$（见第6章PPT第56页例6.28右下图）是否为哈密顿图，并说明理由。\n【图结构描述】图 $G$ 有 $16$ 个顶点：\n- 外圈 $6$ 个顶点顺时针构成 $6$-圈 $v_1 v_2 v_3 v_4 v_5 v_6 v_1$（$v_1$ 在正上方）；\n- 中圈 $6$ 个顶点顺时针构成 $6$-圈 $u_1 u_2 u_3 u_4 u_5 u_6 u_1$，且外圈与中圈对应相连：$v_i u_i \\in E$（$i=1,2,3,4,5,6$）；\n- 最内部有 $4$ 个顶点：$c$（正中心）及 $w_1, w_2, w_3$，其中 $w_1$ 分别连向 $u_1, u_5, c$；$w_2$ 分别连向 $u_1, u_3, c$；$w_3$ 分别连向 $u_3, u_5, c$。",
      "answer": "【解答】图 $G$ **不是**哈密顿图。\n\n证明（二染色法 / 二部图判定）：\n对图 $G$ 的所有顶点进行黑白二染色，使得每条边的两个端点颜色不同：\n- 设中心点 $c$ 染为**白色**；\n- 则与 $c$ 邻接的 $w_1, w_2, w_3$ 均须染为**黑色**；\n- 与 $w_1, w_2, w_3$ 邻接的 $u_1, u_3, u_5$ 均须染为**白色**；\n- 在中圈上，$u_2, u_4, u_6$ 夹在 $u_1, u_3, u_5$ 之间，故 $u_2, u_4, u_6$ 均须染为**黑色**；\n- 外圈 $v_i$ 与 $u_i$ 邻接，故 $v_1, v_3, v_5$ 染为**黑色**，$v_2, v_4, v_6$ 染为**白色**；检验外圈各边均连接黑白异色顶点，染色完全合法，说明 $G$ 是二部图。\n\n统计两色顶点数：\n- 白色顶点：$\\{c, u_1, u_3, u_5, v_2, v_4, v_6\\}$，共 $7$ 个；\n- 黑色顶点：$\\{w_1, w_2, w_3, u_2, u_4, u_6, v_1, v_3, v_5\\}$，共 $9$ 个。\n若 $G$ 存在哈密顿圈，由于圈上黑白顶点交替出现，黑色顶点数与白色顶点数必须相等；但 $7 \\ne 9$，矛盾！因此 $G$ 一定不是哈密顿图。",
      "note": "注意PPT提示：二部图染色后两色顶点数不等则一定不是哈密顿图；但若两色顶点数相等，并不一定是哈密顿图（必要非充分条件）。"
    },
    {
      "id": "ppt_ch06_09",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第57页6.6.3节附图",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "哈密顿图",
        "必要条件",
        "度2顶点",
        "度3顶点"
      ],
      "question": "利用哈密顿图的必要条件，判断如图所示的 $11$ 顶点图 $G$（见第6章PPT第57页6.6.3节右下图）是否为哈密顿图。\n【图结构描述】\n- 外圈为 $5$-圈 $v_1 v_2 v_3 v_4 v_5 v_1$（$v_1$ 在正上方，顺时针排列）；\n- 内圈为 $5$-圈 $u_1 u_2 u_3 u_4 u_5 u_1$（$u_1$ 在正上方，顺时针排列）；\n- 外内圈连接边有 $3$ 条：$v_1 u_1, v_3 u_3, v_4 u_4$；\n- 最内部有 $1$ 个顶点 $c$，连接 $u_3$ 与 $u_5$（即边 $c u_3, c u_5$）。",
      "answer": "【解答】该图 **不是**哈密顿图。\n\n【证明】假设 $G$ 存在哈密顿圈 $C$，利用“度为 $2$ 的顶点的两条关联边必都在 $C$ 上”以及“$C$ 上每个顶点度数恰好为 $2$”逐步推导：\n1. 因为 $\\deg(v_2)=2$，故边 $v_1 v_2$ 和 $v_2 v_3$ 均在 $C$ 上；\n2. 因为 $\\deg(v_5)=2$，故边 $v_4 v_5$ 和 $v_5 v_1$ 均在 $C$ 上；\n3. 此时顶点 $v_1$ 已有两条关联边 $v_1 v_2$ 和 $v_5 v_1$ 在 $C$ 上，故与 $v_1$ 关联的第三条边 $v_1 u_1$ **不在** $C$ 上；\n4. 观察 $u_1$，$\\deg(u_1)=3$，由于 $v_1 u_1 \\notin E(C)$，故 $u_1$ 的另两条关联边 $u_1 u_2$ 和 $u_1 u_5$ 必均在 $C$ 上；\n5. 因为 $\\deg(u_2)=2$，故边 $u_1 u_2$ 和 $u_2 u_3$ 均在 $C$ 上；\n6. 因为 $\\deg(c)=2$，故边 $c u_3$ 和 $c u_5$ 均在 $C$ 上；\n7. 观察 $u_5$，$\\deg(u_5)=3$，此时 $u_1 u_5$（步骤4）和 $c u_5$（步骤6）均已在 $C$ 上，故 $u_4 u_5 \\notin E(C)$；\n8. 观察 $u_4$，$\\deg(u_4)=3$，由于 $u_4 u_5 \\notin E(C)$，故 $u_4$ 的另两条关联边 $u_4 v_4$ 和 $u_4 u_3$ 均在 $C$ 上；\n9. 现在观察顶点 $u_3$：由步骤 5、6、8 可知，边 $u_2 u_3$、$c u_3$、$u_4 u_3$ 这 $3$ 条边都必须在哈密顿圈 $C$ 上，这与圈中每个顶点的度数恰好为 $2$ 矛盾！\n因此，图 $G$ 不是哈密顿图。",
      "note": "这是哈密顿图非存在性判定的标准考题套路：先固定所有 $2$ 度点的关联边，再对 $3$ 度点做“删一选二”递推，直至某顶点在圈中度数超过 $2$ 或形成局部子圈。"
    },
    {
      "id": "ppt_ch06_10",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第80页6.9习题选解第3题",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "双图",
        "正则图",
        "无三角形图",
        "图构造"
      ],
      "question": "构造一个具有 $2n$ 个顶点、没有三角形且为 $3$ 次图（$3$-正则图）的简单无向图（其中需保证构造可行，即 $n \\ge 3$）。",
      "answer": "【参考解答】利用**二部图（双图）不含奇圈（从而没有三角形）**的性质来构造，取两部分各含 $n$ 个顶点的 $3$-正则二部图（要求 $n \\ge 3$；当 $n=1,2$ 时不存在 $2n$ 顶点的简单 $3$-正则图）。\n\n构造如下：令顶点集 $V = X \\cup Y$，其中 $X = \\{x_0, x_1, \\dots, x_{n-1}\\}$，$|X|=n$；$Y = \\{y_0, y_1, \\dots, y_{n-1}\\}$，$|Y|=n$。共 $2n$ 个顶点。\n定义边集 $E$：对每个 $i \\in \\{0, 1, \\dots, n-1\\}$，让 $x_i$ 与 $y_i$、$y_{(i+1)\\bmod n}$、$y_{(i+2)\\bmod n}$ 相连，即\n$$E = \\{x_i y_{(i+k)\\bmod n} \\mid 0 \\le i \\le n-1,\\; k \\in \\{0, 1, 2\\}\\}.$$\n验证：\n1. 顶点数为 $|V| = 2n$；\n2. 当 $n \\ge 3$ 时，$i, (i+1)\\bmod n, (i+2)\\bmod n$ 互不相同，故无重边；每个 $x_i$ 的度为 $3$，每个 $y_j$ 恰与 $x_j, x_{(j-1)\\bmod n}, x_{(j-2)\\bmod n}$ 相连，度也为 $3$，故为 $3$ 次图；\n3. 由于 $(X, Y)$ 为二部划分，图 $G$ 是二部图，不含任何奇数长的圈，因此必不含三角形。（注：如 $n=3$ 时即为 $K_{3,3}$，$n=4$ 时同构于立方体 $Q_3$。）",
      "note": "注意 $n=1,2$（即 $2,4$ 个顶点）时不存在无三角形的简单 $3$-正则图（$K_4$ 含三角形），因此构造隐含条件 $n \\ge 3$。"
    },
    {
      "id": "ppt_ch06_11",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第80页6.9习题选解第4题（P197例6.36）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "围长",
        "最小回路",
        "边不重回路",
        "2q>=3p"
      ],
      "question": "设 $G$ 是一个 $(p,q)$ 简单图，证明：\n(a) 若 $q \\ge p$，则 $G$ 中有回路（圈）；\n(b) 若 $q \\ge p+4$，则 $G$ 包含两个边不重的回路（圈）。",
      "answer": "【证明】\n(a) 若 $G$ 无圈，则 $G$ 为森林。设 $G$ 有 $k \\ge 1$ 个连通分支，则 $G$ 的边数为 $q = p - k \\le p - 1 < p$，与 $q \\ge p$ 矛盾。故 $G$ 中必有圈。\n\n(b) 只需考虑 $q = p+4$ 的情况（若 $q > p+4$，任取其含 $p+4$ 条边的生成子图证明即可）。\n采用反证法。假设存在边数 $q \\ge p+4$ 且不包含两个边不重圈的简单图，取其中**顶点数最小**的图 $H=(V_H, E_H)$（先删除多余边使其满足 $q_H = p_H + 4$ 后继续按如下性质取极小）。考察 $H$ 的最小度 $\\delta(H)$：\n1. $H$ 中不可能有度为 $0$ 的孤立点或度为 $1$ 的顶点：否则删去该点及其关联边后，$q' - p' \\ge q_H - p_H \\ge 4$，且仍不含两个边不重圈，与 $H$ 顶点数最小矛盾；\n2. $H$ 中不可能有度为 $2$ 的顶点 $v$（设邻接 $u, w$）：\n   - 若 $uw \\in E_H$，则 $uvw$ 构成三角形 $C_3$。从 $H$ 中删去 $C_3$ 的 $3$ 条边后，剩余边数为 $q_H - 3 \\ge (p_H + 4) - 3 = p_H + 1 > p_H$，由 (a) 知 $H - E(C_3)$ 中必含圈，从而得到两个边不重的圈，矛盾；\n   - 若 $uw \\notin E_H$，将 $v$ 平滑掉（删去 $v$ 及边 $uv, wv$，加上边 $uw$），得顶点数更少的新简单图，满足 $q' - p' = q_H - p_H \\ge 4$，且不含两个边不重圈，与 $H$ 极小性矛盾。\n因此，图 $H$ 必满足 $\\delta(H) \\ge 3$（同时 $q_H = p_H + 4$）。\n一方面，由握手定理及 $\\delta(H) \\ge 3$，有 $2q_H \\ge 3p_H$，代入 $q_H = p_H + 4$ 得：\n$$2(p_H + 4) \\ge 3p_H \\implies p_H \\le 8.$$\n另一方面，设 $C$ 是 $H$ 中的一个最短圈，长度为 $l$（$l \\ge 3$）。因 $H$ 无两个边不重圈，故 $H - E(C)$ 无圈（为森林），从而 $|E(H) \\setminus E(C)| \\le p_H - 1$，于是\n$$l = q_H - |E(H) \\setminus E(C)| \\ge (p_H + 4) - (p_H - 1) = 5.$$\n即 $H$ 的围长至少为 $5$（无三角形也无 $4$-圈）。任取 $x \\in V_H$，由 $\\delta(H) \\ge 3$，$x$ 至少有 $3$ 个邻点 $y_1, y_2, y_3$，而每个 $y_i$ 除 $x$ 外至少还有 $2$ 个邻点；因无 $3$-圈和 $4$-圈，这 $1 + 3 + 3 \\times 2 = 10$ 个顶点互不相同，故 $p_H \\ge 10$。\n$p_H \\le 8$ 与 $p_H \\ge 10$ 矛盾！故原图必包含两个边不重的回路。",
      "note": "极值界 $p+4$ 是紧的：例如 $K_{3,3}$ 有 $p=6, q=9=p+3$，但不含两个边不重的圈；$K_4$ 有 $p=4, q=6=p+2$，也不含两个边不重的圈。证明时需注意先“删边到 $p+4$”与“消去度 $\\le 2$ 点”交替进行直到同时满足 $\\delta \\ge 3$ 和 $q = p+4$。"
    },
    {
      "id": "ppt_ch06_12",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第81页6.9习题选解第5题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "图兰定理",
        "围长",
        "正则图",
        "限界法"
      ],
      "question": "证明：围长为 $4$ 的 $k$-正则简单图（$k \\ge 2$）至少有 $2k$ 个顶点；并且存在恰好有 $2k$ 个顶点的围长为 $4$ 的 $k$-正则图。",
      "answer": "【证明】\n(1) 设 $G=(V,E)$ 是围长为 $4$ 的 $(p,q)$ $k$-正则图。因为围长为 $4$，所以 $G$ 中不含三角形（$C_3$）。\n由图兰（Turán）定理（不含三角形的 $p$ 阶简单图最多有 $\\lfloor p^2/4 \\rfloor$ 条边），有\n$$q \\le \\left\\lfloor \\frac{p^2}{4} \\right\\rfloor \\le \\frac{p^2}{4}.$$\n另一方面，由于 $G$ 是 $k$-正则图，由握手定理得 $2q = kp$，即 $q = \\frac{kp}{2}$。联立两式得\n$$\\frac{kp}{2} \\le \\frac{p^2}{4} \\implies p \\ge 2k.$$\n（注：也可不用图兰定理，直接取任一条边 $uv \\in E$，由于无三角形，$u$ 的 $k$ 个邻点与 $v$ 的 $k$ 个邻点互不相交，故总顶点数至少为 $k + k = 2k$。）\n\n(2) 构造存在性：考虑完全二部图 $K_{k,k}$（$k \\ge 2$）。\n- 顶点数为 $p = k + k = 2k$；\n- 边数为 $q = k^2 = \\frac{k(2k)}{2}$，每个顶点的度数均为 $k$，故为 $k$-正则图；\n- $K_{k,k}$ 是二部图（无奇圈，故无 $3$-圈），且因 $k \\ge 2$ 显然含有 $4$-圈，故其围长为 $4$。\n因此存在 $2k$ 个顶点的围长为 $4$ 的 $k$-正则图。",
      "note": "两种下界证法（图兰定理 vs 相邻两点邻域无交）都很经典，PPT采用的是图兰定理 $q \\le \\lfloor p^2/4 \\rfloor$ 与 $2q=kp$ 联立。"
    },
    {
      "id": "ppt_ch06_13",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第84页6.9习题选解第10题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "补图",
        "连通图",
        "距离",
        "分情况讨论"
      ],
      "question": "证明：如果非平凡简单图 $G$ 不连通，则其补图 $G^c$ 连通，且 $G^c$ 中任意两个不同顶点之间有一条长度小于等于 $2$ 的路。",
      "answer": "【证明】设 $u, v \\in V(G)$ 是任意两个不同的顶点，由于 $G$ 不连通，可设 $G$ 的连通分支为 $G_1, G_2, \\dots, G_k$（$k \\ge 2$）。分两种情况讨论：\n- 情形 1：$u$ 和 $v$ 属于 $G$ 的**不同**连通分支。则在 $G$ 中 $uv \\notin E(G)$，因此由补图定义，$uv \\in E(G^c)$，即 $u$ 和 $v$ 在 $G^c$ 中有一条长度为 $1$ 的路；\n- 情形 2：$u$ 和 $v$ 属于 $G$ 的**同一个**连通分支 $G_i$。因为 $k \\ge 2$，必存在另一个连通分支 $G_j$（$j \\ne i$），从中任取一个顶点 $w \\in V(G_j)$。由于 $w$ 与 $u, v$ 不在同一连通分支，故在 $G$ 中 $uw \\notin E(G)$ 且 $vw \\notin E(G)$，从而在补图 $G^c$ 中 $uw, vw \\in E(G^c)$。于是 $u - w - v$ 是 $G^c$ 中连接 $u$ 和 $v$ 的一条长度为 $2$ 的路。\n\n综上，$G^c$ 中任意两不同顶点间均有长度不超过 $2$ 的路（即 $G^c$ 连通且直径 $\\text{diam}(G^c) \\le 2$）。",
      "note": "直接导出著名结论：对任意图 $G$，$G$ 与 $G^c$ 至少有一个是连通图。"
    },
    {
      "id": "ppt_ch06_14",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第84页6.9习题选解第11题（P199例6.40）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "哈密顿图",
        "Ore定理",
        "边数下界"
      ],
      "question": "设 $G$ 是一个 $(p,q)$ 简单图（$p \\ge 3$），如果 $q \\ge \\frac{(p-1)(p-2)}{2} + 2$，证明：$G$ 是哈密顿图。",
      "answer": "【证明】由于 $K_p$ 有 $\\frac{p(p-1)}{2}$ 条边，故 $G$ 相当于从 $K_p$ 中最多删去\n$$\\frac{p(p-1)}{2} - \\left(\\frac{(p-1)(p-2)}{2} + 2\\right) = (p-1) - 2 = p - 3$$\n条边所得的图。\n任取 $G$ 中两个不相邻的顶点 $u$ 和 $v$（若所有顶点两两相邻，则 $G \\cong K_p$，显然是哈密顿图）。在 $K_p$ 中，$u$ 和 $v$ 各有 $p-1$ 条关联边，其中 $uv$ 这条边同时关联 $u$ 和 $v$，其余 $2(p-1)-1 = 2p-3$ 条关联边互不相同。\n因为 $uv \\notin E(G)$（即边 $uv$ 已被删去），而在剩下的从 $K_p$ 删去的至多 $p-3$ 条边中，最多只能再删去 $p-4$ 条与 $u$ 或 $v$ 关联的边（实际删去与 $u$ 或 $v$ 关联的边至多共 $p-3$ 条，含 $uv$ 自身；其中 $u$ 的关联边和 $v$ 的关联边中只有 $uv$ 重合一次，被删总边数 $\\le p-3$ 中，$uv$ 使 $\\deg u + \\deg v$ 减少 $2$，其余每条被删边至多使 $\\deg u + \\deg v$ 减少 $1$）。因此：\n$$\\deg(u) + \\deg(v) \\ge (p-1) + (p-1) - 2 - (p - 4) = p.$$\n（也可用容斥公式：若 $G$ 至多删去 $p-3$ 条边，令 $u, v$ 为不相邻两点，除 $u, v$ 外的 $p-2$ 个顶点中，每个点对 $\\deg(u)+\\deg(v)$ 至多贡献 $2$，实际由于共最多缺 $p-3$ 条边且含 $uv$，其余 $(p-2)$ 个点上至多缺 $p-4$ 条与 $\\{u,v\\}$ 相连的边，故 $\\deg(u)+\\deg(v) \\ge 2(p-2)-(p-4) = p$。）\n由 Ore 定理，任意两个不相邻顶点满足 $\\deg(u) + \\deg(v) \\ge p$ 且 $p \\ge 3$，故 $G$ 是哈密顿图。",
      "note": "注意此边数下界也是紧的：取 $K_{p-1}$ 再加一个仅与其中一点相连的悬挂点，共 $\\frac{(p-1)(p-2)}{2} + 1$ 条边，但它有度为 $1$ 的点，不是哈密顿图。"
    },
    {
      "id": "ppt_ch06_15",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第84页6.9习题选解第12题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "最长路法",
        "最小度",
        "圈长下界"
      ],
      "question": "设 $G=(V,E)$ 是一个简单图，如果 $\\delta(G) \\ge 2$，证明：$G$ 包含一个长度至少为 $\\delta(G)+1$ 的圈。",
      "answer": "【证明】设 $P = v_0 v_1 \\dots v_k$ 是 $G$ 中的一条**最长路**。\n由于 $P$ 是最长路，端点 $v_0$ 不能再向 $P$ 之外的顶点延伸，故 $v_0$ 的所有邻接点必全部落在 $P$ 上，即 $N(v_0) \\subseteq \\{v_1, v_2, \\dots, v_k\\}$。\n设 $t = \\max\\{j \\mid v_0 v_j \\in E(G)\\}$。因为 $N(v_0) \\subseteq \\{v_1, v_2, \\dots, v_t\\}$，所以 $t \\ge |N(v_0)| = \\deg(v_0) \\ge \\delta(G) \\ge 2$。\n于是，路径 $v_0 v_1 \\dots v_t$ 与边 $v_t v_0$ 共同构成 $G$ 中的一个圈 $C = v_0 v_1 \\dots v_t v_0$，其长度为 $t+1 \\ge \\delta(G)+1$。",
      "note": "若改为求最长路的端点 $v_k$，对称地同样可得；注意该证明不需要 $G$ 连通。"
    },
    {
      "id": "ppt_ch06_16",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第85页6.9习题选解第13题（P199例6.39）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "哈密顿图",
        "Closure闭合引理",
        "Ore定理"
      ],
      "question": "设 $G$ 是一个 $p$ 个顶点的简单图（$p \\ge 3$），$u$ 和 $v$ 是 $G$ 中两个不邻接的顶点，且 $\\deg(u) + \\deg(v) \\ge p$。证明：$G$ 是哈密顿图 $\\iff G+uv$ 是哈密顿图。",
      "answer": "【证明】\n($\\Rightarrow$) 充分性显然：若 $G$ 是哈密顿图，则 $G$ 中的哈密顿圈也是 $G+uv$ 的哈密顿圈，故 $G+uv$ 是哈密顿图。\n\n($\\Leftarrow$) 必要性：假设 $G+uv$ 是哈密顿图，但 $G$ 不是哈密顿图。那么 $G+uv$ 的任一哈密顿圈必包含新加的边 $uv$（否则该圈就是 $G$ 的哈密顿圈）。\n从该哈密顿圈中删去边 $uv$，得到 $G$ 中一条连接 $u$ 和 $v$ 的哈密顿路，记为\n$$P = u(v_1) - v_2 - v_3 - \\dots - v_{p-1} - v(v_p),$$\n其中 $v_1 = u$，$v_p = v$。令集合 $S = \\{i \\in \\{2,\\dots,p\\} \\mid u v_i \\in E(G)\\}$ 和 $T = \\{i \\in \\{2,\\dots,p\\} \\mid v_{i-1} v \\in E(G)\\}$。\n由于 $u$ 与 $v$ 不相邻（即 $p \\notin S$ 且 $2 \\notin T$），显然 $S, T \\subseteq \\{2, 3, \\dots, p\\}$，且 $|S| = \\deg(u)$，$|T| = \\deg(v)$。\n由抽屉原理，因为 $|S| + |T| = \\deg(u) + \\deg(v) \\ge p > p - 1 = |\\{2, 3, \\dots, p\\}|$，所以 $S \\cap T \\ne \\varnothing$。\n取 $i \\in S \\cap T$（必有 $3 \\le i \\le p-1$），则 $u v_i \\in E(G)$ 且 $v_{i-1} v \\in E(G)$。此时，在 $G$ 中可构造出哈密顿圈：\n$$u(v_1) - v_2 - \\dots - v_{i-1} - v(v_p) - v_{p-1} - \\dots - v_i - u(v_1),$$\n这与假设 $G$ 不是哈密顿图矛盾！因此 $G$ 必是哈密顿图。",
      "note": "这就是 Bondy-Chvátal 闭合定理的核心引理；由此引理立即可以推出 Ore 定理和 Dirac 定理。"
    },
    {
      "id": "ppt_ch06_17",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第85页6.9习题选解第14题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "连通图",
        "割点",
        "生成树",
        "直径端点"
      ],
      "question": "设 $G$ 是连通图且至少有 $3$ 个顶点，证明：$G$ 中存在两个不同的顶点 $u$ 和 $v$，使得 $G - u - v$ 仍连通。",
      "answer": "【证明】因为 $G$ 是非平凡连通图，设 $T$ 是 $G$ 的一棵生成树（若 $G$ 本身是树，则 $T=G$）。\n由树的性质，任何至少有 $2$ 个顶点的树至少有两个叶子（度为 $1$ 的顶点）。在生成树 $T$ 中选取一个叶子记为 $u$。由于 $u$ 在 $T$ 中度为 $1$，删去 $u$ 后 $T - u$ 仍然是一棵树（从而 $G - u$ 仍连通），且 $|V(T-u)| = |V(G)| - 1 \\ge 2$。\n再对非平凡树 $T - u$ 同样选取一个叶子记为 $v$。删去 $v$ 后，$(T - u) - v$ 仍为一棵树（因为删去的是 $T-u$ 的叶子，若 $T-u$ 有 $2$ 个顶点则删去 $v$ 后剩 $1$ 个平凡树，仍连通）。\n由于 $(T - u) - v$ 是 $G - u - v$ 的生成树，故 $G - u - v$ 仍连通。",
      "note": "注意不能随便在 $T$ 中一次同时取两个叶子：虽然同一棵树中同时删掉两个叶子 $u, v$（当 $p \\ge 3$ 时）$T-u-v$ 也是连通的，但用“先取 $T$ 的叶子 $u$，再取 $T-u$ 的叶子 $v$”的递推写法不仅对 $p \\ge 3$ 绝对安全，还可以直接推广到“删去 $k$ 个点仍连通”（只要 $p \\ge k+1$）。"
    },
    {
      "id": "ppt_ch06_18",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第85页6.9习题选解第15题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "补图",
        "正则图",
        "顶点度"
      ],
      "question": "设 $G$ 是一个 $(p,q)$ 简单图，证明：如果 $G$ 是 $r$-正则图，则其补图 $G^c$ 也是正则图（并指出其正则度）。",
      "answer": "【证明】设 $v \\in V(G)$ 是任意一个顶点。在完全图 $K_p$ 中，$v$ 的度为 $p-1$。\n由补图的定义，$v$ 在 $G$ 中的邻接点集合与在 $G^c$ 中的邻接点集合构成 $V \\setminus \\{v\\}$ 的一个划分，故对任意 $v \\in V$ 有\n$$\\deg_{G^c}(v) + \\deg_G(v) = p - 1.$$\n因为 $G$ 是 $r$-正则图，即 $\\forall v \\in V$，均有 $\\deg_G(v) = r$，从而\n$$\\forall v \\in V, \\quad \\deg_{G^c}(v) = p - 1 - r.$$\n所有顶点在 $G^c$ 中的度均为常数 $p-1-r$，因此 $G^c$ 是 $(p-1-r)$-正则图。",
      "note": ""
    },
    {
      "id": "ppt_ch06_19",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第85页6.9习题选解第16题（P200例6.42）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "最长路法",
        "最小度",
        "连通图",
        "路长下界"
      ],
      "question": "设 $G$ 是 $(p,q)$ 连通简单图，如果 $p > 2\\delta(G)$，证明：$G$ 有一条长度至少为 $2\\delta(G)$ 的路。",
      "answer": "【证明】若 $\\delta(G)=0$，由连通性 $p \\ge 1$，路长 $\\ge 0$ 显然成立。以下设 $\\delta(G) \\ge 1$。\n设 $P = v_0 v_1 \\dots v_k$ 是 $G$ 中的一条**最长路**，假设其长度 $k < 2\\delta(G)$（下面用反证法导出矛盾）。\n1. 证明 $G$ 中存在包含 $V(P)$ 的圈（长 $k+1$）：\n   考虑两端点 $v_0$ 和 $v_k$。因为 $P$ 是最长路，故 $N(v_0) \\subseteq \\{v_1, \\dots, v_k\\}$ 且 $N(v_k) \\subseteq \\{v_0, \\dots, v_{k-1}\\}$。\n   - 若 $v_0 v_k \\in E(G)$，则 $v_0 v_1 \\dots v_k v_0$ 直接构成圈 $C$；\n   - 若 $v_0 v_k \\notin E(G)$，令 $S = \\{i \\in \\{1,\\dots,k\\} \\mid v_0 v_i \\in E(G)\\}$，$T = \\{i \\in \\{1,\\dots,k\\} \\mid v_{i-1} v_k \\in E(G)\\}$。因 $\\deg(v_0) \\ge \\delta(G)$ 且 $\\deg(v_k) \\ge \\delta(G)$，有\n     $$|S| + |T| \\ge 2\\delta(G) > k = |\\{1, 2, \\dots, k\\}|,$$\n     由抽屉原理，$S \\cap T \\ne \\varnothing$。取 $i \\in S \\cap T$，则 $v_0 v_i \\in E(G)$ 且 $v_{i-1} v_k \\in E(G)$，从而\n     $$C = v_0 - v_1 - \\dots - v_{i-1} - v_k - v_{k-1} - \\dots - v_i - v_0$$\n     是一个包含 $P$ 上全部 $k+1$ 个顶点的圈！\n2. 导出矛盾：由于 $|V(C)| = k + 1 \\le 2\\delta(G) < p$，故 $V(G) \\setminus V(C) \\ne \\varnothing$。\n   因为 $G$ 连通，必存在顶点 $w \\notin V(C)$ 与圈 $C$ 上的某个顶点 $v_r$ 相邻（边 $w v_r \\in E(G)$）。从 $w$ 出发经 $v_r$ 沿着圈 $C$ 走完圈上所有 $k+1$ 个顶点，即可得到一条长度为 $k+1$ 的简单路，这与 $P$ 是长度 $k$ 的最长路矛盾！\n因此，必有 $k \\ge 2\\delta(G)$。",
      "note": "这是狄拉克（Dirac）定理证明思想（Pósa/最长路法+旋转构造圈）的经典推广题，也是考试高频压轴证明。"
    },
    {
      "id": "ppt_ch06_20",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第86页6.9习题选解第17题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "完全双图",
        "哈密顿图",
        "充要条件"
      ],
      "question": "证明：$(p,q)$ 完全双图（完全二部图）$K_{m,n}$（$m+n=p \\ge 4$）是哈密顿图的充要条件是 $p$ 为偶数且 $m = n$。",
      "answer": "【证明】设 $K_{m,n}$ 的二部划分为 $(X, Y)$，其中 $|X| = m$，$|Y| = n$，且 $m+n=p \\ge 4$。\n\n($\\Rightarrow$) 必要性：设 $K_{m,n}$ 是哈密顿图，存在哈密顿圈 $C$。由于 $K_{m,n}$ 中所有边都连接 $X$ 与 $Y$，故沿圈 $C$ 行走时，顶点必定在 $X$ 与 $Y$ 之间交替出现，从而圈 $C$ 中属于 $X$ 的顶点数等于属于 $Y$ 的顶点数。又因为 $C$ 包含全图所有顶点，所以 $m = |X| = |Y| = n$，进而 $p = m + n = 2m$ 为偶数。\n\n($\\Leftarrow$) 充分性：设 $p$ 为偶数且 $m = n$（因 $p \\ge 4$，故 $m = n \\ge 2$）。\n记 $X = \\{x_1, x_2, \\dots, x_m\\}$，$Y = \\{y_1, y_2, \\dots, y_m\\}$。因为在完全双图中，任意 $x_i$ 与任意 $y_j$ 之间均有边相连，所以可直接构造出圈\n$$C = x_1 - y_1 - x_2 - y_2 - \\dots - x_m - y_m - x_1.$$\n该圈恰好经过所有 $2m = p$ 个顶点各一次（$m \\ge 2$ 保证边不重且长度 $\\ge 4$），是 $K_{m,n}$ 的哈密顿圈。故 $K_{m,n}$ 是哈密顿图。",
      "note": "注：若 $p=2$ 且 $m=n=1$（即 $K_{1,1}=K_2$），$K_2$ 没有圈，不是哈密顿图，故前提需 $p \\ge 4$（即 $m=n \\ge 2$）。"
    },
    {
      "id": "ppt_ch06_21",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第86页6.9习题选解第18题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "哈密顿圈计数",
        "边不相交哈密顿圈",
        "完全图",
        "构造法"
      ],
      "question": "(1) 完全图 $K_p$（$p \\ge 3$）有多少个不同的哈密顿圈？\n(2) 引伸：$K_p$（当 $p \\ge 3$ 为奇数时）有多少个边不相交的哈密顿圈？请给出构造方法。",
      "answer": "【解答】\n(1) 不同哈密顿圈的个数：$K_p$ 的哈密顿圈对应 $p$ 个顶点的一个圆排列，但无向圈正反两个方向视为同一个圈，故不同哈密顿圈的个数为\n$$\\frac{(p-1)!}{2}.$$\n\n(2) 边不相交的哈密顿圈个数及构造：当 $p = 2k+1$（$k \\ge 1$）为奇数时，$K_p$ 共有 $\\frac{p(p-1)}{2}$ 条边，每个哈密顿圈恰有 $p$ 条边，故至多有 $\\frac{p(p-1)/2}{p} = \\frac{p-1}{2} = k$ 个边不相交的哈密顿圈。下面构造出恰好 $\\frac{p-1}{2}$ 个边不相交的哈密顿圈（从而将 $K_p$ 的边集分解为 $k$ 个哈密顿圈）：\n将 $p-1 = 2k$ 个顶点 $v_0, v_1, \\dots, v_{2k-1}$ 均匀放置在一个正 $2k$-边形的圆周上，将第 $p$ 个顶点 $v_\\infty$ 放在圆心（中心）。\n对于每个 $i \\in \\{0, 1, \\dots, k-1\\}$，构造第 $i$ 个哈密顿圈 $C_i$（通过把基础折线图每次旋转 $\\frac{2\\pi}{2k}$ 角度得到）：\n$$C_i = v_\\infty - v_i - v_{i+1} - v_{i-1} - v_{i+2} - v_{i-2} - \\dots - v_{i+k-1} - v_{i-(k-1)} - v_{i+k} - v_\\infty$$\n（所有下标均对 $2k$ 取模）。\n验证：$C_0$ 恰好包含了从 $v_\\infty$ 到直径两端点 $v_0, v_k$ 的两条辐射边，以及圆周上除了垂直于 $v_0 v_k$ 的弦以外的所有长度（圆周角跨度）各不相同的弦各两条（对称成对）；将 $C_0$ 旋转 $i$ 步得到 $C_i$（$i=0,1,\\dots,k-1$），恰覆盖所有 $2k$ 条半径和所有跨度为 $1, 2, \\dots, k$ 的弦，无任何边重复。故共得到 $\\frac{p-1}{2}$ 个边不相交的哈密顿圈。",
      "note": "若 $p=2k$ 为偶数，每个顶点度为 $2k-1$（奇数），而每个哈密顿圈消耗每个顶点度数 $2$，因此最多只能有 $\\lfloor \\frac{2k-1}{2} \\rfloor = k-1 = \\frac{p-2}{2}$ 个边不相交的哈密顿圈（余下 $k$ 条边构成一个完美匹配）。"
    },
    {
      "id": "ppt_ch06_22",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第87页6.9习题选解第19题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "极端原理",
        "二染色",
        "最大割"
      ],
      "question": "证明：设 $G=(V,E)$ 是一个有限无向图，则可以将 $G$ 的顶点染上黑、白两色之一，使得对于每个黑色顶点，它的邻接点中白色顶点不少于黑色顶点；对于每个白色顶点，它的邻接点中黑色顶点不少于白色顶点。",
      "answer": "【证明】将 $V$ 划分为黑色顶点集 $V_1$ 与白色顶点集 $V_2$（即 $V = V_1 \\cup V_2$，$V_1 \\cap V_2 = \\varnothing$，允许某一部分为空）。\n定义目标函数 $f(V_1, V_2)$ 为两端点异色的边数（即跨过划分 $\\{V_1, V_2\\}$ 的割边总数）：\n$$f(V_1, V_2) = |\\{uv \\in E \\mid u \\in V_1,\\; v \\in V_2\\}|.$$\n由于 $|V|$ 有限，顶点集 $V$ 的二划分方案总数也是有限的，因此必然存在某个划分 $\\{V_1^*, V_2^*\\}$ 使得 $f(V_1^*, V_2^*)$ 达到**最大值**。\n我们验证该划分即满足题目要求（反证法）：\n假设存在某个黑色顶点 $u \\in V_1^*$，它的邻接点中黑色顶点比白色顶点多，即 $|N(u) \\cap V_1^*| > |N(u) \\cap V_2^*|$。\n此时若将顶点 $u$ 改染为白色，得到新划分 $V_1' = V_1^* \\setminus \\{u\\}$，$V_2' = V_2^* \\cup \\{u\\}$。则原本连接 $u$ 与 $V_1^*$ 中点的边变为异色边，原本连接 $u$ 与 $V_2^*$ 中点的边变为同色边，其余边不变，从而\n$$f(V_1', V_2') = f(V_1^*, V_2^*) + |N(u) \\cap V_1^*| - |N(u) \\cap V_2^*| > f(V_1^*, V_2^*),$$\n这与 $f(V_1^*, V_2^*)$ 取最大值矛盾！\n同理，不存在白色顶点 $v \\in V_2^*$ 其邻接点中白色顶点多于黑色顶点。故 $\\{V_1^*, V_2^*\\}$ 所对应的染色方案即为所求。",
      "note": "这是极端原理（构造目标函数取最值，局部调整法）在图论中的绝佳范例，哈工大考研与期末真题高频原型。"
    },
    {
      "id": "ppt_ch06_23",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第6章PPT第88页6.9习题选解第20题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "比赛图",
        "有向路",
        "破圈法",
        "抽屉原理"
      ],
      "question": "设 $p = mn+1$（$m, n \\ge 1$），$D=(V,A)$ 是一个具有 $p$ 个顶点的比赛图。将 $D$ 的弧任意染上红色与黄色之一，试证：$D$ 中有一条长度至少为 $m$ 的由红色弧组成的有向路，或有一条长度至少为 $n$ 的由黄色弧组成的有向路。",
      "answer": "【证明】考虑由 $D$ 中所有红色弧构成的生成子图 $D_R = (V, A_R)$。\n以**最小代价破圈**：取 $A_R$ 的一个极小反馈弧集 $F \\subseteq A_R$，使得去掉 $F$ 后得到的红弧子图 $D'_R = (V, A_R \\setminus F)$ 不含有向圈（为有向无环图），且删去 $F$ 中任意一条弧后剩余弧集仍需保留（即 $F$ 是极小的，将 $F$ 中任意弧 $(x,y)$ 放回 $D'_R$ 都会形成有向圈）。\n由于 $D'_R$ 无圈，对于任意顶点 $v \\in V$，定义 $l(v)$ 为 $D'_R$ 中以 $v$ 为起点的**最长有向路的长度**（弧数）。\n- 若存在某个顶点 $v \\in V$ 使得 $l(v) \\ge m$，则 $D'_R$（从而 $D$）中已存在长度至少为 $m$ 的红色有向路，结论成立；\n- 否则，对一切 $v \\in V$ 均有 $l(v) \\in \\{0, 1, \\dots, m-1\\}$，共有 $m$ 种可能取值。因为 $|V| = mn + 1$，由抽屉原理，必存在某个长度 $k$ 以及至少 $n+1$ 个顶点组成的子集 $S \\subseteq V$，使得 $\\forall v \\in S,\\; l(v) = k$。\n\n下面证明 $S$ 中任意两个不同顶点 $x, y$ 之间在 $D$ 中均无红色弧：\n1. 若 $(x,y) \\in A_R \\setminus F$（即在 $D'_R$ 中），则从 $x$ 经 $(x,y)$ 再接上以 $y$ 为起点的长度为 $k$ 的最长路（因 $D'_R$ 无圈，必不重复经过 $x$），可得从 $x$ 出发长度至少为 $k+1$ 的路，故 $l(x) \\ge k+1 > k = l(x)$，矛盾；\n2. 若 $(x,y) \\in F$，由 $F$ 的极小性，将 $(x,y)$ 放回 $D'_R$ 会形成有向圈，即 $D'_R$ 中必存在一条从 $y$ 到 $x$ 的有向路 $P$（长度 $\\ge 1$）。将 $P$ 与以 $x$ 为起点的最长路拼接（因 $D'_R$ 无圈故无重复顶点），可得 $D'_R$ 中从 $y$ 出发长度至少为 $l(x) + 1 = k+1$ 的有向路，与 $l(y) = k$ 矛盾！\n\n因此，$S$ 中任意两点间在 $D$ 中都没有红色弧。又因为 $D$ 是比赛图，任意两点间必有一条弧，故 $S$ 导出的子图是一个顶点数 $|S| \\ge n+1$ 的**黄色比赛图**。由 Rédei 定理（任何比赛图均存在哈密顿有向路），该黄色比赛图必有一条经过至少 $n+1$ 个顶点的黄色有向路，其长度（弧数）至少为 $n$。",
      "note": "注：利用“极小反馈弧集破圈”结合最长路长度做抽屉原理，是解决有向图染色存在长路问题的通用妙招（Gallai-Roy 定理证明亦同此思路）。"
    },
    {
      "id": "old_2020gt_06",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "exam_old",
      "source_detail": "2020春哈工大《集合论与图论》期末试题 第6题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "简单图",
        "顶点度数",
        "邻接点",
        "反证法"
      ],
      "question": "已知 $9$ 个人 $v_1, v_2, \\dots, v_9$，其中 $v_1$ 和 $2$ 个人握过手，$v_2, v_3, v_4, v_5$ 各和 $3$ 个人握过手，$v_6$ 和 $4$ 个人握过手，$v_7, v_8$ 各和 $5$ 个人握过手，$v_9$ 和 $6$ 个人握过手。证明这 $9$ 个人中一定可以找出 $3$ 个人互相握过手。（6分）",
      "answer": "【参考解答】\n将该问题建模为 $9$ 阶简单无向图 $G = (V, E)$，顶点为 $v_1, \\dots, v_9$，两人握过手则对应顶点间连一条边，各顶点度数为：$d(v_1)=2,\\ d(v_2)=d(v_3)=d(v_4)=d(v_5)=3,\\ d(v_6)=4,\\ d(v_7)=d(v_8)=5,\\ d(v_9)=6$。题目等价于证明 $G$ 中必存在三角形 $K_3$。\n\n用反证法：假设 $G$ 中不存在 $3$ 个人互相握过手（即 $G$ 不含 $K_3$）。\n考察度数最大的顶点 $v_9$（$d(v_9) = 6$），记其邻接点集为 $N(v_9)$，则 $|N(v_9)| = 6$；非邻接点集（不含 $v_9$ 本身）为 $U = V \\setminus (N(v_9) \\cup \\{v_9\\})$，则 $|U| = 9 - 6 - 1 = 2$。\n- 若 $N(v_9)$ 中任意两个顶点之间有边相连，则它们与 $v_9$ 共同构成 $K_3$，矛盾！\n- 故 $N(v_9)$ 为独立集（其中任意两点不相邻）。因此 $N(v_9)$ 中的任意一个顶点 $u$ 至多只能与 $v_9$ 以及 $U$ 中的 $2$ 个顶点相邻，即：\n  $$\\forall u \\in N(v_9),\\quad d(u) \\le 1 + |U| = 1 + 2 = 3.$$\n- 然而，在图 $G$ 除去 $v_9$ 外的其余 $8$ 个顶点中，度数 $\\ge 4$ 的顶点有 $v_6, v_7, v_8$ 共 $3$ 个；而不在 $N(v_9)$ 中的其它顶点只有 $U$ 中的 $2$ 个，故 $\\{v_6, v_7, v_8\\}$ 中至少有 $3 - 2 = 1$ 个顶点必落在 $N(v_9)$ 内，其度数 $\\ge 4 > 3$，与 $\\forall u \\in N(v_9), d(u) \\le 3$ 矛盾！\n因此假设不成立，这 $9$ 个人中一定可以找出 $3$ 个人互相握过手。",
      "note": ""
    },
    {
      "id": "old_2020gt_10",
      "chapter": 6,
      "chapter_name": "第6章 图",
      "source_type": "exam_old",
      "source_detail": "2020春哈工大《集合论与图论》期末试题 第10题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "有向图",
        "强连通",
        "生成闭有向通道"
      ],
      "question": "证明：有向图 $D = (V, A)$ 是强连通的，当且仅当 $D$ 有一条生成闭有向通道（经过所有顶点的闭有向途径）。（6分）",
      "answer": "【参考解答】\n**充分性**（$\\Leftarrow$）：\n设 $D$ 有一条生成闭有向通道 $C$，则 $D$ 中的任意两个顶点 $u, v \\in V$ 均出现在 $C$ 上。从 $C$ 上 $u$ 所在的位置出发，沿着 $C$ 的有向边前行，由于 $C$ 是闭有向通道且包含所有顶点，必可到达 $v$（构成 $u \\to v$ 的有向通路），继而从 $v$ 继续沿 $C$ 前行也必可回到 $u$（构成 $v \\to u$ 的有向通路）。故任意两顶点相互可达，$D$ 是强连通的。\n\n**必要性**（$\\Rightarrow$）：\n设 $D$ 是强连通有向图。若 $|V| = 1$，平凡通道即为生成闭有向通道。若 $|V| = n \\ge 2$，将顶点记为 $v_1, v_2, \\dots, v_n$。\n因为 $D$ 强连通，对每个 $i = 1, 2, \\dots, n-1$，均存在从 $v_i$ 到 $v_{i+1}$ 的有向通路 $P_i$；同时还存在从 $v_n$ 到 $v_1$ 的有向通路 $P_n$。\n将这 $n$ 条有向通路依次首尾相接：\n$$C = P_1 \\cdot P_2 \\cdot \\dots \\cdot P_{n-1} \\cdot P_n,$$\n显然 $C$ 的起点和终点均为 $v_1$，且经过了 $v_1, v_2, \\dots, v_n$ 所有顶点，因此 $C$ 是 $D$ 的一条生成闭有向通道。",
      "note": ""
    },
    {
      "id": "exam_2023a_f09",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》二、填空题第9题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "完全二元树",
        "树高与顶点数"
      ],
      "question": "树高为 $h$ 的完全二元树的顶点数在什么范围？________。",
      "answer": "$2^h \\le p \\le 2^{h+1} - 1$。",
      "note": ""
    },
    {
      "id": "exam_2024sim_f07",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》二、填空题第7题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "二元树",
        "树高与顶点数"
      ],
      "question": "一个高为 $h$ 的二元树至多有________个顶点。",
      "answer": "$2^{h+1} - 1$。",
      "note": ""
    },
    {
      "id": "exam_2024sim_s03",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》三、简答题第3题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "最长路法",
        "正则二元树",
        "数学归纳法",
        "顶点深度"
      ],
      "question": "(1) 在一个有 $n$ 个人的宴会上，每个人至少有 $m$ 个朋友（$2 \\le m \\le n$）。试用最长路法证明：有不少于 $m+1$ 个人，使得他们按某种方法坐在一张圆桌旁，每人的左、右均是他的朋友。\n(2) 设 $T$ 是一个正则 $2$ 元树，它有 $i$ 个内顶点（出度为 $2$），如果 $E$ 为所有内顶点深度之和，$I$ 为所有叶顶点深度之和，试用数学归纳法证明：$I = E + 2i$。",
      "answer": "(1) 【证明】建模成图 $G = (V, E)$，每个人是 $V$ 中的一个顶点，如果两个人是朋友，则在对应顶点间连一条边，于是 $\\delta(G) \\ge m$。问题转化为证明图 $G$ 中存在一个长度至少为 $m+1$ 的圈。\n考查图 $G$ 中的最长路 $v_1 v_2 \\cdots v_{k-1} v_k$，因为 $\\delta(G) \\ge m$，所以 $\\deg(v_1) \\ge m$，且与 $v_1$ 邻接的顶点全部都在最长路 $v_1 v_2 \\cdots v_{k-1} v_k$ 上，按照它们在最长路上出现的顺序依次记为 $v_{i_1}, v_{i_2}, \\dots, v_{i_d}$（$d \\ge m$）。易见 $i_1 = 2$，$i_d \\ge m+1$，则 $v_1 v_2 \\cdots v_{i_d-1} v_{i_d} v_1$ 就是一个长度至少为 $m+1$ 的圈，沿此圈安排座位即满足要求。\n\n(2) 【证明】施归纳于内顶点数 $i$。\n当 $i = 1$ 时，$T$ 有 $1$ 个根（深度 $0$）和 $2$ 个叶子（深度均为 $1$），此时 $E = 0, I = 2 = 0 + 2 \\times 1$，结论成立（$i=0$ 时 $E=0, I=0$ 亦成立）。\n假设内顶点数少于 $i$（$i \\ge 2$）时结论成立，往证内顶点数为 $i$ 时结论成立。去掉 $T$ 的根节点得两个正则二元子树 $T_1$ 和 $T_2$。设 $T_1$ 具有 $i_1$ 个内顶点，内顶点深度和为 $E_1$，叶顶点深度和为 $I_1$；$T_2$ 具有 $i_2$ 个内顶点，内顶点深度和为 $E_2$，叶顶点深度和为 $I_2$。显然 $i = i_1 + i_2 + 1$，且 $i_1 < i, i_2 < i$。\n由正则二元树性质，$T_1$ 有 $i_1 + 1$ 个叶顶点，$T_2$ 有 $i_2 + 1$ 个叶顶点。将 $T_1, T_2$ 挂回根节点下时，每个原有顶点的深度均增加 $1$，根节点深度为 $0$，因此：\n$$E = (E_1 + i_1) + (E_2 + i_2), \\qquad I = (I_1 + i_1 + 1) + (I_2 + i_2 + 1) = I_1 + I_2 + i_1 + i_2 + 2.$$\n由归纳假设 $I_1 = E_1 + 2i_1$，$I_2 = E_2 + 2i_2$，代入得\n$$I = (E_1 + 2i_1) + (E_2 + 2i_2) + i_1 + i_2 + 2 = (E_1 + E_2 + i_1 + i_2) + 2(i_1 + i_2 + 1) = E + 2i.$$\n故结论对一切内顶点数 $i$ 成立。",
      "note": ""
    },
    {
      "id": "exam_2025a_07",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "exam_main",
      "source_detail": "《2025秋离散数学A卷回忆题》第7题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "树的等价刻画",
        "无圈图",
        "生成树"
      ],
      "question": "对一个有 $p \\ge 1$ 个顶点和 $p - 1$ 条边的简单无向图 $G$，证明“$G$ 无圈”与“$G$ 连通”等价。",
      "answer": "【证明】\n$(\\Rightarrow)$ 若 $G$ 无圈，则 $G$ 是森林，它的每个连通分支都是树。设 $G$ 有 $c$ 个连通分支，各分支的顶点数依次为 $n_1, n_2, \\dots, n_c$（满足 $\\sum_{i=1}^c n_i = p$）。由于 $n_i$ 阶树恰有 $n_i - 1$ 条边，故 $G$ 的总边数为\n$$q = \\sum_{i=1}^c (n_i - 1) = p - c.$$\n由题设 $q = p - 1$，得 $p - c = p - 1$，即 $c = 1$，所以 $G$ 连通。\n\n$(\\Leftarrow)$ 若 $G$ 连通，则 $G$ 必存在一棵生成树 $T$。该生成树 $T$ 有 $p$ 个顶点和 $p - 1$ 条边，已经用完了 $G$ 的全部 $p - 1$ 条边，故 $G = T$ 是一棵树，因而必然无圈。",
      "note": ""
    },
    {
      "id": "exam_2025wt_13",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "exam_main",
      "source_detail": "《2025秋问天讲师团模拟试题》二、证明题第7题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "树的度数公式",
        "握手定理"
      ],
      "question": "设树 $T$ 中度数为 $i$ 的顶点个数为 $n_i$，$p$ 为树的阶，显然 $\\sum_{i=1}^k n_i = p$（注：$p \\ge 2$ 时无度为 $0$ 的顶点）。证明：\n$$n_1 = 2 + n_3 + 2n_4 + \\cdots + (k - 2)n_k.$$",
      "answer": "【参考解答】【证明】由树的基本性质，$p$ 阶树 $T$ 的边数为 $q = p - 1$。因 $p \\ge 2$ 且树连通，不存在度为 $0$ 的孤立顶点，故 $\\sum_{i=1}^k n_i = p$（其中 $k = \\Delta(T)$ 为最大度）。\n根据图的握手定理，所有顶点的度数之和等于边数的 $2$ 倍：\n$$\\sum_{i=1}^k i n_i = 2q = 2(p - 1) = 2\\sum_{i=1}^k n_i - 2.$$\n将等式右端的 $2\\sum_{i=1}^k n_i$ 移至左端并合并同类项，得\n$$\\sum_{i=1}^k (i - 2) n_i = -2,$$\n展开即为：\n$$(-1)n_1 + 0 \\cdot n_2 + 1 \\cdot n_3 + 2 n_4 + \\cdots + (k - 2) n_k = -2.$$\n移项整理，即得\n$$n_1 = 2 + n_3 + 2n_4 + \\cdots + (k - 2)n_k.$$",
      "note": ""
    },
    {
      "id": "hw_ch07_01",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "hw_26fall",
      "source_detail": "26秋第7章作业第1题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "树的度序列",
        "数学归纳法",
        "树叶"
      ],
      "question": "$a_1, a_2, \\dots, a_p$ 是正整数，$\\sum_{i=1}^p a_i = 2(p-1)$，$p \\ge 2$，证明：有一棵树 $T=(V,E)$，$|V|=p$，使 $a_1, a_2, \\dots, a_p$ 为 $T$ 的各个顶点的度。",
      "answer": "【证明】采用数学归纳法，施归纳于 $p$。\n\n当 $p=2$ 时，因为 $a_1 + a_2 = 2(2-1) = 2$ 且 $a_1, a_2$ 为正整数，所以 $a_1 = a_2 = 1$，对应一棵有两个顶点的树 $K_2$，结论成立。\n\n假设当顶点数为 $p-1$（$p-1 \\ge 2$）时结论成立。今设 $a_1, a_2, \\dots, a_p$ 为正整数序列，且 $\\sum_{i=1}^p a_i = 2(p-1)$（$p \\ge 3$），往证有一棵 $p$ 个顶点的树 $T$，使其各顶点的度分别为 $a_1, a_2, \\dots, a_p$。\n\n由于 $a_i \\ge 1$ 且平均度为 $\\frac{2(p-1)}{p} = 2 - \\frac{2}{p} < 2$，序列 $a_1, a_2, \\dots, a_p$ 中必至少有一个数为 $1$，不妨设 $a_1 = 1$；又因为 $p \\ge 3$ 时 $\\sum_{i=1}^p a_i = 2p-2 > p$，所以其中必有一个数大于等于 $2$，不妨设 $a_p \\ge 2$。\n\n于是，$a_2, a_3, \\dots, a_{p-1}, a_p - 1$ 是满足\n$$\\sum_{i=2}^{p-1} a_i + (a_p - 1) = 2(p-1) - 1 - 1 = 2((p-1)-1)$$\n的 $p-1$ 个正整数。由归纳假设，存在一棵具有 $p-1$ 个顶点的树 $T'$，其各顶点度数为 $a_2, a_3, \\dots, a_{p-1}, a_p - 1$。在 $T'$ 上增加一个新顶点 $u$，并在 $u$ 与 $T'$ 中对应度为 $a_p - 1$ 的顶点之间连一条边，所得图 $T$ 仍无圈且连通（故为一棵树），且 $T$ 的顶点度序列正好是 $a_1, a_2, \\dots, a_p$。",
      "note": "与23级第7章作业第1题完全一致，也是考研与期末经典证明题。"
    },
    {
      "id": "hw_ch07_02",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "hw_26fall",
      "source_detail": "26秋第7章作业第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "图的直径",
        "补图",
        "最短路"
      ],
      "question": "证明：若 $G$ 的直径大于 $3$，则 $G^c$ 的直径小于 $3$。",
      "answer": "【证明】设 $G=(V,E)$，$G^c=(V, E^c)$。任取 $u, v \\in V$（$u \\neq v$）：\n(1) 如果 $uv \\notin E$，则 $uv \\in E^c$，从而在 $G^c$ 中 $d_{G^c}(u, v) = 1$。\n(2) 如果 $uv \\in E$，则 $uv \\notin E^c$，分两种情况讨论：\n① 若 $G$ 中任意顶点都至少与 $u, v$ 之一相邻，则对 $G$ 中任意两个顶点 $w, w'$，它们到 $\\{u,v\\}$ 的距离至多为 $1$，加上 $uv \\in E$，必有 $d_G(w, w') \\le 3$，这与 $G$ 的直径大于 $3$ 相矛盾。\n② 因此必存在 $w \\in V$，使得 $uw \\notin E$ 且 $vw \\notin E$，从而在 $G^c$ 中有 $uw \\in E^c$ 且 $vw \\in E^c$，即存在路 $uwv$，此时 $d_{G^c}(u, v) = 2$。\n\n综上，在 $G^c$ 中对于任意 $u, v \\in V$ 均有 $d_{G^c}(u, v) \\le 2$，因此 $G^c$ 的直径小于 $3$（至多为 $2$）。",
      "note": "与23级第7章作业第2题完全一致。注意若 $G$ 不连通（直径记为 $\\infty > 3$），则由第6章第2题同理可得 $G^c$ 直径 $\\le 2$，上述证明对不连通图亦适用。"
    },
    {
      "id": "hw_ch07_03",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "hw_26fall",
      "source_detail": "26秋第7章作业第3题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "生成树",
        "连通图",
        "破圈法"
      ],
      "question": "证明：设 $G=(V,E)$ 是连通图，$G$ 的任意一条边必是它的某个生成树的一条边。",
      "answer": "【证明】因为 $G$ 是连通图，所以 $G$ 必有生成树。设 $T$ 是 $G$ 的任意一棵生成树，对任意给定的边 $e = uv \\in E$：\n(1) 如果 $e \\in E(T)$，则结论已成立；\n(2) 如果 $e \\notin E(T)$，则在 $T$ 中加入边 $e$ 所得图 $T + e$ 中恰好存在唯一一个圈 $C$，且该圈必包含边 $e$（同时由于 $|V(C)| \\ge 3$，圈 $C$ 上必存在不同于 $e$ 的其他边）。从 $T + e$ 中去掉圈 $C$ 上一条不同于 $e$ 的边 $e'$，得到新图 $T_1 = T + e - e'$。显然 $T_1$ 仍连通且无圈，并包含 $G$ 的所有顶点，故 $T_1$ 仍是 $G$ 的一棵生成树，且 $e \\in E(T_1)$。\n\n综上，$G$ 的任意一条边必是它的某个生成树的一条边。",
      "note": "23级作业解答PDF中该题留白，本解答取自同源《离散数学基础教程》第7章习题解答第3题。"
    },
    {
      "id": "hw_ch07_04",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "hw_26fall",
      "source_detail": "26秋第7章作业第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "正则偶图",
        "割边",
        "桥",
        "握手定理"
      ],
      "question": "证明：若 $G$ 为 $k \\ge 2$ 的 $k$ 正则偶图，则 $G$ 没有割边。",
      "answer": "【参考解答】采用反证法。假设 $G=(V,E)$ 存在一条割边（桥）$e = uv$，则 $G - e$ 不连通，且 $e$ 所在的连通分支被 $e$ 分裂为两个连通分支，不妨记其中一个包含 $u$ 的连通分支为 $G_1=(V_1, E_1)$（其中 $u \\in V_1, v \\notin V_1$）。\n\n因为 $G$ 是偶图，所以其子图 $G_1$ 也是偶图。设 $V_1$ 的二部划分为 $\\{X_1, Y_1\\}$（$X_1 \\cap Y_1 = \\varnothing$，$E_1$ 中每条边恰好一端在 $X_1$、另一端在 $Y_1$），不妨设 $u \\in X_1$。\n\n在 $G_1$ 中，顶点 $u$ 的度为 $k-1$，而 $V_1 \\setminus \\{u\\}$ 中所有顶点的度均为 $k$。分别从 $X_1$ 和 $Y_1$ 两侧统计 $G_1$ 的边数 $|E_1|$：\n$$|E_1| = \\sum_{x \\in X_1} \\deg_{G_1}(x) = k|X_1| - 1,$$\n$$|E_1| = \\sum_{y \\in Y_1} \\deg_{G_1}(y) = k|Y_1|.$$\n由此可得\n$$k|X_1| - 1 = k|Y_1| \\implies k(|X_1| - |Y_1|) = 1.$$\n但已知 $k \\ge 2$ 为整数，$|X_1| - |Y_1|$ 亦为整数，不可能有 $k(|X_1| - |Y_1|) = 1$，矛盾！\n因此，$G$ 没有割边。",
      "note": "26秋新增题，利用偶图两部分度数和相等结合模 $k$ 余数矛盾即可一步证出。"
    },
    {
      "id": "hw_ch07_05",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "hw_26fall",
      "source_detail": "26秋第7章作业第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "正则2元树",
        "内顶点",
        "叶顶点深度",
        "路径长度"
      ],
      "question": "设 $T$ 是一个正则 $2$ 元树，它有 $i$ 个内顶点（出度为 $2$），如果 $E$ 为所有内顶点深度之和，$I$ 为所有叶顶点深度之和，证明：$I = E + 2i$。",
      "answer": "【证法一（边贡献/子树法）】在正则 $2$ 元树 $T$ 中，内顶点数为 $i$，则叶顶点数必为 $i+1$，总顶点数为 $2i+1$，从而边（弧）的总条数为 $2i$。\n\n考虑 $T$ 中的任意一条有向边 $(u, v)$：对所有顶点求深度之和时，经过 $(u, v)$ 的次数恰好等于以 $v$ 为根的子树中的顶点数。由于任何非空正则 $2$ 元子树中，叶顶点数总比内顶点数恰好多 $1$，故这条边 $(u, v)$ 在 $I$（叶顶点深度之和）中的贡献次数比在 $E$（内顶点深度之和）中的贡献次数恰好大 $1$。对 $T$ 的全部 $2i$ 条边求和，即得\n$$I = E + 2i.$$\n\n【证法二（数学归纳法）】施归纳于内顶点数 $i$。\n- 当 $i=1$ 时，根为内顶点（深度 $0$），有两个叶顶点（深度均为 $1$），故 $E=0$，$I=1+1=2 = 0 + 2\\times 1$，结论成立。\n- 假设内顶点数小于 $i$（$i \\ge 2$）时结论成立，往证内顶点数为 $i$ 时结论成立。去掉 $T$ 的根节点后得到左右两棵正则 $2$ 元子树 $T_1$ 和 $T_2$（若有某子树为单叶节点，可视为其有 $0$ 个内顶点、$1$ 个叶顶点，此时 $I_k=0=E_k+2\\cdot 0$ 亦成立）。设 $T_1$ 有 $i_1$ 个内顶点，内、叶顶点深度和分别为 $E_1, I_1$；$T_2$ 有 $i_2$ 个内顶点，内、叶顶点深度和分别为 $E_2, I_2$。显然 $i_1 + i_2 = i - 1$ 且 $i_1, i_2 < i$。由归纳假设，$I_1 = E_1 + 2i_1$，$I_2 = E_2 + 2i_2$。\n由于 $T_1, T_2$ 中每个顶点在 $T$ 中的深度均比在各自子树中的深度增加 $1$，而 $T_1$ 有 $i_1$ 个内顶点、$i_1+1$ 个叶顶点，$T_2$ 有 $i_2$ 个内顶点、$i_2+1$ 个叶顶点，根结点深度为 $0$，因此\n$$E = (E_1 + i_1) + (E_2 + i_2) + 0 = E_1 + E_2 + i_1 + i_2,$$\n$$I = (I_1 + i_1 + 1) + (I_2 + i_2 + 1) = I_1 + I_2 + i_1 + i_2 + 2.$$\n将归纳假设代入，得\n$$I = (E_1 + 2i_1) + (E_2 + 2i_2) + i_1 + i_2 + 2 = (E_1 + E_2 + i_1 + i_2) + 2(i_1 + i_2 + 1) = E + 2i.$$",
      "note": "26秋原文“所叶顶点”为“所有叶顶点”之笔误。注意归纳法中需涵盖子树退化为单个叶子（$i_k=0$）的边界情形。"
    },
    {
      "id": "tbex_ch07_01",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.1.1节 例7.1",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "树的性质",
        "叶子",
        "最长路"
      ],
      "question": "证明：一个非平凡树至少有两个叶子。",
      "answer": "【证明】设 $T=(V,E)$ 是非平凡树，因为 $|V| \\ge 2$ 且连通，故 $T$ 中存在一条最长路 $P = v_1 v_2 \\cdots v_k$（$k \\ge 2$）。考虑最长路 $P$ 的两个端点 $v_1$ 和 $v_k$。\n若 $v_1$ 不是叶子，因为 $T$ 连通且非平凡，所以 $\\deg(v_1) \\ge 2$，即除了边 $v_1 v_2$ 外，还存在另一条与 $v_1$ 关联的边 $v_1 w$（$w \\ne v_2$）。若 $w$ 不在路 $P$ 上，则 $w v_1 v_2 \\cdots v_k$ 是比 $P$ 更长的路，与 $P$ 为最长路矛盾；若 $w$ 在路 $P$ 上（即 $w = v_j, 3 \\le j \\le k$），则 $v_1 v_2 \\cdots v_j v_1$ 构成圈，与树无圈矛盾。因此 $v_1$ 必为叶子。同理可证 $v_k$ 也是叶子。又 $v_1 \\ne v_k$，故非平凡树至少有两个叶子。",
      "note": "极值法（取最长路端点）是证明树与图论存在性命题的核心技巧。"
    },
    {
      "id": "tbex_ch07_02",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.1.1节 例7.2",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "树的性质",
        "双图",
        "2-顶点着色"
      ],
      "question": "证明：非平凡树 $T$ 是双图。",
      "answer": "【证明】\n方法一（利用双图的奇圈判别定理）：根据定理 6.16，图 $G$ 是双图的充要条件为“如果 $C$ 是 $G$ 的圈，则 $C$ 的长度是偶数”。因为树 $T$ 中没有圈，所以蕴涵命题“如果 $C$ 是 $T$ 的圈，则 $C$ 的长度是偶数”前件为假，从而命题永真，因此树 $T$ 是双图。\n\n方法二（染色法）：根据定理 7.3，树的中心 $C(T)$ 或者是一个顶点，或者是两个邻接的顶点。从树的中心开始染色：如果树的中心是一个顶点，则将其染为红色；如果树的中心是两个顶点，则将它们中的一个染为红色，另一个染为蓝色。然后按照如下规则逐层为树的其他顶点染色：如果顶点 $u$ 和 $v$ 邻接，且 $u$ 已经染了红色或蓝色中的一种颜色，则将 $v$ 染为红色或蓝色中的另一种颜色。这样逐层进行（由于树无圈，每个顶点从中心出发只有唯一一条路，不会产生颜色冲突），可以得到树的一种 2-顶点着色，对应着顶点集的一个 2-划分，每条边的两个端点都在不同的划分块中，所以 $T$ 是双图。",
      "note": "两种证法均常在简答或证明题中考察，方法一利用空真命题简洁优雅，方法二可推广至树上 BFS 分层染色。"
    },
    {
      "id": "tbex_ch07_03",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.1.3节 例7.5",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "树的中心",
        "偏心率",
        "半径与直径"
      ],
      "question": "（见原书图 7.3）设 $6$ 阶树 $T_2$ 为双星图：中心边为 $uv$，顶点 $u$ 另邻接两个叶子 $u_1, u_2$，顶点 $v$ 另邻接两个叶子 $v_1, v_2$。求 $T_2$ 各顶点的偏心率 $e(x)$、半径 $r(T_2)$、直径 $d(T_2)$ 及中心 $C(T_2)$。",
      "answer": "【解】\n1. 各顶点的偏心率：\n- 对 $u$：到 $u_1, u_2, v$ 的距离为 $1$，到 $v_1, v_2$ 的距离为 $2$，故 $e(u) = 2$；\n- 对 $v$：到 $v_1, v_2, u$ 的距离为 $1$，到 $u_1, u_2$ 的距离为 $2$，故 $e(v) = 2$；\n- 对四个叶子 $u_1, u_2, v_1, v_2$：到另一侧叶子的最长距离为 $3$（如 $d(u_1, v_1) = 3$），故 $e(u_1)=e(u_2)=e(v_1)=e(v_2)=3$。\n2. 半径、直径与中心：\n- $r(T_2) = \\min_{x \\in V} \\{e(x)\\} = 2$；\n- $d(T_2) = \\max_{x \\in V} \\{e(x)\\} = 3$；\n- $C(T_2) = \\{u, v\\}$（树 $T_2$ 的中心由两个邻接的顶点组成）。",
      "note": "原书例 7.5 印刷时误将 $T_2$ 印作 $T_1$；树的中心要么是 $1$ 个顶点（最长路长为偶数），要么是 $2$ 个邻接顶点（最长路长为奇数）。"
    },
    {
      "id": "tbex_ch07_04",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.1.3节 例7.6",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "树的性质",
        "握手定理",
        "叶子计数"
      ],
      "question": "设 $T=(V,E)$ 是树，$|E|=12$，顶点的度分别为 $1, 2$ 或 $5$，$T$ 恰有 $3$ 个顶点的度为 $2$，试问：$T$ 有多少叶子？",
      "answer": "【解】设 $T$ 有 $x$ 个叶子（度为 $1$ 的顶点）。因为 $T$ 是树且 $|E|=12$，由定理 7.1 知顶点数 $|V| = |E| + 1 = 13$。又已知度为 $2$ 的顶点有 $3$ 个，其余顶点度均为 $5$，故度为 $5$ 的顶点有 $13 - 3 - x = 10 - x$ 个。\n由握手定理（定理 6.1），所有顶点度之和等于边数的 $2$ 倍：\n$$1 \\times x + 2 \\times 3 + 5 \\times (13 - 3 - x) = 2 \\times 12$$\n化简得 $x + 6 + 50 - 5x = 24$，即 $4x = 32$，解得 $x = 8$。\n因此，$T$ 有 $8$ 个叶子。",
      "note": "高频基础计算题，核心公式：$p = q + 1$ 与 $\\sum \\deg(v) = 2q$。"
    },
    {
      "id": "tbex_ch07_05",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.1.3节 例7.7",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "树的性质",
        "度序列",
        "握手定理"
      ],
      "question": "设 $T=(V,E)$ 是树（设 $k = \\Delta(T) \\ge 1$），$T$ 中度为 $i$ 的顶点个数为 $n_i$，且 $\\sum_{i=1}^k n_i = p$，证明：\n$$n_1 = 2 + n_3 + 2n_4 + 3n_5 + \\cdots + (k-2)n_k$$",
      "answer": "【证明】因为 $\\sum_{i=1}^k n_i = p$ 且 $T$ 是树，所以边数 $q = p - 1 = \\left(\\sum_{i=1}^k n_i\\right) - 1$。\n由握手定理（定理 6.1）可知，所有顶点的度数之和等于 $2q$，即：\n$$\\sum_{i=1}^k i \\cdot n_i = 2q = \\left(\\sum_{i=1}^k 2 \\cdot n_i\\right) - 2$$\n移项整理得：\n$$\\sum_{i=1}^k (i - 2)n_i = -2$$\n展开左端，注意 $i=2$ 时系数 $(2-2)=0$：\n$$-n_1 + 0 \\cdot n_2 + n_3 + 2n_4 + 3n_5 + \\cdots + (k-2)n_k = -2$$\n移项即得：\n$$n_1 = 2 + n_3 + 2n_4 + 3n_5 + \\cdots + (k-2)n_k$$",
      "note": "该恒等式是解决已知非叶顶点度数求叶子数（如例 7.6、例 7.20）的通用结论。"
    },
    {
      "id": "tbex_ch07_06",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.2.1节 例7.8",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "生成树",
        "基本圈",
        "连通图"
      ],
      "question": "设 $G=(V,E)$ 是一个 $(p,q)$ 连通图，试问：\n(1) $G$ 中至少有多少个圈？\n(2) 如果 $p=q$，则 $G$ 中有多少个圈？",
      "answer": "【解】\n(1) 因为 $G$ 是连通图，所以 $G$ 存在生成树 $T$，生成树 $T$ 共有 $p-1$ 条边。$G$ 中不在 $T$ 上的边（弦）共有 $q - (p - 1) = q - p + 1$ 条。每将其中一条弦加入生成树 $T$，根据定理 7.1(5) 都会产生一个唯一的新圈（基本圈），且这些圈互不相同（各自包含不同的弦）。因此，$G$ 中至少有 $q - p + 1$ 个圈。\n(2) 如果 $p = q$，由(1)知 $G$ 中至少有 $q - p + 1 = 1$ 个圈。另一方面，任意去掉该圈上的一条边得到图 $G_1$，$G_1$ 仍连通且边数为 $p - 1$，故 $G_1$ 是一棵树（无圈）；若 $G$ 中还有另一个圈，由于两圈至少有一条不同边，去掉原圈上的一条非公共边后 $G_1$ 仍含圈，矛盾。因此，当 $p = q$ 时，$G$ 中恰好只有 $1$ 个圈（单圈图）。",
      "note": "注意当 $q - p + 1 \\ge 2$ 时，不同的基本圈对称差可能生成更多圈，故(1)只能说“至少有 $q-p+1$ 个圈”，而(2)中单圈图恰好只有 $1$ 个圈。"
    },
    {
      "id": "tbex_ch07_07",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.2.3节 例7.9",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "最小生成树",
        "Kruskal算法"
      ],
      "question": "（见原书图 7.7）设带权连通图 $G$ 为立方体图 $Q_3$，外圈四个顶点顺次为 $v_1, v_2, v_3, v_4$，内圈四个对应顶点顺次为 $u_1, u_2, u_3, u_4$，共 $12$ 条边，各边权值如下：\n- 外圈边：$w(v_1 v_2)=4, w(v_2 v_3)=6, w(v_3 v_4)=10, w(v_4 v_1)=12$；\n- 内圈边：$w(u_1 u_2)=1, w(u_2 u_3)=5, w(u_3 u_4)=8, w(u_4 u_1)=11$；\n- 连杆边：$w(v_1 u_1)=2, w(v_2 u_2)=3, w(v_3 u_3)=7, w(v_4 u_4)=9$。\n试用 Kruskal 算法求 $G$ 的一棵最小生成树及总权值。",
      "answer": "【解】将 $G$ 的所有边按权值从小到大排序为：$1(u_1 u_2), 2(v_1 u_1), 3(v_2 u_2), 4(v_1 v_2), 5(u_2 u_3), 6(v_2 v_3), 7(v_3 u_3), 8(u_3 u_4), 9(v_4 u_4), 10(v_3 v_4), 11(u_4 u_1), 12(v_4 v_1)$。\n使用 Kruskal 算法避圈选边（共需选 $8-1=7$ 条边）：\n1. 选权值为 $1$ 的边 $u_1 u_2$；\n2. 选权值为 $2$ 的边 $v_1 u_1$；\n3. 选权值为 $3$ 的边 $v_2 u_2$；\n4. 考察权值为 $4$ 的边 $v_1 v_2$：与已选边形成圈 $v_1 u_1 u_2 v_2 v_1$，跳过；\n5. 选权值为 $5$ 的边 $u_2 u_3$；\n6. 选权值为 $6$ 的边 $v_2 v_3$；\n7. 考察权值为 $7$ 的边 $v_3 u_3$：与已选边形成圈 $v_2 u_2 u_3 v_3 v_2$，跳过；\n8. 选权值为 $8$ 的边 $u_3 u_4$；\n9. 选权值为 $9$ 的边 $v_4 u_4$。\n至此已选出 $7$ 条边（权值分别为 $1, 2, 3, 5, 6, 8, 9$），构成最小生成树，总权值为 $1+2+3+5+6+8+9 = 34$。",
      "note": "Kruskal 算法时间复杂度为 $O(q \\log q)$，适合稀疏图。"
    },
    {
      "id": "tbex_ch07_08",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.2.3节 例7.10",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "最小生成树",
        "Prim算法"
      ],
      "question": "（见原书图 7.8）设带权连通图 $G$ 有 $5$ 个顶点 $v_1, v_2, v_3, v_4, v_5$，各边权值为：$w(v_1 v_2)=2, w(v_1 v_3)=5, w(v_1 v_4)=5, w(v_2 v_3)=4, w(v_2 v_4)=7, w(v_2 v_5)=6, w(v_3 v_4)=1, w(v_3 v_5)=4, w(v_4 v_5)=3$。试用 Prim 算法从顶点 $v_1$ 出发求 $G$ 的最小生成树及总权值。",
      "answer": "【解】从顶点 $v_1$ 出发，设已加入生成树的顶点集合为 $U$，边集合为 $E_T$：\n1. 初始 $U = \\{v_1\\}, E_T = \\varnothing$；\n2. 在与 $v_1$ 关联的边中，权最小的是 $v_1 v_2$（权为 $2$），选入 $v_1 v_2$，得 $U = \\{v_1, v_2\\}$；\n3. 在连接 $U$ 与 $V \\setminus U$ 的边（$v_1 v_3(5), v_1 v_4(5), v_2 v_3(4), v_2 v_4(7), v_2 v_5(6)$）中，权最小的是 $v_2 v_3$（权为 $4$），选入 $v_2 v_3$，得 $U = \\{v_1, v_2, v_3\\}$；\n4. 在连接 $U$ 与 $V \\setminus U$ 的边（$v_1 v_4(5), v_2 v_4(7), v_2 v_5(6), v_3 v_4(1), v_3 v_5(4)$）中，权最小的是 $v_3 v_4$（权为 $1$），选入 $v_3 v_4$，得 $U = \\{v_1, v_2, v_3, v_4\\}$；\n5. 在连接 $U$ 与 $V \\setminus U = \\{v_5\\}$ 的边（$v_2 v_5(6), v_3 v_5(4), v_4 v_5(3)$）中，权最小的是 $v_4 v_5$（权为 $3$），选入 $v_4 v_5$，得 $U = V$。\n最终形成的最小生成树边集为 $\\{v_1 v_2, v_2 v_3, v_3 v_4, v_4 v_5\\}$，总权值为 $2 + 4 + 1 + 3 = 10$。",
      "note": "使用邻接矩阵表示时，Prim 算法时间复杂度为 $O(p^2)$，适合稠密图。"
    },
    {
      "id": "tbex_ch07_09",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.2.3节 例7.11",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "最小生成树",
        "管梅谷破圈法"
      ],
      "question": "（见原书图 7.9）设带权轮图 $G = W_6$ 有中心顶点 $u_0$ 和外圈顺次排列的 $6$ 个顶点 $u_1, u_2, u_3, u_4, u_5, u_6$（其中 $u_1$ 为左上角，$u_2$ 为右上角，$u_3$ 为右，$u_4$ 为右下，$u_5$ 为左下，$u_6$ 为左）。外圈边权值为：$w(u_1 u_2)=9, w(u_2 u_3)=2, w(u_3 u_4)=3, w(u_4 u_5)=1, w(u_5 u_6)=10, w(u_6 u_1)=6$；轮辐边权值为：$w(u_0 u_1)=6, w(u_0 u_2)=3, w(u_0 u_3)=2, w(u_0 u_4)=4, w(u_0 u_5)=3, w(u_0 u_6)=7$。试用管梅谷破圈法求 $G$ 的最小生成树及总权值。",
      "answer": "【解】每次任取图中的一个圈，删去该圈中权值最大的一条边，直至无圈：\n1. 取圈 $u_0 u_5 u_6 u_0$（边权 $3, 10, 7$），去掉最大边 $u_5 u_6$（权 $10$）；\n2. 取圈 $u_0 u_1 u_2 u_0$（边权 $6, 9, 3$），去掉最大边 $u_1 u_2$（权 $9$）；\n3. 取圈 $u_0 u_1 u_6 u_0$（边权 $6, 6, 7$），去掉最大边 $u_0 u_6$（权 $7$）；\n4. 取圈 $u_0 u_3 u_4 u_0$（边权 $2, 3, 4$），去掉最大边 $u_0 u_4$（权 $4$）；\n5. 取圈 $u_0 u_2 u_3 u_0$（边权 $3, 2, 2$），去掉最大边 $u_0 u_2$（权 $3$）；\n6. 取仅剩的圈 $u_0 u_3 u_4 u_5 u_0$（边权 $2, 3, 1, 3$），权最大边为 $u_3 u_4$ 与 $u_0 u_5$（均为 $3$），任去其一，例如去掉 $u_0 u_5$（权 $3$）。\n此时图中已无圈，剩下的 $6$ 条边为 $\\{u_6 u_1(6), u_1 u_0(6), u_0 u_3(2), u_2 u_3(2), u_3 u_4(3), u_4 u_5(1)\\}$，即得最小生成树（见原书图 7.9(b)），总权值为 $6+6+2+2+3+1 = 20$。",
      "note": "管梅谷破圈法时间复杂度为 $O(p^3)$；若圈中最大权边不唯一，删去任意一条仍可得最小生成树。"
    },
    {
      "id": "tbex_ch07_10",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.2.3节 例7.12",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "最小生成树",
        "Sollin算法"
      ],
      "question": "（见原书图 7.10）设带权连通图 $G$ 有 $5$ 个顶点 $v_1, v_2, v_3, v_4, v_5$，各边权值为：$w(v_1 v_2)=8, w(v_1 v_3)=5, w(v_2 v_3)=9, w(v_2 v_4)=11, w(v_3 v_4)=15, w(v_3 v_5)=10, w(v_4 v_5)=7$。试用 Sollin 算法求 $G$ 的最小生成树及总权值。",
      "answer": "【解】\n1. 初始化森林 $S$ 包含 $5$ 棵单顶点树：$\\{v_1\\}, \\{v_2\\}, \\{v_3\\}, \\{v_4\\}, \\{v_5\\}$；\n2. 第一轮合并：森林中每棵树同时选择连向其他树的最小权值邻边：\n   - $v_1$ 选 $v_1 v_3(5)$；$v_2$ 选 $v_1 v_2(8)$；$v_3$ 选 $v_1 v_3(5)$；\n   - $v_4$ 选 $v_4 v_5(7)$；$v_5$ 选 $v_4 v_5(7)$。\n   将所选边加入 $E_1$，得到两棵树 $T_1 = \\{v_1, v_2, v_3\\}$（含边 $v_1 v_2, v_1 v_3$）和 $T_2 = \\{v_4, v_5\\}$（含边 $v_4 v_5$）；\n3. 第二轮合并：连接 $T_1$ 与 $T_2$ 的边有 $v_2 v_4(11), v_3 v_4(15), v_3 v_5(10)$，最小权边均为 $v_3 v_5(10)$，两棵树均选择 $v_3 v_5$，合并成一棵生成树。\n最终得到的最小生成树边集为 $\\{v_1 v_3, v_1 v_2, v_4 v_5, v_3 v_5\\}$，总权值为 $5 + 8 + 7 + 10 = 30$。",
      "note": "Sollin 算法是 Kruskal 与 Prim 算法的综合，适宜于并行计算。"
    },
    {
      "id": "tbex_ch07_11",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.3.1节 例7.14",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "有根树",
        "正则二元树",
        "叶数与内顶点数"
      ],
      "question": "设 $D=(V,A)$ 是一棵有根树，每个顶点的出度不是 $0$ 就是 $2$。求顶点数 $p$、弧数 $q$、叶数 $n$ 及内顶点数之间的数量关系。",
      "answer": "【解】\n1. 因为有根树忽略弧方向后是无向树，所以顶点数 $p$ 与弧数 $q$ 满足：$p = q + 1$（或 $q = p - 1$）；\n2. 叶子即出度为 $0$ 的顶点，其余顶点均为内顶点（出度为 $2$），故内顶点数 $= p - n$；\n3. 由有向图的出度总和等于入度总和（且等于弧数 $q$），每个内顶点出度为 $2$，每个叶顶点出度为 $0$，得：\n$$2(p - n) = q = p - 1$$\n4. 由上式解出顶点数 $p$、弧数 $q$ 与叶数 $n$ 的关系：\n$$p = 2n - 1, \\quad q = 2(n - 1)$$\n5. 反解叶数 $n$ 与内顶点数：\n$$n = \\frac{p+1}{2} = \\frac{q+2}{2}$$\n$$\\text{内顶点数} = p - n = (2n - 1) - n = n - 1 = \\frac{p-1}{2} = p - \\frac{q+2}{2}$$",
      "note": "这是正则二元有根树（严格二叉树）最核心的计数关系，可直接推广到正则 $m$ 元树（定理 7.8 与推论 7.2）。"
    },
    {
      "id": "tbex_ch07_12",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.4.1节 例7.16",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "割点",
        "桥",
        "连通分支"
      ],
      "question": "（见原书图 7.12）设连通图 $G$ 由一个 $5$ 阶完全图 $K_5$（含顶点 $u$）和一个 $4$ 阶完全图 $K_4$（含顶点 $v$）通过连接 $u$ 和 $v$ 的单条边 $uv$ 构成。指出图 $G$ 的所有割点和桥。",
      "answer": "【解】\n- 去掉顶点 $u$ 后，原 $K_5$ 中其余 $4$ 个顶点与右侧的 $K_4$ 不再连通，即 $w(G - u) = 2 > 1 = w(G)$；去掉顶点 $v$ 后，原 $K_4$ 中其余 $3$ 个顶点与左侧的 $K_5$ 不再连通，即 $w(G - v) = 2 > 1 = w(G)$；去掉 $G$ 的其余任意顶点，剩下的图仍然连通。故 $u$ 和 $v$ 均为 $G$ 的割点（且仅有这两个割点）。\n- 去掉边 $uv$ 后，$G - uv$ 恰好分裂为 $K_5$ 与 $K_4$ 两个连通分支，即 $w(G - uv) = 2 > 1 = w(G)$；去掉 $K_5$ 或 $K_4$ 内的任意一条边，均在某个圈上，图仍连通。故边 $uv$ 是 $G$ 的唯一一座桥。",
      "note": "桥的端点不一定是割点（如树的叶子），但若桥的端点度 $\\ge 2$，则一定是割点；有割点或有桥的图一定不是哈密顿图。"
    },
    {
      "id": "tbex_ch07_13",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.4.3节 例7.17",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "割集",
        "最小割集",
        "边割"
      ],
      "question": "（见原书图 7.13）设连通图 $G$ 有 $4$ 个顶点（上 $v_1$、左 $v_2$、右 $v_3$、下 $v_4$）和 $6$ 条边：$a = v_1 v_2, b = v_1 v_3, d = v_2 v_4, e = v_1 v_4$，以及连接 $v_3$ 与 $v_4$ 的两条平行边 $c, f$。试验证 $S_1 = \\{a, b, e\\}$ 和 $S_2 = \\{a, c, e, f\\}$ 是否为 $G$ 的割集，并求 $G$ 的最小割集边数。",
      "answer": "【解】\n- 对于 $S_1 = \\{a, b, e\\}$：$G - S_1$ 将 $v_1$ 与 $\\{v_2, v_3, v_4\\}$ 分离，连通分支数 $w(G - S_1) = 2 > 1 = w(G)$；且去掉 $S_1$ 的任意非空真子集 $T$ 后，$v_1$ 至少仍通过 $S_1 \\setminus T$ 中的一条边与其余顶点连通，故 $w(G - T) = 1 = w(G)$。因此 $S_1$ 是 $G$ 的割集，且 $|S_1| = 3$。\n- 对于 $S_2 = \\{a, c, e, f\\}$：$G - S_2$ 仅剩边 $b$ 和 $d$，将图分为 $\\{v_1, v_3\\}$ 与 $\\{v_2, v_4\\}$ 两个连通分支，故 $w(G - S_2) = 2 > 1$；而 $a, c, e, f$ 每条边都连接这两个分支，故对任意 $\\varnothing \\ne T \\subsetneq S_2$，至少有一条边仍连接两个分支，从而 $w(G - T) = 1$。因此 $S_2$ 也是 $G$ 的割集，且 $|S_2| = 4$。\n- 因为 $G$ 中各顶点最小度为 $\\delta(G) = \\deg(v_2) = 2$（关联边 $\\{a, d\\}$），且 $\\{a, d\\}$ 构成一个割集（$w(G - \\{a,d\\})=2$，去掉单边 $a$ 或 $d$ 仍连通），而 $G$ 没有桥（无 $1$-割集），所以 $G$ 的最小割集边数为 $2$（例如 $\\{a, d\\}$ 或 $\\{b, e, c, f\\}$ 中不含桥的最小边割，最小为 $\\{a, d\\}$）。",
      "note": "注意原书将第二个割集也印刷为 $S_1 = \\{a, c, e, f\\}$（应为 $S_2$）。同一图的两个割集基数不必相等，但所有割集中边数最少者称为最小割集（最小割）。"
    },
    {
      "id": "tbex_ch07_14",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.5节 习题选解 例7.18",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "树的度序列",
        "数学归纳法",
        "树的性质"
      ],
      "question": "设 $a_1, a_2, \\cdots, a_p$ 是正整数，$\\sum_{i=1}^p a_i = 2(p-1)$，$p \\ge 2$，证明：有一棵树 $T=(V,E)$，$|V|=p$，使 $a_1, a_2, \\cdots, a_p$ 为 $T$ 的各顶点的度。",
      "answer": "【证明】采用数学归纳法，施归纳于 $p$。\n1. 当 $p = 2$ 时，因为 $a_1 + a_2 = 2(2-1) = 2$ 且 $a_1, a_2$ 为正整数，所以 $a_1 = a_2 = 1$，对应一棵两个顶点的树 $K_2$，因此 $p=2$ 时结论成立。\n2. 归纳假设：假设对正整数序列 $a_1, a_2, \\cdots, a_{p-1}$ 满足 $\\sum_{i=1}^{p-1} a_i = 2(p-2)$ 时，存在 $p-1$ 阶树使得 $a_1, a_2, \\cdots, a_{p-1}$ 为其度序列。\n3. 现设 $a_1, a_2, \\cdots, a_p$ 为正整数序列，且 $\\sum_{i=1}^p a_i = 2(p-1)$（$p \\ge 3$）。易见 $a_1, a_2, \\cdots, a_p$ 中必有一个数为 $1$（否则和 $\\ge 2p > 2p-2$），不妨设 $a_1 = 1$；又必有一个数大于或等于 $2$（否则和 $= p < 2p-2$），不妨设 $a_p \\ge 2$。\n于是 $a_2, a_3, \\cdots, a_p - 1$ 是 $p-1$ 个正整数，且其和为\n$$(a_2 + \\cdots + a_{p-1}) + (a_p - 1) = 2(p-1) - a_1 - 1 = 2(p-1) - 2 = 2((p-1)-1)$$\n由归纳假设存在一棵 $p-1$ 阶树 $T'$，其度序列为 $a_2, a_3, \\cdots, a_p - 1$。将 $T'$ 增加一个新顶点 $u$，并将 $u$ 与 $T'$ 中对应度为 $a_p - 1$ 的顶点之间连一条边得树 $T$，则 $T$ 是 $p$ 阶树，且其顶点度序列正好是 $a_1, a_2, \\cdots, a_p$。",
      "note": "该定理与握手定理共同构成正整数序列成为非平凡树度序列的充要条件。"
    },
    {
      "id": "tbex_ch07_15",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.5节 习题选解 例7.19",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "图论建模",
        "生成树",
        "直径与最长路"
      ],
      "question": "某镇居民有 $1000$ 人，每天他们中的每一个人把昨天听到的消息告诉认识的人。已知任何消息，只要镇上有人知道，都会经这种方式逐渐地为全镇人所知道。证明：可选出 $90$ 名代表，使得只要同时向他们传达某一消息，经过 $10$ 天后，就会为全镇居民所知道。",
      "answer": "【证明】首先利用图来建模，用 $1000$ 个顶点表示 $1000$ 名居民；如果两个人互相认识，则在相应两个顶点间加一条边，否则两顶点间无边。\n因为“如果任何消息只要镇上有人知道，都会经这种方式逐渐地为全镇人所知道”，所以所建的图是连通的，于是有生成树 $T$。将树 $T$ 的最长路记为 $v_1 v_2 v_3 \\cdots v_k$。\n若 $k > 10$（即最长路至少有 $11$ 个顶点），取 $v_{11}$ 作为一个居民代表，并去掉边 $v_{11} v_{12}$，则 $T$ 被分为两棵树。左边的树中每个顶点到 $v_{11}$ 的距离 $\\le 10 = d(v_1, v_{11})$（否则若左边存在某顶点 $u$ 满足 $d(u, v_{11}) > 10$，则由 $u$ 到 $v_{11}$ 的路加上 $v_{11} v_{12} \\cdots v_k$ 比 $v_1 v_2 \\cdots v_k$ 更长，矛盾），因此任何消息通知 $v_{11}$ 后，左边这一片居民（至少包含 $v_1, v_2, \\cdots, v_{11}$ 共 $11$ 人）在 $10$ 天内便会全都知道。\n对右边的树采取同样的方法处理，只要剩余树的直径 $\\ge 10$ 就重复上述分割过程，依次产生出代表 $v_{11}^{(1)}, v_{11}^{(2)}, \\cdots, v_{11}^{(m)}$。最坏情况下选出 $89$ 个代表 $v_{11}^{(1)}, v_{11}^{(2)}, \\cdots, v_{11}^{(89)}$，每个代表至少能在 $10$ 天内通知 $11$ 个人（包括他本人），所以这 $89$ 个代表负责把消息通知至少 $89 \\times 11 = 979$ 个人。余下的至多 $1000 - 979 = 21$ 个人组成的子树，其顶点数 $\\le 21$，直径 $\\le 20$，取该子树最长路的中点作为第 $90$ 个代表 $v_{11}^{(90)}$，其到该子树中任一顶点的距离均 $\\le 10$，故 $10$ 天内必能通知余下所有人（若中途剩余树直径已小于 $20$，则更早只需取中点即可完成覆盖，所需代表数 $\\le 90$）。综上，最多选出 $90$ 名代表即可在 $10$ 天后使全镇人知道该消息。",
      "note": "原书书写为“组成的树的直径 $\\le 21$”，严格来说 $21$ 个顶点的树最大直径为 $20$，其中点到其余顶点距离 $\\le 10$。"
    },
    {
      "id": "tbex_ch07_16",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.5节 习题选解 例7.20",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "树的性质",
        "最大度",
        "叶子计数"
      ],
      "question": "如果 $(p,q)$ 图 $G$ 是树且 $\\Delta(G) \\ge k$，证明：$G$ 至少有 $k$ 个叶子。",
      "answer": "【证明】采用反证法。假设 $G$ 有 $s$ 个叶子，且 $s < k$。令 $\\deg(v) = \\Delta(G) \\ge k$（显然 $k \\ge 2$，否则若 $k=1$ 树至少有 $2$ 个叶子显然成立；且 $v$ 不是叶子）。则除了 $v$ 和这 $s$ 个度为 $1$ 的叶子外，其余 $p - s - 1$ 个顶点的度均大于或等于 $2$。于是：\n$$2q = \\sum_{u \\in V} \\deg(u) = \\sum_{u \\in V \\setminus \\{v\\}} \\deg(u) + \\deg(v) \\ge \\sum_{u \\in V \\setminus \\{v\\}} \\deg(u) + k \\ge 2(p - s - 1) + s + k = 2(p - 1) + (k - s) > 2(p - 1)$$\n因此 $q > p - 1$，这与树满足 $q = p - 1$ 相矛盾。故 $G$ 至少有 $k$ 个叶子。\n\n（注：亦可直接利用例 7.7 恒等式 $n_1 = 2 + \\sum_{i=3}^{\\Delta} (i-2)n_i \\ge 2 + (\\Delta - 2) \\cdot 1 = \\Delta(G) \\ge k$ 一步证得。）",
      "note": "期末高频证明题，提供反证法（握手定理）与例 7.7 恒等式直接推论两种思路。"
    },
    {
      "id": "tbex_ch07_17",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.5节 习题选解 例7.21",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "树的嵌入",
        "最小度",
        "数学归纳法"
      ],
      "question": "设 $T$ 是具有 $k+1$ 个顶点的树，证明：如果图 $G$ 的最小度数 $\\delta(G) \\ge k$，则 $G$ 有一个同构于 $T$ 的子图。",
      "answer": "【证明】采用数学归纳法，施归纳于 $k$。\n1. 当 $k = 0$ 时，$T$ 是 $1$ 阶树，任何非空图 $G$ 显然有同构于 $K_1$ 的子图；当 $k = 1$ 时，$T$ 是 $K_2$，$\\delta(G) \\ge 1$ 说明 $G$ 至少有一条边，从而有同构于 $K_2$ 的子图。结论成立。\n2. 归纳假设：假设对任意 $k$（$k \\ge 2$）个顶点的树 $T_1$，在最小度数满足 $\\delta(G) \\ge k-1$ 的每个图 $G$ 中，$T_1$ 都同构于 $G$ 的某个子图。\n3. 现设 $T$ 是具有 $k+1$ 个顶点的树，且 $\\delta(G) \\ge k$。\n设 $u$ 是 $T$ 的一个叶子（非平凡树必有叶子），$v$ 是 $u$ 在 $T$ 中唯一的邻接点，则 $T - u$ 是一棵 $k$ 阶树。因为 $\\delta(G) \\ge k \\ge k - 1$，由归纳假设，$T - u$ 同构于 $G$ 的某个子图 $F$（$F$ 也是 $k$ 阶树）。设 $v_1$ 是 $F$ 中与 $T$ 的顶点 $v$ 相对应的顶点。\n因为 $\\deg_G(v_1) \\ge \\delta(G) \\ge k$，而树 $F$ 中除 $v_1$ 外至多只有 $k-1$ 个其他顶点，所以 $v_1$ 在 $G$ 中必定存在一个相异于 $F$ 中所有顶点的邻点 $w$。于是将边 $v_1 w$ 与顶点 $w$ 加入 $F$ 所得的子图 $F + v_1 w$ 是 $G$ 的子图，且同构于 $T$。",
      "note": "极值图论经典结论，关键步骤是剥离树的一片叶子以降低阶数。"
    },
    {
      "id": "tbex_ch07_18",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.5节 习题选解 例7.22",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "补图",
        "图的直径",
        "分类讨论"
      ],
      "question": "证明：若图 $G$ 的直径大于 $3$，则其补图 $G'$（即 $G^c$）的直径小于 $3$。",
      "answer": "【证明】设 $G=(V,E)$，其补图为 $G'=(V,E')$。要证 $G'$ 的直径小于 $3$，只需证明对任意两个不同顶点 $u, v \\in V$，在 $G'$ 中的距离 $d_{G'}(u,v) \\le 2$。\n1. 如果 $uv \\notin E$，则由补图定义有 $uv \\in E'$，从而在 $G'$ 中 $d_{G'}(u,v) = 1$。\n2. 如果 $uv \\in E$，则 $uv \\notin E'$，此时分两种情况讨论：\n   - 情况①：图 $G$ 中任意顶点都至少与 $u$ 或 $v$ 之一相连。此时对于 $G$ 中任意两个顶点 $w$ 和 $w'$，$w$ 到 $\\{u,v\\}$ 的距离 $\\le 1$，$w'$ 到 $\\{u,v\\}$ 的距离 $\\le 1$，又 $uv \\in E$，由三角不等式可得 $d_G(w, w') \\le 1 + 1 + 1 = 3$，这与已知“$G$ 的直径大于 $3$”相矛盾，故情况①不可能发生。\n   - 情况②：存在顶点 $w \\in V$，使得 $uw \\notin E$ 且 $vw \\notin E$。则在补图 $G'$ 中有 $uw \\in E'$ 且 $vw \\in E'$，即存在长为 $2$ 的路 $u w v$，此时 $d_{G'}(u,v) = 2$。\n综上，在 $G'$ 中对任意 $u, v \\in V$ 均有 $d_{G'}(u,v) \\le 2$，因此 $G'$ 的直径小于 $3$（从而 $G'$ 必连通）。",
      "note": "注：原书用 $G'$ 表示 $G$ 的补图。类似经典题还有“若 $G$ 不连通，则其补图 $G^c$ 连通且直径 $\\le 2$”。"
    },
    {
      "id": "tbex_ch07_19",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.5节 习题选解 例7.23",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "生成树",
        "基本圈",
        "换边操作"
      ],
      "question": "证明：设 $G=(V,E)$ 是连通图，$G$ 的任意一条边必是它的某棵生成树的一条边。",
      "answer": "【证明】因为 $G$ 是连通图，由定理 7.4 知 $G$ 必存在一棵生成树 $T=(V, E_1)$。任取 $G$ 的一条边 $e = uv \\in E$：\n- 若 $uv \\in E_1$，则 $T$ 本身就是包含边 $uv$ 的一棵生成树，结论成立；\n- 若 $uv \\notin E_1$，则根据定理 7.1(5)，$T + uv$ 中有唯一的圈 $C$（包含边 $uv$）。在圈 $C$ 上任取一条不同于 $uv$ 的边 $e'$（这样的边必存在，因为圈至少有 $3$ 条边，即便允许平行边至少也有 $2$ 条边），将其从 $T + uv$ 中去掉，得到图 $T' = T + uv - e'$。显然 $T'$ 仍连通（圈上删去一条边仍连通）、无圈（$C$ 是唯一圈，删去 $e'$ 后无圈），且包含 $G$ 的全部顶点，故 $T'$ 是 $G$ 的另一棵生成树，且 $uv$ 是 $T'$ 的一条边。\n因此，$G$ 的任意一条边必是它的某棵生成树的一条边。",
      "note": "树与生成树的“基本换边”操作（$T + uv - e'$）是生成树空间连通性与拟阵交换性的基础。"
    },
    {
      "id": "tbex_ch07_20",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.5节 习题选解 例7.24",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "生成树",
        "桥",
        "充要条件"
      ],
      "question": "证明：设 $G=(V,E)$ 连通，$e \\in E$，则 $e$ 属于 $G$ 的所有生成树当且仅当 $e$ 是 $G$ 的桥。",
      "answer": "【证明】\n- 充分性（$\\Leftarrow$）：如果 $e$ 是 $G$ 的桥，则 $G - e$ 不连通，由定理 7.4 知 $G - e$ 没有生成树。若 $G$ 有一棵生成树 $T$ 不包含边 $e$，则 $T$ 也是 $G - e$ 的生成树，矛盾。因此 $G$ 的所有生成树都必须含有边 $e$。\n- 必要性（$\\Rightarrow$）：采用反证法。假设 $e$ 属于 $G$ 的所有生成树，但 $e$ 不是 $G$ 的桥，则 $G - e$ 仍然连通。由定理 7.4 知，$G - e$ 必有一棵生成树 $T$。因为 $T$ 包含 $G$ 的全部顶点（$V(G-e)=V(G)$），所以 $T$ 也是 $G$ 的一棵生成树，且 $T$ 不含边 $e$，这与 $e$ 属于 $G$ 的所有生成树矛盾。因此 $e$ 必是 $G$ 的桥。",
      "note": "常与例 7.23 对比考察：所有生成树的交集恰为图的桥集，所有生成树的并集恰为连通图的全部边集。"
    },
    {
      "id": "tbex_ch07_21",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第7章 7.5节 习题选解 例7.25",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "正则二元树",
        "路径长度",
        "深度之和"
      ],
      "question": "设 $T$ 是一棵正则二元树，它有 $i$ 个内顶点（出度为 $2$），如果 $E$ 为所有内顶点深度之和，$I$ 为所有叶顶点深度之和，证明：$I = E + 2i$。",
      "answer": "【证明】树 $T$ 中的内顶点数为 $i$，由正则二元树的性质（例 7.14 / 定理 7.8），叶顶点数必为 $i + 1$，从而总弧数为 $2i$（每个内顶点出度为 $2$，叶顶点出度为 $0$）。\n考虑树 $T$ 中的任意一条弧 $(u, v)$：顶点 $x$ 的深度等于从根到 $x$ 的有向路上所含弧的条数，因此弧 $(u, v)$ 仅在计算以 $v$ 为根的子树 $T_v$ 中各内顶点和各叶顶点的深度时各被计入一次。\n注意子树 $T_v$ 本身也是一棵正则二元树（若 $v$ 是叶子，则 $T_v$ 有 $0$ 个内顶点和 $1$ 个叶顶点；若 $v$ 是内顶点，则设 $T_v$ 有 $i_v$ 个内顶点，其叶顶点数必为 $i_v + 1$）。总之，在子树 $T_v$ 中叶顶点个数比内顶点个数恰好多 $1$。\n因此，每条弧 $(u, v)$ 在 $I$ 的计算中比在 $E$ 的计算中恰好被多计算了 $1$ 次。对 $T$ 中全部 $2i$ 条弧求和，即得：\n$$I - E = 2i \\implies I = E + 2i$$",
      "note": "该定理在数据结构（内路径长度 $E$ 与外路径长度 $I$）和二叉判定树平均比较次数分析中极为经典。"
    },
    {
      "id": "tb_ch07_01",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第7章习题第1题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "树",
        "度数序列",
        "数学归纳法"
      ],
      "question": "给定 $p \\ge 2$ 个正整数 $a_1, \\dots, a_p$，其和为 $2(p - 1)$。证明存在一棵 $p$ 阶树，以它们为各顶点的度数。",
      "answer": "对 $p$ 归纳。$p = 2$ 时两个度均为 $1$，用一条边即可。$p > 2$ 时，由度数之和可知至少有一个数为 $1$，且至少有一个数大于 $1$。删去一个 $1$，并把任选的一个大于 $1$ 的数减 $1$，剩下 $p - 1$ 个正整数，和为 $2(p - 2)$。按归纳构造树，再把新叶接在刚才减度的顶点上。",
      "note": ""
    },
    {
      "id": "tb_ch07_02",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第7章习题第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "图的直径",
        "补图",
        "反证法"
      ],
      "question": "证明若 $G$ 的直径大于 $3$，则补图 $G^c$ 的直径小于 $3$。",
      "answer": "若 $u, v$ 在 $G$ 里不相邻，则在补图中直接相连。若相邻，必有一个顶点 $w$ 在 $G$ 中与两者都不相邻。否则每个顶点都等于 $u, v$ 或邻接其中一个，任意两点便可经边 $uv$ 在 $3$ 步内相连，与题设矛盾。这样的 $w$ 在补图中给出两步路 $u - w - v$，故补图直径至多为 $2$。",
      "note": "当 $G$ 不连通时直径记为 $\\infty > 3$，上述论证同样适用，此时 $G^c$ 连通且直径至多为 $2$。"
    },
    {
      "id": "tb_ch07_03",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第7章习题第3题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "连通图",
        "生成树",
        "构造方法"
      ],
      "question": "证明连通图 $G$ 的任意一条边都属于它的某棵生成树。",
      "answer": "从给定边开始。只要还有未纳入的顶点，就利用连通性添加一条连接现有顶点和外部新顶点的边。每一步都不造圈，纳入全体顶点后就是所求生成树。",
      "note": ""
    },
    {
      "id": "tb_ch07_04",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第7章习题第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "生成树",
        "桥",
        "割边"
      ],
      "question": "证明连通图中的边 $e$ 属于所有生成树，当且仅当 $e$ 是桥。",
      "answer": "若 $e$ 是桥，删它即不连通，任何生成树都必须用它。若 $e$ 不是桥，$G - e$ 仍连通，可在其中构造一棵生成树，这棵树不含 $e$。",
      "note": ""
    },
    {
      "id": "tb_ch07_05",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第7章习题第5题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "正则二元树",
        "内顶点",
        "深度和"
      ],
      "question": "正则二元树中有 $i$ 个内顶点，每个内顶点有两个孩子。记内顶点深度和为 $E$，叶的深度和为 $I$。证明 $I = E + 2i$。",
      "answer": "根深度为 $0$，其他每个顶点都恰作为一个孩子计一次。每个内顶点深度为 $d$ 时贡献两个深度为 $d + 1$ 的孩子，所以全树深度和 $E + I = 2E + 2i$。移项即得 $I = E + 2i$。",
      "note": "注意本题按教材约定以 $E$ 记内顶点深度和、以 $I$ 记叶的深度和。"
    },
    {
      "id": "tb_ch07_06",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第7章习题第6题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "三次图",
        "割点",
        "桥"
      ],
      "question": "证明三次图有割点，当且仅当它有桥。",
      "answer": "若 $v$ 是割点，原来所在分支在删 $v$ 后至少分成两块，$v$ 只有三条关联边，故至少一块只靠一条边接到 $v$，这条边是桥。反过来，桥 $uv$ 断开后，$u$ 的一侧至少有另一个顶点（因为 $u$ 的度为 $3$），而另一侧有 $v$，故删去 $u$ 会使原来所在分支断开。",
      "note": "第8章第2题证明三次图 $\\kappa(G)=\\lambda(G)$ 时会用到本题结论。"
    },
    {
      "id": "tb_ch07_07",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第7章习题第7题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "非割点",
        "生成树",
        "路"
      ],
      "question": "证明恰有两个非割点的连通图是一条路。",
      "answer": "任取生成树。它的每个叶都不是原图的割点，因为删叶后余下的树仍把其他顶点连在一起。树至少有两个叶，故恰有两个叶，只能是一条贯穿全图的路。若原图还含有连路上非相邻两点的弦，删除两端之间任意一个点，余下两段仍可靠弦连起来。这个内点将成为第三个非割点，矛盾。",
      "note": ""
    },
    {
      "id": "tb_ch07_08",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第7章习题第8题",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "树",
        "完全双图",
        "星形图"
      ],
      "question": "什么样的树是完全双图？",
      "answer": "恰为星形图 $K_{1, n}$（$n \\ge 1$）。若 $K_{a, b}$ 的两侧各有至少两点，就会围出一个 $4$ 圈。若允许空的一侧，单点树 $K_{1, 0}$ 也满足。",
      "note": ""
    },
    {
      "id": "tb_ch07_09",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第7章习题第9题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "树",
        "直径",
        "星形图"
      ],
      "question": "设 $T$ 为 $p \\ge 3$ 阶树。证明直径为 $2$ 当且仅当 $T$ 是星形图。",
      "answer": "星形树的任意两叶通过中心相隔两步。反过来取一条直径路 $a - v - b$。若还有顶点到 $v$ 的距离至少为 $2$，从该点到 $v$ 的唯一树路至多使用 $va, vb$ 中的一条，可以接上另一条，得到至少长 $3$ 的路，矛盾。因此其余各点都直接连到 $v$。",
      "note": ""
    },
    {
      "id": "tb_ch07_10",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第7章习题第10题",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "二元有序树",
        "表达式树",
        "算术表达式"
      ],
      "question": "用二元有序树表示 $((A + B) * C) / (A + B) - E / (C + D * F)$。",
      "answer": "根为减号 `-`，左右顺序如下。每个运算符的第一、第二个子节点分别是左、右子节点：\n\n1. 根 `-` 的左子树以 `/` 为根：\n   - `/` 的左子树以 `*` 为根，其左子树为 `+`（左子 `A`，右子 `B`），右子为 `C`；\n   - `/` 的右子树以 `+` 为根，其左子为 `A`，右子为 `B`。\n2. 根 `-` 的右子树以 `/` 为根：\n   - `/` 的左子为 `E`；\n   - `/` 的右子树以 `+` 为根，其左子为 `C`，右子树为 `*`（左子 `D`，右子 `F`）。\n\n树形结构表示如下：\n```text\n-\n├─ /\n│  ├─ *\n│  │  ├─ +\n│  │  │  ├─ A\n│  │  │  └─ B\n│  │  └─ C\n│  └─ +\n│     ├─ A\n│     └─ B\n└─ /\n   ├─ E\n   └─ +\n      ├─ C\n      └─ *\n         ├─ D\n         └─ F\n```",
      "note": ""
    },
    {
      "id": "ppt_ch07_01",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第5页例7.1",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "树的性质",
        "叶子",
        "最长路法",
        "握手定理"
      ],
      "question": "证明：一个非平凡树 $T=(V,E)$ 至少有两个叶子（度为 $1$ 的顶点）。",
      "answer": "【证明】\n方法一（最长路法）：因为 $T$ 是非平凡连通图，所以 $|V| \\ge 2$ 且至少有一条边。设 $P = v_0 v_1 \\dots v_k$（$k \\ge 1$）是 $T$ 中的一条最长路。\n考虑端点 $v_0$：由于 $P$ 是最长路，$v_0$ 不可能邻接 $P$ 之外的顶点；又由于 $T$ 无圈，$v_0$ 也不可能邻接 $P$ 上除 $v_1$ 以外的顶点 $\\{v_2, \\dots, v_k\\}$（否则产生圈）。因此 $v_0$ 只与 $v_1$ 邻接，即 $\\deg(v_0) = 1$，$v_0$ 是叶子。\n同理，另一个端点 $v_k$ 只与 $v_{k-1}$ 邻接，即 $\\deg(v_k) = 1$，$v_k$ 也是叶子。因为 $k \\ge 1$，$v_0 \\ne v_k$，故 $T$ 至少有两个叶子。\n\n方法二（度数计数法）：设 $T$ 有 $p \\ge 2$ 个顶点，边数 $q = p-1$。因 $T$ 连通，所有顶点度数 $\\ge 1$。假设最多只有 $1$ 个度为 $1$ 的顶点，则其余 $p-1$ 个顶点的度数均 $\\ge 2$，于是\n$$\\sum_{v \\in V} \\deg(v) \\ge 1 + 2(p-1) = 2p - 1 > 2(p-1) = 2q,$$\n与握手定理 $\\sum \\deg(v) = 2q$ 矛盾！故至少有两个度为 $1$ 的顶点（叶子）。",
      "note": ""
    },
    {
      "id": "ppt_ch07_02",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第5页例7.2",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "树",
        "双图",
        "二分图",
        "奇圈"
      ],
      "question": "证明：非平凡树 $T=(V,E)$ 是双图（二部图）。",
      "answer": "【证明】\n证法一（双图判定定理）：图 $G$ 是双图（且非空可二分）的充要条件是 $G$ 中不含奇数长度的圈。由于树 $T$ 是无圈图，显然没有任何圈（更没有奇圈），且为非平凡图（至少有两个顶点一条边），故 $T$ 是双图。\n\n证法二（染色法/距离奇偶性）：任取一个顶点 $r \\in V$ 作为根，由于 $T$ 连通无圈，对任意 $v \\in V$，$r$ 到 $v$ 的路径唯一，其距离 $d(r,v)$ 唯一确定。将顶点分为两个集合：\n$$V_1 = \\{v \\in V \\mid d(r,v)\\text{ 为偶数}\\}, \\quad V_2 = \\{v \\in V \\mid d(r,v)\\text{ 为奇数}\\}.$$\n显然 $V_1, V_2$ 均非空（$r \\in V_1$，$r$ 的邻点 $\\in V_2$），且任取一条边 $uv \\in E$，在树中 $d(r,u)$ 与 $d(r,v)$ 必相差 $1$（奇偶性相反），故边 $uv$ 两端点分属 $V_1$ 与 $V_2$。因此 $T$ 是双图。",
      "note": ""
    },
    {
      "id": "ppt_ch07_03",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第10页编程题及例7.4",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "树的中心",
        "半径与直径",
        "最长路算法",
        "DFS"
      ],
      "question": "(1) 简述求树 $T=(V,E)$ 中最长路（直径路径）的两趟 DFS 算法。\n(2) 对第7章PPT第10页例7.4左上角给定的 $17$ 顶点树 $T$，求其中心 $C$、半径 $r(T)$ 和直径 $d(T)$。\n【图结构描述】以中心顶点 $u$ 为起点向四个方向伸出分支：\n- 向左分支：$u$ 连到 $a_1$，$a_1$ 分叉连两个叶子 $a_2, a_3$（$u$ 到 $a_2,a_3$ 距离均为 $2$）；\n- 向上分支：$u - b_1 - b_2 - b_3$，再从 $b_3$ 分叉出两个叶子 $b_4, b_5$（$u$ 到 $b_4,b_5$ 距离均为 $4$）；\n- 向下分支：$u - c_1 - c_2$（叶子 $c_2$ 到 $u$ 距离为 $2$）；\n- 向右分支：$u - d_1 - d_2 - d_3$，其中 $d_2$ 向下分叉出 $1$ 个叶子 $d_4$（到 $u$ 距离 $3$），$d_3$ 向右分叉出 $2$ 个叶子 $d_5, d_6$（到 $u$ 距离均为 $4$）。",
      "answer": "【解答】\n(1) 求树的最长路算法（两次 DFS）：\n1. 任选一个顶点 $s \\in V$，以 $s$ 为起点执行 DFS，计算到所有顶点的距离 $d(s,v)$，找出距离最大的顶点 $w$（满足 $d(s,w) = \\max_{v \\in V} d(s,v)$）；\n2. 再以 $w$ 为起点执行 DFS，计算 $d(w,v)$，找出使 $d(w,m) = \\max_{v \\in V} d(w,v)$ 的顶点 $m$，则树中连接 $w$ 与 $m$ 的唯一路即为 $T$ 的一条最长路（直径）。\n\n(2) 计算例7.4树 $T$ 的离心率、中心、半径和直径：\n- 对顶点 $u$：到达各分支最远叶子（$b_4, b_5, d_5, d_6$）的距离均为 $4$，故 $e(u) = 4$；\n- 对上分支各点：$e(b_1)=5, e(b_2)=6, e(b_3)=7, e(b_4)=e(b_5)=8$（经 $u$ 到 $d_5$）；\n- 对右分支各点：$e(d_1)=5, e(d_2)=6, e(d_3)=7, e(d_4)=7, e(d_5)=e(d_6)=8$（经 $u$ 到 $b_4$）；\n- 对左分支与下分支各点：$e(a_1)=5, e(a_2)=e(a_3)=6$，$e(c_1)=5, e(c_2)=6$。\n因此，最小离心率即半径 $r(T) = 4$，最大离心率即直径 $d(T) = 8$，树的中心为 $C = \\{u\\}$（唯一中心）。",
      "note": "树中所有顶点的中心要么是一个单点，要么是相邻的两个顶点（分别对应直径为偶数和奇数的情况）。"
    },
    {
      "id": "ppt_ch07_04",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第11页例7.5",
      "q_type": "计算题",
      "importance": 1,
      "tags": [
        "树的中心",
        "半径与直径",
        "离心率"
      ],
      "question": "求第7章PPT第11页例7.5给定树 $T$ 的中心 $C$、半径 $r(T)$ 和直径 $d(T)$。\n【图结构描述】树 $T$ 共有 $6$ 个顶点：两个内顶点 $u, v$ 由边 $uv$ 相连；$u$ 还连接两个叶子 $u_1, u_2$；$v$ 还连接两个叶子 $v_1, v_2$。",
      "answer": "【解答】计算各顶点的离心率：\n- $e(u) = d(u, v_1) = 2$；\n- $e(v) = d(v, u_1) = 2$；\n- $e(u_1) = e(u_2) = d(u_1, v_1) = 3$；\n- $e(v_1) = e(v_2) = d(v_1, u_1) = 3$。\n因此，树的半径 $r(T) = \\min_{x \\in V} e(x) = 2$，直径 $d(T) = \\max_{x \\in V} e(x) = 3$，中心为 $C = \\{u, v\\}$（包含两个相邻顶点）。",
      "note": "直径为奇数 $3$ 时，中心由两个相邻顶点构成；直径为偶数时，中心是单个顶点。"
    },
    {
      "id": "ppt_ch07_05",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第11页例7.6",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "树的边数",
        "握手定理",
        "叶子数计算"
      ],
      "question": "设 $T=(V,E)$ 是一棵树，$|E|=12$，$T$ 中顶点的度只可能为 $1, 2$ 或 $5$，且 $T$ 恰有 $3$ 个顶点度为 $2$，问：$T$ 有多少个叶子？",
      "answer": "【解答】由于 $T$ 是树且边数 $q = |E| = 12$，故顶点数 $p = q + 1 = 13$。\n设度为 $1$ 的顶点（叶子）有 $n_1$ 个，度为 $2$ 的顶点有 $n_2 = 3$ 个，度为 $5$ 的顶点有 $n_5$ 个。\n根据顶点数与握手定理，列出方程组：\n$$\\begin{cases} n_1 + 3 + n_5 = 13, \\\\ 1 \\cdot n_1 + 2 \\cdot 3 + 5 \\cdot n_5 = 2 \\times 12 = 24. \\end{cases}$$\n由第一式得 $n_5 = 10 - n_1$，代入第二式：\n$$n_1 + 6 + 5(10 - n_1) = 24 \\implies 56 - 4n_1 = 24 \\implies 4n_1 = 32 \\implies n_1 = 8.$$\n（此时 $n_5 = 2$。）因此，$T$ 共有 $8$ 个叶子。",
      "note": "也可直接利用例7.7的树叶子数公式 $n_1 = 2 + (5-2)n_5 = 2 + 3n_5$ 联立 $n_1 + n_5 = 10$ 秒解：$4n_5 = 8 \\implies n_5 = 2, n_1 = 8$。"
    },
    {
      "id": "ppt_ch07_06",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第11页例7.7",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "树的性质",
        "握手定理",
        "叶子数公式"
      ],
      "question": "设非平凡树 $T$ 中度为 $i$ 的顶点的个数为 $n_i$，最大度不超过 $k$，且 $\\sum_{i=1}^k n_i = p$，证明：\n$$n_1 = 2 + n_3 + 2n_4 + \\dots + (k-2)n_k.$$",
      "answer": "【证明】因为 $T$ 是 $p$ 阶树，其边数为 $q = p - 1$。\n由握手定理，所有顶点的度数之和等于 $2q = 2(p-1)$，即\n$$\\sum_{i=1}^k i n_i = 2p - 2 = 2\\sum_{i=1}^k n_i - 2.$$\n移项整理：\n$$\\sum_{i=1}^k (i - 2) n_i = -2 \\implies (1-2)n_1 + (2-2)n_2 + \\sum_{i=3}^k (i-2)n_i = -2.$$\n即 $-n_1 + \\sum_{i=3}^k (i-2)n_i = -2$，移项即得：\n$$n_1 = 2 + n_3 + 2n_4 + \\dots + (k-2)n_k.$$",
      "note": "该公式是计算各种树（如化学分子树、多叉树）叶子数目的万能公式，需注意此公式与度为 $2$ 的顶点数 $n_2$ 无关！"
    },
    {
      "id": "ppt_ch07_07",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第15页例7.8",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "生成树",
        "余树",
        "基本圈",
        "圈数下界"
      ],
      "question": "设 $G=(V,E)$ 是一个 $(p,q)$ 连通图，问：\n(1) $G$ 中至少有多少个圈？\n(2) 如果 $p = q$，则 $G$ 中共有多少个圈？",
      "answer": "【解答】\n(1) 由于 $G$ 是连通图，必存在一棵生成树 $T$，它恰好包含 $p-1$ 条树枝（边）。\n在 $G$ 中剩下的弦（余树边）共有 $q - (p - 1) = q - p + 1$ 条。每向生成树 $T$ 中添加一条弦 $e \\in E(G) \\setminus E(T)$，都会唯一形成一个只含该弦及 $T$ 中路径的基本圈；不同的弦对应含不同弦的圈，故至少形成了 $q - p + 1$ 个圈（基本圈数即圈空间的维数 $q - p + 1$）。\n（注：实际当 $q - p + 1 \\ge 2$ 时，圈的对称差往往还能组合出更多圈，但单单基本圈数就至少保证了 $q - p + 1$ 个圈，例如当所有基本圈互不相交时，总圈数恰为 $q - p + 1$。）\n\n(2) 如果 $p = q$（单圈图），此时弦的条数为 $q - p + 1 = 1$。即 $G$ 等于生成树 $T$ 加上唯一的一条弦 $e$，显然 $G$ 中有且仅有这 $1$ 个圈（即由弦 $e$ 与 $T$ 中路径构成的唯一基本圈）。",
      "note": "若第(1)问中要求任意 $q \\ge p-1$ 连通图（如两个基本圈共用边的情况，总圈数可达 $3$ 个），而“至少有多少个圈”指的是当各基本圈不共用边时恰有 $q - p + 1$ 个，故一般答案即为 $q - p + 1$。"
    },
    {
      "id": "ppt_ch07_08",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第15页凯莱递推计数法例图",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "生成树计数",
        "凯莱递推公式",
        "删边收缩"
      ],
      "question": "利用凯莱递推计数公式 $\\tau(G) = \\tau(G - e) + \\tau(G \\cdot e)$，求 $4$ 个顶点的 $K_4$ 删去一条边后所得的图 $G$（即 $4$-圈加一条对角线）的生成树个数 $\\tau(G)$。\n【图结构描述】顶点 $V=\\{v_1,v_2,v_3,v_4\\}$，边集 $E=\\{v_1v_2, v_2v_3, v_3v_4, v_4v_1, v_1v_3\\}$（外围正方形加对角线 $e = v_1v_3$）。",
      "answer": "【解答】记对角线为 $e = v_1 v_3$，应用凯莱递推公式 $\\tau(G) = \\tau(G - e) + \\tau(G \\cdot e)$：\n1. 计算 $\\tau(G - e)$：$G - e$ 是 $4$-圈 $C_4$，删去任意一条边即得一棵生成树，共有 $4$ 种删法，故 $\\tau(G - e) = \\tau(C_4) = 4$；\n2. 计算 $\\tau(G \\cdot e)$：将对角线 $e = v_1 v_3$ 收缩（合并 $v_1$ 与 $v_3$ 为一个顶点 $w$），则 $v_2$ 与 $w$ 之间有两条重边，$v_4$ 与 $w$ 之间有两条重边（构成两个串联的 $2$-重边环）。对于这 $3$ 个顶点的图，生成树必须在 $\\{w,v_2\\}$ 两条边中选 $1$ 条、在 $\\{w,v_4\\}$ 两条边中选 $1$ 条，共 $2 \\times 2 = 4$ 棵生成树（亦可继续按公式展开：删去一条重边后剩一重边一单边得 $2+2=4$）。\n\n因此，图 $G$ 的生成树总数为：\n$$\\tau(G) = 4 + 4 = 8.$$",
      "note": "也可用矩阵树定理（Kirchhoff定理）验证：$G$ 的度数分别为 $3,2,3,2$，删去一行一列求 $3$ 阶行列式同样得 $8$。"
    },
    {
      "id": "ppt_ch07_09",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第25页例7.x",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "有根树",
        "正则2元树",
        "内顶点与叶子关系"
      ],
      "question": "设 $T$ 为（有根）$2$-正则树（即正则 $2$ 元树，每个内顶点的出度均为 $2$），已知它有 $n_0$ 个叶子，求 $T$ 的顶点数 $p$ 和边数 $q$。",
      "answer": "【解答】设 $T$ 有 $i$ 个内顶点（出度均为 $2$）和 $n_0$ 个叶子（出度为 $0$）。\n在有根树中，边数 $q$ 等于所有顶点的出度之和，且对于树有 $q = p - 1$：\n$$\\begin{cases} p = i + n_0, \\\\ q = 2i = p - 1. \\end{cases}$$\n联立两式得 $2i = i + n_0 - 1 \\implies i = n_0 - 1$。\n代入得顶点数与边数：\n$$p = i + n_0 = (n_0 - 1) + n_0 = 2n_0 - 1, \\qquad q = p - 1 = 2n_0 - 2.$$",
      "note": "此处的“$2$-正则树”在有根树一节指正则 $2$ 元树（满二叉树/真二叉树，每个结点有 $0$ 个或 $2$ 个儿子），不要与无向图中的 $2$-正则图混淆。"
    },
    {
      "id": "ppt_ch07_10",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第25页例7.15",
      "q_type": "构造题",
      "importance": 1,
      "tags": [
        "有序树",
        "语法树",
        "二叉树",
        "表达式树"
      ],
      "question": "画出算术表达式 $A * B - C / (D - E)$ 的语法树（表达式树）。",
      "answer": "【参考解答】按运算符优先级（括号内最高，其次 $*$ 与 $/$，最后 $-$）构造带序二叉树如下（根结点为最后执行的运算符）：\n- 根结点为 `'-'`（最外层减号）：\n  - 左子树根为 `'*'`：\n    - 左儿子为叶子 `A`；\n    - 右儿子为叶子 `B`；\n  - 右子树根为 `'/'`：\n    - 左儿子为叶子 `C`；\n    - 右儿子为子树 `'-'`：\n      - 左儿子为叶子 `D`；\n      - 右儿子为叶子 `E`。\n（对该有序二叉树进行中序遍历并补全括号即还原原表达式，前序遍历得前缀波兰式 `- * A B / C - D E`，后序遍历得后缀逆波兰式 `A B * C D E - / -`。）",
      "note": ""
    },
    {
      "id": "ppt_ch07_11",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第31页例7.16",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "割点",
        "桥",
        "哈密顿图",
        "必要条件"
      ],
      "question": "证明：具有割点的图一定不是哈密顿图；具有桥的非平凡图也不是哈密顿图。",
      "answer": "【证明】\n(1) 设图 $G$ 具有割点 $v$。若 $G$ 是哈密顿图，则 $G$ 中存在包含所有顶点的哈密顿圈 $C$。从 $C$ 中删去顶点 $v$，剩下的部分 $C - v$ 是一条包含 $V(G) \\setminus \\{v\\}$ 全部顶点的路（仍连通）。因为 $C - v$ 是 $G - v$ 的生成子图，所以 $G - v$ 连通，这与 $v$ 是 $G$ 的割点（$G-v$ 不连通）矛盾！故具有割点的图一定不是哈密顿图。\n\n(2) 设图 $G$ 具有桥 $e = uv$。\n- 若 $G$ 只有两个顶点（即 $G \\cong K_2$），则 $G$ 无圈，显然不是哈密顿图；\n- 若 $G$ 至少有 $3$ 个顶点，则 $e = uv$ 的两个端点 $u, v$ 中至少有一个不是度为 $1$ 的悬挂点（设 $u$ 除 $v$ 外还有其他邻点），那么删去 $u$ 必然将 $G$ 分离为至少两个分支，即 $u$ 是割点，由 (1) 知 $G$ 不是哈密顿图。（或者直接证：若 $G$ 有哈密顿圈 $C$，桥 $e$ 要么不在 $C$ 上——则 $C$ 连通从而 $G-e$ 连通，矛盾；要么在 $C$ 上——从 $C$ 删去 $e$ 仍是一条生成路从而 $G-e$ 连通，同样矛盾！）",
      "note": "第二种直接对圈 $C$ 讨论 $e \\in E(C)$ 或 $e \\notin E(C)$ 均推出 $G-e$ 连通，一步即可覆盖 $|V|=2$ 与 $|V| \\ge 3$ 的所有情况。"
    },
    {
      "id": "ppt_ch07_12",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第31页推论7.3",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "割点",
        "生成树",
        "叶子"
      ],
      "question": "证明：任意非平凡连通图中至少有两个顶点不是割点。",
      "answer": "【证明】设 $G=(V,E)$ 是非平凡连通图（$|V| \\ge 2$），则 $G$ 必存在一棵生成树 $T$。\n由于 $|V(T)| = |V(G)| \\ge 2$，$T$ 是非平凡树，故 $T$ 至少有两个叶子（度为 $1$ 的顶点），记为 $u$ 和 $v$（$u \\ne v$）。\n删去生成树 $T$ 的叶子 $u$，剩余部分 $T - u$ 仍然是一棵树（即连通），而 $T - u$ 是 $G - u$ 的生成子图，因此 $G - u$ 必然连通，这说明 $u$ 不是 $G$ 的割点。\n同理，$T - v$ 连通从而 $G - v$ 连通，说明 $v$ 也不是 $G$ 的割点。故 $G$ 中至少有两个顶点不是割点。",
      "note": "结合习题7.5第5题可知：恰好只有两个顶点不是割点的连通图必定是一条路。"
    },
    {
      "id": "ppt_ch07_13",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第32页定理7.13",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "割点",
        "特征性质",
        "等价命题",
        "点划分"
      ],
      "question": "设 $G=(V,E)$ 是一个连通图，$v \\in V$，证明下列三个命题等价：\n1. $v$ 是割点；\n2. 存在两个顶点 $u, w \\in V \\setminus \\{v\\}$（$u \\ne w$），$u$ 和 $w$ 间的任何一条路均通过 $v$；\n3. 存在 $V \\setminus \\{v\\}$ 的一个二划分 $\\{U, W\\}$，使得 $\\forall u \\in U, \\forall w \\in W$，$v$ 在 $u$ 和 $w$ 间的每一条路上。",
      "answer": "【证明】按循环等价 $1 \\Rightarrow 3 \\Rightarrow 2 \\Rightarrow 1$ 证明：\n- ($1 \\Rightarrow 3$)：若 $v$ 是割点，则 $G - v$ 不连通，至少有两个连通分支。取其中一个连通分支的顶点集为 $U$，其余所有连通分支的顶点集之并为 $W$。显然 $U, W$ 非空，且 $\\{U, W\\}$ 构成 $V \\setminus \\{v\\}$ 的一个划分。任取 $u \\in U, w \\in W$，若 $u$ 和 $w$ 在 $G$ 中存在一条不经过 $v$ 的路，则该路完全落在 $G - v$ 中，从而 $u$ 与 $w$ 在 $G-v$ 的同一连通分支中，矛盾！故 $u$ 和 $w$ 间的每一条路必经过 $v$。\n- ($3 \\Rightarrow 2$)：因为 $\\{U, W\\}$ 是 $V \\setminus \\{v\\}$ 的划分，所以 $U \\ne \\varnothing$ 且 $W \\ne \\varnothing$。任取 $u \\in U$ 和 $w \\in W$，则 $u, w \\in V \\setminus \\{v\\}$，$u \\ne w$，且由条件 3 知 $u$ 和 $w$ 间的任何一条路均通过 $v$。\n- ($2 \\Rightarrow 1$)：由条件 2，存在 $u, w \\in V \\setminus \\{v\\}$，使得 $G$ 中连接 $u, w$ 的每条路都经过 $v$。因此，在子图 $G - v$ 中，$u$ 和 $w$ 之间不存在任何路（即 $u$ 与 $w$ 不连通），故 $G - v$ 不连通，即 $v$ 是 $G$ 的割点。",
      "note": ""
    },
    {
      "id": "ppt_ch07_14",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第34页例7.17",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "割集",
        "最小割",
        "边连通度",
        "K4"
      ],
      "question": "写出第7章PPT第34页例7.17给定图 $G$ 的若干割集，并求 $G$ 的全部最小割（及最小割的边数）。\n【图结构描述】图 $G$ 同构于 $K_4$，顶点为上($v_1$)、右($v_2$)、下($v_3$)、左($v_4$)，$6$ 条边分别标记为：$a = v_1 v_4$，$b = v_1 v_2$，$c = v_2 v_3$，$d = v_3 v_4$，$e = v_1 v_3$，$f = v_2 v_4$。",
      "answer": "【解答】由割集定义（删去边集 $S$ 使连通分支数增加，且 $S$ 极小，即 $G-S$ 恰好比 $G$ 多一个分支而删去 $S$ 的任意真子集都不破坏连通性）：\n1. 将顶点集 $V$ 划分为两部分 $(A, V \\setminus A)$，跨过划分的边集构成极小边割（割集）：\n   - 单点与其余 $3$ 点分离（共 $4$ 个，边数均为 $3$）：\n     $S_1 = \\{a, b, e\\}$（分离 $v_1$），$S_2 = \\{b, c, f\\}$（分离 $v_2$），$S_3 = \\{c, d, e\\}$（分离 $v_3$），$S_4 = \\{a, d, f\\}$（分离 $v_4$）；\n   - 两点与另两点分离（共 $3$ 个，边数均为 $4$）：\n     $S_5 = \\{a, c, e, f\\}$（分离 $\\{v_1,v_2\\}$ 与 $\\{v_3,v_4\\}$），$S_6 = \\{b, d, e, f\\}$（分离 $\\{v_1,v_4\\}$ 与 $\\{v_2,v_3\\}$），$S_7 = \\{a, b, c, d\\}$（分离 $\\{v_1,v_3\\}$ 与 $\\{v_2,v_4\\}$）。\n2. 最小割：边数最少的割集边数为 $3$，全部最小割共 $4$ 个，分别为 $\\{a,b,e\\}$、$\\{b,c,f\\}$、$\\{c,d,e\\}$ 和 $\\{a,d,f\\}$。",
      "note": "注：对于任意图，割集定义中的“极小破坏连通性”等价于极小边割，即对应某个连通分支的非平凡点集二划分；$K_4$ 共有 $\\frac{2^4-2}{2}=7$ 个割集，其中最小割大小为 $\\lambda(K_4)=3$。"
    },
    {
      "id": "ppt_ch07_15",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第37页7.5习题选解第1题（P217例7.21）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "树的嵌入",
        "最小度",
        "数学归纳法",
        "图同构"
      ],
      "question": "设 $T$ 是有 $k+1$ 个顶点的树（$k \\ge 1$），如果简单图 $G$ 满足 $\\delta(G) \\ge k$，证明：$G$ 有同构于 $T$ 的子图。",
      "answer": "【证明】对 $k$ 施数学归纳法。\n- 奠基（$k=1$）：此时 $T$ 是 $2$ 个顶点的树（即 $K_2$），而 $\\delta(G) \\ge 1$ 说明 $G$ 至少有一条边，故 $G$ 必有同构于 $K_2$ 的子图，结论成立。\n- 归纳假设：假设对任意 $k$ 个顶点的树 $T_1$，以及满足 $\\delta(G) \\ge k-1$ 的任意简单图 $G$，$G$ 中总有同构于 $T_1$ 的子图（$k \\ge 2$）。\n- 归纳递推：今设 $T$ 是有 $k+1$ 个顶点的树，且图 $G$ 满足 $\\delta(G) \\ge k$。\n  在树 $T$ 中任取一个叶子 $u$，设 $v$ 是 $u$ 在 $T$ 中唯一的邻接点，则 $T_1 = T - u$ 是一棵 $k$ 个顶点的树。\n  因为 $\\delta(G) \\ge k > k-1$，由归纳假设，$G$ 中存在同构于 $T_1$ 的子图 $T'_1$。设在同构映射下，树 $T_1$ 中的顶点 $v$ 对应于 $T'_1$ 中的顶点 $v'$。\n  考察顶点 $v'$ 在 $G$ 中的邻接点：由于 $\\deg_G(v') \\ge \\delta(G) \\ge k$，而子图 $T'_1$ 除了 $v'$ 之外一共只有 $k - 1$ 个顶点，因此 $v'$ 在 $G$ 中必存在至少一个邻接点 $u' \\notin V(T'_1)$！\n  将顶点 $u'$ 和边 $v'u'$ 添加到 $T'_1$ 上，所得子图 $T'_1 + v'u'$ 显然同构于 $T$。由数学归纳法原理，命题得证。",
      "note": "这是树嵌（Tree Embedding）的最经典基础定理，常与“树 $T$ 的任意极小图约束”结合考察。"
    },
    {
      "id": "ppt_ch07_16",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第38页7.5习题选解第2题（P216例7.18）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "树的度序列",
        "数学归纳法",
        "树构造"
      ],
      "question": "设 $a_1, a_2, \\dots, a_p$ 是正整数，且满足 $\\sum_{i=1}^p a_i = 2(p-1)$（$p \\ge 2$）。试证：存在 $p$ 个顶点的树 $T=(V,E)$，使得 $a_1, a_2, \\dots, a_p$ 恰好是 $T$ 的各顶点的度数。",
      "answer": "【证明】对顶点数 $p$（$p \\ge 2$）施数学归纳法。\n- 奠基（$p=2$）：此时 $a_1 + a_2 = 2(2-1) = 2$，因 $a_1, a_2$ 为正整数，故 $a_1 = a_2 = 1$，取 $K_2$ 即满足度数序列 $(1, 1)$。\n- 归纳假设：假设对顶点数为 $p-1$（$p \\ge 3$）且满足和为 $2(p-2)$ 的任意正整数序列，都存在对应的树。\n- 归纳递推：考虑 $p$ 个正整数 $a_1, a_2, \\dots, a_p$ 满足 $\\sum_{i=1}^p a_i = 2p - 2$。\n  1. 序列中必有至少一个数为 $1$：若不然，所有 $a_i \\ge 2$，则 $\\sum_{i=1}^p a_i \\ge 2p > 2p-2$，矛盾。不妨设 $a_1 = 1$；\n  2. 序列中必有至少一个数大于 $1$：若不然，所有 $a_i = 1$，则 $\\sum_{i=1}^p a_i = p < 2p-2$（因 $p \\ge 3$），矛盾。不妨设 $a_p > 1$。\n  构造新序列 $a'_2, a'_3, \\dots, a'_p$（共 $p-1$ 个数），其中 $a'_i = a_i$（$2 \\le i \\le p-1$），$a'_p = a_p - 1 \\ge 1$。\n  则所有 $a'_i$ 均为正整数，且\n  $$\\sum_{i=2}^p a'_i = \\left(\\sum_{i=1}^p a_i\\right) - 1 - 1 = 2(p-1) - 2 = 2\\big((p-1) - 1\\big).$$\n  由归纳假设，存在 $(p-1)$ 阶树 $T'$，其各顶点 $v_2, \\dots, v_p$ 的度数恰好为 $a'_2, \\dots, a'_p$。今在 $T'$ 中新增一个顶点 $v_1$ 并连接一条新边 $v_1 v_p$，得到新图 $T$。显然 $T$ 仍连通无圈，是一棵 $p$ 阶树，且 $\\deg_T(v_1) = 1 = a_1$，$\\deg_T(v_p) = a'_p + 1 = a_p$，其余顶点度数不变。故 $T$ 即为所求。",
      "note": "这是树的可图性（可树化）度序列充要条件的充分性证明，必要条件由边数与握手定理直接得出。"
    },
    {
      "id": "ppt_ch07_17",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第39页7.5习题选解第3题（P217例7.22）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "直径",
        "补图",
        "分情况讨论"
      ],
      "question": "证明：如果简单图 $G$ 的直径大于 $3$，则其补图 $G^c$ 的直径小于 $3$（即 $\\text{diam}(G^c) \\le 2$）。",
      "answer": "【证明】因为 $G$ 的直径大于 $3$，故 $G$ 中存在两个顶点 $u$ 和 $v$，它们在 $G$ 中的距离 $d_G(u,v) \\ge 4$（若 $G$ 不连通则 $d_G(u,v)=\\infty \\ge 4$，可直接由第6章习题10得 $\\text{diam}(G^c) \\le 2$；以下证法同时统一覆盖连通与不连通情况）。\n\n注意到：因为 $d_G(u,v) \\ge 4$，在 $G$ 中没有任何顶点同时与 $u$ 和 $v$ 邻接（否则 $d_G(u,v) \\le 2$），也没有 $u$ 的邻接点与 $v$ 的邻接点彼此邻接（否则 $d_G(u,v) \\le 3$）。\n\n下面证对任意两个不同顶点 $x, y \\in V(G)$，在补图 $G^c$ 中均有 $d_{G^c}(x,y) \\le 2$：\n- 若 $xy \\notin E(G)$，则 $xy \\in E(G^c)$，故 $d_{G^c}(x,y) = 1 \\le 2$；\n- 若 $xy \\in E(G)$：\n  1) 若 $\\{x,y\\} \\cap \\{u,v\\} \\ne \\varnothing$（不妨设 $x = u$），则 $y$ 与 $u$ 邻接，由 $d_G(u,v) \\ge 4$ 知 $y$ 与 $v$ 不邻接，且 $u$ 与 $v$ 不邻接；于是在 $G^c$ 中 $xv, yv \\in E(G^c)$，$x - v - y$ 为长 $2$ 的路，即 $d_{G^c}(x,y) \\le 2$；\n  2) 若 $\\{x,y\\} \\cap \\{u,v\\} = \\varnothing$，则 $x, y$ 不可能分别邻接 $u$ 与 $v$（否则将形成长度为 $3$ 的路，与 $d_G(u,v) \\ge 4$ 矛盾）。因此，必有 $x, y$ 在 $G$ 中都不与 $u$ 邻接，或都不与 $v$ 邻接；即存在 $z \\in \\{u,v\\}$ 使得 $xz, yz \\notin E(G)$，从而在 $G^c$ 中 $x - z - y$ 是长度为 $2$ 的路，即 $d_{G^c}(x,y) \\le 2$。\n\n综上，$\\text{diam}(G^c) = \\max_{x,y} d_{G^c}(x,y) \\le 2 < 3$。",
      "note": "注意验证 $x=u$（或 $y=v$）的边界情况：$xy \\in E(G)$ 且 $x=u$ 时，$y$ 是 $u$ 的邻点，故 $y$ 与 $v$ 必不邻接（否则 $d_G(u,v)\\le 2$），且 $u$ 与 $v$ 不邻接，故此时必有 $v$ 在 $G^c$ 中同时邻接 $x$ 和 $y$。"
    },
    {
      "id": "ppt_ch07_18",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第39页7.5习题选解第4题（P216例7.20）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "树",
        "最大度",
        "叶子数下界"
      ],
      "question": "设 $G$ 是一棵树，且 $\\Delta(G) \\ge k$（$k \\ge 1$），证明：$G$ 中至少有 $k$ 个度为 $1$ 的顶点（叶子）。",
      "answer": "【证明】\n证法一（树分支法）：设 $v$ 是树 $G$ 中一个满足 $\\deg(v) = \\Delta(G) = d \\ge k$ 的顶点，与 $v$ 关联的边为 $e_1, e_2, \\dots, e_d$。由于 $G$ 是树，$G - v$ 恰好有 $d$ 个连通分支 $T_1, T_2, \\dots, T_d$，每棵 $T_i$ 都是一棵树。\n对每个分支 $T_i$（$1 \\le i \\le d$）：\n- 若 $T_i$ 是平凡树（单点），则该点在原树 $G$ 中只与 $v$ 相邻，度数为 $1$（是 $G$ 的叶子）；\n- 若 $T_i$ 是非平凡树，则 $T_i$ 在自身中至少有 $2$ 个叶子，其中至多只有 $1$ 个在原树 $G$ 中与 $v$ 相邻（由树无圈知每个 $T_i$ 恰有 $1$ 个顶点连向 $v$），故 $T_i$ 中至少还剩下 $1$ 个顶点不与 $v$ 相邻，其在 $G$ 中的度数仍为 $1$。\n因此，每个分支 $T_i$ 中至少贡献 $1$ 个 $G$ 的叶子，故 $G$ 至少有 $d \\ge k$ 个叶子。\n\n证法二（公式法，由例7.7）：当 $k=1$ 时显然成立（除非 $G=K_1$，但 $K_1$ 中 $\\Delta=0<1$；所以 $\\Delta \\ge 1$ 即非平凡树至少 $2$ 个叶子）。当 $k \\ge 2$ 时，由例7.7叶子数公式：\n$$n_1 = 2 + \\sum_{i=3}^{\\Delta} (i-2)n_i \\ge 2 + (\\Delta - 2) \\cdot 1 = \\Delta(G) \\ge k.$$",
      "note": "利用例7.7公式两行即可秒杀，结构也极清晰。"
    },
    {
      "id": "ppt_ch07_19",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第39页7.5习题选解第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "割点",
        "树",
        "生成树",
        "路"
      ],
      "question": "证明：恰有两个顶点不是割点的非平凡连通图是一条路。",
      "answer": "【证明】设 $G=(V,E)$ 是恰有两个顶点不是割点的非平凡连通图（$|V| \\ge 2$）。\n\n1. 先证 $G$ 是一棵树（反证法）：假设 $G$ 不是树，取 $G$ 的一棵生成树 $T$，则至少存在一条非树边 $e \\in E(G) \\setminus E(T)$。\n   - 若 $T$ 至少有 $3$ 个叶子，由于 $T$ 的每个叶子都不是 $T$ 的割点，从而也不是 $G$ 的割点，此时 $G$ 至少有 $3$ 个非割点，矛盾；\n   - 若 $T$ 恰好只有 $2$ 个叶子，则 $T$ 必是一条路 $P = v_1 v_2 \\dots v_p$。由于非树边 $e = v_i v_j$（$1 \\le i < j \\le p$）必满足 $j - i \\ge 2$，取路 $P$ 上介于 $v_i$ 与 $v_j$ 之间的任意一个中间顶点 $v_r$（$i < r < j$）。在 $T - v_r$ 中只分成两段，而边 $v_i v_j$ 恰好将这两段重新连通，故 $G - v_r$ 仍连通，即 $v_r$ 也不是 $G$ 的割点。加上两端点 $v_1, v_p$，$G$ 中至少有 $v_1, v_p, v_r$ 这 $3$ 个非割点，与题意矛盾！\n   因此，$G$ 必是一棵树。\n\n2. 再证树 $G$ 是一条路：由于树 $G$ 的所有叶子都不是割点，故 $G$ 最多只能有 $2$ 个叶子；又非平凡树至少有 $2$ 个叶子，故树 $G$ 恰有 $2$ 个叶子。由第7章第4题（若 $\\Delta(G) \\ge 3$ 则至少有 $3$ 个叶子），知 $\\Delta(G) \\le 2$。一个最大度不超过 $2$ 的树只能是一条路。",
      "note": "也可以直接取 $G$ 的极大不包含割点的性质或直接用生成树 $T$ 的非树边构造第 $3$ 个非割点，非常严谨。"
    },
    {
      "id": "ppt_ch07_20",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第40页7.5习题选解第6题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "桥",
        "3次图",
        "握手定理",
        "图构造"
      ],
      "question": "证明：有一条桥的 $3$ 次（$3$-正则）简单图中至少有 $10$ 个顶点；并且构造一个恰好有 $10$ 个顶点的有桥 $3$ 次图。",
      "answer": "【证明与构造】\n(1) 证明顶点数至少为 $10$：\n设 $G$ 是有桥 $e = uv$ 的 $3$-正则简单图。删去桥 $e$ 后，$G - e$ 恰有两个连通分支 $G_1$ 和 $G_2$（不妨设 $u \\in V(G_1)$，$v \\in V(G_2)$）。\n在 $G_1$ 中，顶点 $u$ 的度数为 $2$，其余 $|V(G_1)| - 1$ 个顶点的度数均为 $3$。由握手定理，$G_1$ 中奇度顶点的个数为偶数，即 $|V(G_1)| - 1$ 为偶数，故 $|V(G_1)|$ 必为**奇数**。\n讨论 $|V(G_1)|$ 的可能值：\n- 若 $|V(G_1)| = 1$：此时只有孤立点 $u$，其在 $G_1$ 中度为 $0 \\ne 2$，矛盾；\n- 若 $|V(G_1)| = 3$：此时 $G_1$ 是 $3$ 阶简单图，其顶点的最大可能度数为 $2$，不可能含有度数为 $3$ 的顶点，矛盾！\n故 $|V(G_1)| \\ge 5$。对称地，$|V(G_2)| \\ge 5$。因此，$G$ 的总顶点数 $|V(G)| = |V(G_1)| + |V(G_2)| \\ge 5 + 5 = 10$。\n\n(2) 构造 $10$ 个顶点的有桥 $3$ 次图：\n- 令 $V(G_1) = \\{u, a_1, a_2, a_3, a_4\\}$，在 $\\{a_1, a_2, a_3, a_4\\}$ 上构成完全图 $K_4$ 后删去边 $a_1 a_2$，再加入边 $u a_1, u a_2$（此时 $u$ 度为 $2$，$a_1, a_2, a_3, a_4$ 度均为 $3$）；\n- 对称地构造 $V(G_2) = \\{v, b_1, b_2, b_3, b_4\\}$（$K_4$ 删去 $b_1 b_2$ 后连 $v b_1, v b_2$）；\n- 连接桥 $e = uv$，所得图 $G$ 恰好有 $10$ 个顶点，每个顶点度均为 $3$，且 $uv$ 是桥。",
      "note": "这是“奇偶分析+最小简单图度界”的绝佳结合，构造出的 $10$ 顶点图也是唯一（同构意义下）最小的有桥 $3$ 次简单图。"
    },
    {
      "id": "ppt_ch07_21",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第40页7.5习题选解第7题（P217例7.22）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "生成树",
        "基本圈",
        "破圈法"
      ],
      "question": "证明：连通图 $G=(V,E)$ 的任意一条边必是它的某个生成树的一条边。",
      "answer": "【证明】因为 $G=(V,E)$ 是连通图，所以 $G$ 至少有一棵生成树 $T$。任取一条边 $e = uv \\in E(G)$，分两种情况讨论：\n- 情形 1：若 $e \\in E(T)$，则 $T$ 本身就是包含 $e$ 的一棵生成树；\n- 情形 2：若 $e \\notin E(T)$，将 $e$ 加入 $T$ 中形成 $T + e$。因为 $T$ 中已存在连接 $u$ 和 $v$ 的唯一路 $P$，故 $T + e$ 中恰有唯一的圈 $C = P + e$。在该圈 $C$ 中任取一条不同于 $e$ 的边 $e' \\in E(P)$，从 $T + e$ 中删去 $e'$ 得到 $T' = T + e - e'$。\n  由于删去了唯一圈上的边 $e'$，$T'$ 既保持连通又无圈，且包含 $G$ 的全部顶点，故 $T'$ 是 $G$ 的一棵包含边 $e$ 的生成树。",
      "note": "也可从包含单边 $e$ 的无圈边集出发（如贪心扩充为极大无圈连通生成子图），用 $T+e-e'$ 的初等圈交换证法最直观。"
    },
    {
      "id": "ppt_ch07_22",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第41页7.5习题选解第8题（P217例7.22）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "生成树",
        "桥",
        "充要条件"
      ],
      "question": "设 $G=(V,E)$ 是连通图，$e \\in E$，证明：$e$ 属于 $G$ 的所有生成树 $\\iff e$ 是 $G$ 的桥。",
      "answer": "【证明】\n($\\Rightarrow$) 逆否证明（假设 $e$ 不是桥）：若 $e$ 不是 $G$ 的桥，则 $G - e$ 仍然连通，于是连通图 $G - e$ 必存在一棵生成树 $T$。显然 $T$ 也是 $G$ 的生成树，且 $T$ 不含边 $e$，与“$e$ 属于 $G$ 的所有生成树”矛盾！故 $e$ 必是 $G$ 的桥。\n\n($\\Leftarrow$) 假设 $e$ 是 $G$ 的桥，则 $G - e$ 不连通。因此 $G - e$ 不可能存在生成树，即 $G$ 的任何生成树都不可能只用 $E \\setminus \\{e\\}$ 中的边构成，从而 $G$ 的每一棵生成树都必须包含边 $e$。",
      "note": "与第7题合起来看：$e$ 属于至少一棵生成树 $\\iff e \\in E$（对连通图恒成立）；$e$ 属于所有生成树 $\\iff e$ 是桥；同理 $e$ 不在任何生成树中 $\\iff e$ 是自环（对于简单图不存在）。"
    },
    {
      "id": "ppt_ch07_23",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭《离散数学》第7章PPT第42页7.5习题选解第9题（P217例7.25）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "正则2元树",
        "路径长度",
        "数学归纳法",
        "双计数"
      ],
      "question": "设 $T$ 是一个正则 $2$ 元树，它有 $i$ 个内顶点（出度均为 $2$）。如果 $E$ 为所有内顶点的深度之和，$I$ 为所有叶顶点的深度之和，证明：\n$$I = E + 2i.$$",
      "answer": "【证明】\n证法一（数学归纳法）：对内顶点数 $i$（$i \\ge 0$）施归纳。\n- 奠基（$i=0$）：树 $T$ 只有 $1$ 个根结点（同时也是叶子），深度为 $0$，此时 $I = 0, E = 0$，显然 $I = E + 2 \\times 0$；当 $i=1$ 时，根（深度 $0$）连两个叶子（深度各为 $1$），$I = 2, E = 0$，$I = E + 2 \\times 1$ 成立。\n- 归纳假设：假设对所有内顶点数小于 $i$（$i \\ge 1$）的正则 $2$ 元树结论成立。\n- 归纳递推：设 $T$ 有 $i \\ge 1$ 个内顶点，则根结点是内顶点。去掉根结点及其两条出边，得到左、右两棵正则 $2$ 元子树 $T_1$ 和 $T_2$，设它们分别有 $i_1, i_2$ 个内顶点（$i_1 + i_2 = i - 1$），记 $T_1, T_2$ 自身的内顶点深度和为 $E_1, E_2$，叶顶点深度和为 $I_1, I_2$，叶个数为 $l_1, l_2$。\n  在原树 $T$ 中，子树的每个顶点深度均增加 $1$（根本身深度为 $0$），且正则 $2$ 元树满足叶数比内顶点数多 $1$（即 $l_1 = i_1 + 1, l_2 = i_2 + 1$）。于是\n  $$I = (I_1 + l_1) + (I_2 + l_2), \\qquad E = 0 + (E_1 + i_1) + (E_2 + i_2).$$\n  由归纳假设 $I_1 = E_1 + 2i_1$，$I_2 = E_2 + 2i_2$，代入上式得\n  $$I = (E_1 + 2i_1 + i_1 + 1) + (E_2 + 2i_2 + i_2 + 1) = (E_1 + i_1 + E_2 + i_2) + 2(i_1 + i_2 + 1) = E + 2i.$$\n\n证法二（边贡献双计数法）：正则 $2$ 元树中叶结点数总是比内结点数多 $1$（且对任意以 $v$ 为根的子树 $T_v$，其叶结点数 $l_v$ 与内结点数 $i_v$ 亦满足 $l_v - i_v = 1$）。\n每个顶点 $x$ 的深度等于根到 $x$ 路径上的边数，因此一条边 $e = (u, v)$（$u$ 为父结点，$v$ 为子结点）在计算所有叶结点深度之和 $I$ 时被计入了 $l_v$ 次，而在计算所有内结点深度之和 $E$ 时被计入了 $i_v$ 次。\n由于对每条边都有 $l_v - i_v = 1$，故计算 $I$ 时每条边都恰好比计算 $E$ 时多被计算 $1$ 次。又 $T$ 共有 $2i$ 条边，因此\n$$I - E = 2i \\times 1 = 2i \\implies I = E + 2i.$$",
      "note": "注意符号习惯差异：国内多数算法教材常用 $I$ 表示内部路径长度（内顶点深度和）、$E$ 表示外部路径长度（叶顶点深度和），此时公式写作 $E = I + 2i$；而本课程教材（P217例7.25）及PPT中将 $E$ 与 $I$ 的字母含义正好相反，写为 $I = E + 2i$，做题时务必看清题干中 $E$ 和 $I$ 的定义。"
    },
    {
      "id": "old_2020gt_07",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "exam_old",
      "source_detail": "2020春哈工大《集合论与图论》期末试题 第7题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "树",
        "最小度",
        "子图同构",
        "数学归纳法"
      ],
      "question": "设 $T$ 是一个 $k+1$ 个顶点的树。证明：如果简单图 $G$ 的最小度 $\\delta(G) \\ge k$，则 $G$ 有一个同构于 $T$ 的子图。（6分）",
      "answer": "【参考解答】\n对 $k$（树 $T$ 的边数）施数学归纳法：\n- **归纳基础**：当 $k = 0$ 时，$T$ 仅含 $1$ 个顶点，$G$ 非空且 $\\delta(G) \\ge 0$，显然含同构于 $T$ 的子图。（当 $k = 1$ 时，$T \\cong K_2$，$\\delta(G) \\ge 1$ 意味着 $G$ 至少有一条边，故含同构于 $K_2$ 的子图。）\n- **归纳假设**：假设当 $T'$ 是 $k$ 个顶点的树时，任意满足 $\\delta(G) \\ge k - 1$ 的简单图 $G$ 均含有同构于 $T'$ 的子图。\n- **归纳步骤**：设 $T$ 有 $k+1$ 个顶点（$k \\ge 1$），且 $\\delta(G) \\ge k$。因为 $T$ 是至少有 $2$ 个顶点的树，所以 $T$ 中必存在至少一个树叶（$1$ 度顶点）$u$，设 $u$ 在 $T$ 中唯一的邻点为 $w$。令 $T' = T - u$，则 $T'$ 是一个有 $k$ 个顶点的树。\n  由于 $\\delta(G) \\ge k > k - 1$，由归纳假设，$G$ 中存在一个子图 $H'$ 同构于 $T'$。设同构映射为 $\\phi: V(T') \\to V(H')$，并记 $v = \\phi(w) \\in V(H')$。\n  在图 $G$ 中，顶点 $v$ 的度数满足 $d_G(v) \\ge \\delta(G) \\ge k$。而 $|V(H')| = k$，除去 $v$ 本身外，$V(H')$ 中至多只有 $k - 1$ 个顶点，故 $v$ 在 $V(H')$ 中至多有 $k - 1$ 个邻接点。因此，在 $V(G) \\setminus V(H')$ 中必存在至少一个顶点 $z$ 与 $v$ 相邻。\n  将顶点 $z$ 与边 $vz$ 加入子图 $H'$ 得到子图 $H$，并把 $\\phi$ 延拓为 $\\phi(u) = z$，即得 $H \\cong T$。由数学归纳法得证。",
      "note": "图论经典归纳证明！由此可立即推出：若 $\\delta(G) \\ge k$，则 $G$ 包含一切 $k+1$ 阶树。"
    },
    {
      "id": "old_2021gt_02",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "exam_old",
      "source_detail": "2021秋哈工大《集合论与图论》期末试卷（回忆版）填空题第4题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "森林",
        "树",
        "握手定理"
      ],
      "question": "已知一个森林（树的数量大于 $1$），其有 $7$ 个叶子，$3$ 个 $2$ 度顶点，$1$ 个 $3$ 度顶点，并且有至少一个 $4$ 度（或以上）顶点，求其树的数量与顶点数量。",
      "answer": "【参考解答】\n设该森林共有 $k$ 棵树（已知 $k \\ge 2$），除 $7$ 个叶子（$1$ 度顶点）、$3$ 个 $2$ 度顶点、$1$ 个 $3$ 度顶点外，设度数 $\\ge 4$ 的顶点共有 $x$ 个（已知 $x \\ge 1$），它们的度数分别为 $d_1, \\dots, d_x$（$d_i \\ge 4$）。注意森林中有多棵树（$k \\ge 2$）也可能存在孤立点（$0$ 度顶点），设 $0$ 度顶点有 $z \\ge 0$ 个。\n- 总顶点数 $n = z + 7 + 3 + 1 + x = 11 + x + z$；\n- 森林的总边数 $m = n - k = 11 + x + z - k$；\n- 由握手定理：\n  $$2m = 0 \\cdot z + 7 \\times 1 + 3 \\times 2 + 1 \\times 3 + \\sum_{i=1}^x d_i \\ge 16 + 4x.$$\n将 $m = 11 + x + z - k$ 代入上式得：\n$$22 + 2x + 2z - 2k \\ge 16 + 4x \\implies 2x + 2k - 2z \\le 6 \\implies x + k - z \\le 3.$$\n由于每棵孤立点树有 $1$ 个顶点而无叶子，其余 $k - z$ 棵非平凡树中若树叶总数为 $7$，则非孤立点树最多有 $\\lfloor 7/2 \\rfloor = 3$ 棵，且若无 $0$ 度顶点（常规题意中树皆非平凡树，$z=0$），则由 $x \\ge 1,\\ k \\ge 2,\\ x+k \\le 3$ 得唯一解：$x = 1,\\ k = 2$，且唯一这个度数 $\\ge 4$ 的顶点度数恰为 $4$。\n（注：即使允许孤立点，每增加 $1$ 个孤立点 $z$ 必同时增加 $1$ 棵树 $k$，即 $k - z$ 不变，仍得 $x + (k-z) \\le 3 \\implies x=1, k-z=2$；在常规无孤立点森林假设下 $z=0$，故树的数量为 $2$，顶点数量为 $11 + 1 = 12$。）",
      "note": "森林边数公式 $m = n - k$ 与握手定理联立的经典代数不等式题。"
    },
    {
      "id": "old_2021gt_08",
      "chapter": 7,
      "chapter_name": "第7章 树和割集",
      "source_type": "exam_old",
      "source_detail": "2021秋哈工大《集合论与图论》期末试卷（回忆版）大题第4题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "哈夫曼编码",
        "最优二叉树",
        "带权路径长度"
      ],
      "question": "现有字母 $a, b, c, d, e, f, g, h$ 出现频率如下：$30\\%, 15\\%, 15\\%, 10\\%, 10\\%, 9\\%, 6\\%, 5\\%$。\n(1) 求其哈夫曼编码；\n(2) 画出其哈夫曼树（用文字描述树结构）；\n(3) 如果有 $100$ 个这些字母要传输，至少要传输多少个二进制数字？（10分）",
      "answer": "【参考解答】\n(1)(2) 将频率乘以 $100$ 转化为权值：$a:30, b:15, c:15, d:10, e:10, f:9, g:6, h:5$。按哈夫曼算法每次合并最小的两个权值：\n- 合并 $h(5), g(6) \\to N_1(11)$；剩余权值：$30, 15, 15, 11, 10, 10, 9$；\n- 合并 $f(9), e(10) \\to N_2(19)$；剩余权值：$30, 19, 15, 15, 11, 10$；\n- 合并 $d(10), N_1(11) \\to N_3(21)$；剩余权值：$30, 21, 19, 15, 15$；\n- 合并 $b(15), c(15) \\to N_4(30)$；剩余权值：$30, 30, 21, 19$；\n- 合并 $N_2(19), N_3(21) \\to N_5(40)$；剩余权值：$40, 30, 30$；\n- 合并 $a(30), N_4(30) \\to N_6(60)$；剩余权值：$60, 40$；\n- 合并 $N_5(40), N_6(60) \\to \\text{根 } R(100)$。\n\n（树结构描述：根 $R(100)$ 左子树为 $N_5(40)$、右子树为 $N_6(60)$；$N_5(40)$ 左为 $N_2(19)$、右为 $N_3(21)$；$N_2(19)$ 左为 $f(9)$、右为 $e(10)$；$N_3(21)$ 左为 $d(10)$、右为 $N_1(11)$；$N_1(11)$ 左为 $h(5)$、右为 $g(6)$；$N_6(60)$ 左为 $a(30)$、右为 $N_4(30)$；$N_4(30)$ 左为 $b(15)$、右为 $c(15)$。约定左分支标 `0`、右分支标 `1`。）\n\n由此得到一组哈夫曼编码（编码不唯一，码长分布唯一）：\n- $a(30)$: `10`（长 2）\n- $b(15)$: `110`（长 3）\n- $c(15)$: `111`（长 3）\n- $d(10)$: `010`（长 3）\n- $e(10)$: `001`（长 3）\n- $f(9)$: `000`（长 3）\n- $g(6)$: `0111`（长 4）\n- $h(5)$: `0110`（长 4）\n\n(3) 传输 $100$ 个按上述频率分布的字母，所需最少二进制位数即带权路径长度 $WPL$：\n$$WPL = 30\\times 2 + (15 + 15 + 10 + 10 + 9)\\times 3 + (6 + 5)\\times 4 = 60 + 59\\times 3 + 11\\times 4 = 60 + 177 + 44 = 281\\text{ 位}.$$\n故至少要传输 $281$ 个二进制数字。",
      "note": ""
    },
    {
      "id": "exam_2023a_f06",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》二、填空题第6题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "相异代表系",
        "Hall定理"
      ],
      "question": "请给出集合 $S_1 = \\{1,2,3\\}$，$S_2 = \\{1,3\\}$，$S_3 = \\{1,3\\}$，$S_4 = \\{3,4,5\\}$ 的一个相异代表系：________。",
      "answer": "$2, 1, 3, 4$（或 $2, 1, 3, 5$、$2, 3, 1, 4$、$2, 3, 1, 5$）。",
      "note": "原卷答案印刷中误列了一个“$1,3,1,4$”（元素 $1$ 重复出现，不符合相异要求），答题时应选四个互异元素。"
    },
    {
      "id": "exam_2023a_s05",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》三、简答题第5题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "最小生成树",
        "Kruskal算法",
        "Prim算法",
        "最大流与最小割"
      ],
      "question": "(1) 给出一种求最小生成树的算法的基本思想。\n(2) 给定如图 4 所示的一个运输网络，假设 $v_1$ 为源点，$v_6$ 为汇点，请为该网络找出一个最大流和一个最小割。（注：见原卷图 4，网络顶点集 $\\{v_1, v_2, v_3, v_4, v_5, v_6\\}$，边与容量为：$v_1v_2: 7$, $v_1v_3: 8$, $v_2v_4: 6$, $v_2v_5: 9$, $v_3v_4: 5$, $v_3v_6: 4$, $v_4v_5: 7$, $v_4v_6: 5$, $v_5v_6: 6$。）",
      "answer": "(1) 任选以下一种算法即可（输入为赋权连通图 $G = (V, E, w)$，$w: E \\to \\mathbb{R}_+$，输出为 $G$ 的最小生成树 $T$）：\n① **Kruskal 算法**：$1^\\circ$ 将 $G$ 的所有边按权值从小到大排序；$2^\\circ$ 依次选取当前权值最小的边，若与已选出的边不形成圈则加入，若形成圈则跳过；如此进行，直到选出 $p - 1$ 条边为止，得到的子图 $T = (V, E_1)$ 即为最小生成树。\n② **Prim 算法**：$1^\\circ$ 任取一个顶点 $v_1$；$2^\\circ$ 选一个与 $v_1$ 关联的权最小的边 $v_1v_2$；$3^\\circ$ 选一个与 $v_1$ 或 $v_2$ 关联（另一端点不在已选点集中）的权最小的边；如此反复扩充顶点集，直到得到一个包含所有 $p$ 个顶点的生成树为止。\n③ **管梅谷破圈法**：$1^\\circ$ 任取 $G$ 的一个圈 $C_1$，去掉 $C_1$ 中权最大的一条边（破圈）；$2^\\circ$ 不断破圈，直到 $G$ 中无圈为止。\n\n(2) 如图 4-1 所示，该网络的一个最大流（流量值为 $15$）为：\n- $f(v_1, v_2) = 7$，$f(v_1, v_3) = 8$；\n- $f(v_2, v_4) = 5$，$f(v_2, v_5) = 2$；\n- $f(v_3, v_4) = 4$，$f(v_3, v_6) = 4$；\n- $f(v_4, v_5) = 4$，$f(v_4, v_6) = 5$；\n- $f(v_5, v_6) = 6$。\n其最小割为 $\\{v_1v_2, v_1v_3\\}$（对应点划分 $(\\{v_1\\}, \\{v_2, v_3, v_4, v_5, v_6\\})$），容量为 $7 + 8 = 15$。",
      "note": ""
    },
    {
      "id": "exam_2024sim_c05",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》一、选择题第5题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "边连通度",
        "完全图"
      ],
      "question": "从无向完全图 $K_p$（$p \\ge 3$）中删除至少_____条边后，所得的图可以成为非连通图。\nA. $1$\nB. $p$\nC. $p - 1$\nD. 以上结果都不对",
      "answer": "C。完全图 $K_p$ 的边连通度 $\\lambda(K_p) = p - 1$（删除与某个顶点关联的全部 $p-1$ 条边即可孤立该顶点）。",
      "note": ""
    },
    {
      "id": "exam_2024sim_s05",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》三、简答题第5题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "最大流",
        "Ford-Fulkerson方法",
        "最大匹配",
        "最小点覆盖"
      ],
      "question": "(1) 给出一种求解最大流问题的算法的基本思想。\n(2) 请给出如图 3 所示的图的一个最大匹配和一个最小覆盖。（注：见原卷图 3，无向图 $G$ 有 $7$ 个顶点 $v_1, v_2, v_3, v_4, v_5, v_6, v_7$，边集为 $\\{v_1v_2, v_2v_3, v_1v_4, v_1v_7, v_3v_5, v_3v_6, v_4v_6, v_5v_7, v_6v_7\\}$。）",
      "answer": "(1) **Ford-Fulkerson 方法**：\n1. 将每条边的初始流量设置为 $0$；\n2. 在残存网络中寻找一条从源点到汇点的增广路；\n3. 计算该增广路的瓶颈容量（即路径上残存容量的最小值），确定可增广的最大流量；\n4. 沿此增广路更新各边的流量，并更新残存网络；\n5. 重复步骤 2–4，直至残存网络中找不到新的增广路，算法结束。\n\n(2) 图 3 所示的图的一个最大匹配为 $\\{v_1v_7, v_3v_5, v_4v_6\\}$（基数为 $3$），一个最小点覆盖为 $\\{v_1, v_3, v_6, v_7\\}$（基数为 $4$）。",
      "note": ""
    },
    {
      "id": "exam_2025wt_05",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "exam_main",
      "source_detail": "《2025秋问天讲师团模拟试题》一、解答题第5题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "最小生成树",
        "最大流",
        "最小割",
        "Ford-Fulkerson方法"
      ],
      "question": "I. 给出一种求最小生成树的算法的基本思想；\nII. 给定一个运输网络，$s$ 是源点，$t$ 是汇点，为这张网络求出一个最大流和一个最小割。（注：原卷图中有向网络含 $9$ 个顶点 $s, v_1, v_2, v_3, v_4, v_5, v_6, v_7, t$，有向弧与容量为：$(s, v_1):5$, $(s, v_4):2$, $(s, v_6):8$, $(v_1, v_2):4$, $(v_1, v_4):6$, $(v_2, v_3):9$, $(v_4, v_3):7$, $(v_4, v_5):5$, $(v_6, v_4):5$, $(v_6, v_7):4$, $(v_5, v_7):1$, $(v_3, t):5$, $(v_5, t):4$, $(v_7, t):3$，此外还有一条弧 $(v_4, v_7)$ 在原图中未标出容量数值。）",
      "answer": "【参考解答】\nI. **Kruskal 算法**基本思想（亦可答 Prim 算法或破圈法）：\n输入连通赋权图 $G = (V, E, w)$，其中 $|V| = p$。\n1. 将图 $G$ 的所有边按权值从小到大排序；\n2. 从权值最小的边开始依次考察每条边：若该边加入当前已选边集后不形成圈，则将其选入；若形成圈，则舍弃跳过；\n3. 重复步骤 2，直到选出 $p - 1$ 条边为止，所选边与全部顶点构成的生成子图即为 $G$ 的一棵最小生成树。\n\nII. 尽管原图中弧 $(v_4, v_7)$ 漏标容量，但不影响最大流与最小割的取值（汇点 $t$ 的三条入弧总容量为 $5 + 4 + 3 = 12$，且令 $(v_4, v_7)$ 流量取 $0$ 即可使入 $t$ 的三条弧全部饱和）：\n1. **一个最大流**（总流量 $v(f) = 12$）：\n   - $f(s, v_1) = 5$，$f(s, v_4) = 2$，$f(s, v_6) = 5$；\n   - $f(v_1, v_2) = 4$，$f(v_1, v_4) = 1$；\n   - $f(v_2, v_3) = 4$；\n   - $f(v_6, v_4) = 2$，$f(v_6, v_7) = 3$；\n   - $f(v_4, v_3) = 1$，$f(v_4, v_5) = 4$，$f(v_4, v_7) = 0$；\n   - $f(v_5, v_7) = 0$；\n   - $f(v_3, t) = 5$，$f(v_5, t) = 4$，$f(v_7, t) = 3$。\n   易核每条弧均满足 $0 \\le f(e) \\le c(e)$，各中间顶点均流量守恒，总流量为 $5 + 4 + 3 = 12$。\n2. **一个最小割**：取点集划分 $(S, T)$，其中 $S = \\{s, v_1, v_2, v_3, v_4, v_5, v_6, v_7\\}$，$T = \\{t\\}$，割集为 $\\{(v_3, t), (v_5, t), (v_7, t)\\}$，割容量为 $5 + 4 + 3 = 12$，与最大流相等。",
      "note": "原图勘误记录：第 3 页运输网络中存在有向弧 $(v_4, v_7)$ 未标注容量，不过因为经过 $(v_6, v_7)$（容量 $4$）即足够饱和 $(v_7, t)$（容量 $3$），故无论 $(v_4, v_7)$ 容量为何值（$\\ge 0$），最大流恒为 $12$，最小割均为 $\\{(v_3,t),(v_5,t),(v_7,t)\\}$。"
    },
    {
      "id": "exam_2025wt_06",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "exam_main",
      "source_detail": "《2025秋问天讲师团模拟试题》一、解答题第6题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "点连通度",
        "边连通度",
        "正则图",
        "Petersen图",
        "哈密顿图"
      ],
      "question": "设 $G$ 是一张简单连通图。\nI. 在 $G$ 是 $r$ 次图（即 $r$-正则图）的情况下，如果 $\\kappa(G) = 1$，证明：\n$$\\lambda(G) \\le \\left\\lfloor \\frac{r}{2} \\right\\rfloor.$$\nII. 说明 Peterson 图（即 Petersen 图）不是 Hamilton 图。（注：原卷附图为标准 $10$ 阶 $3$-正则 Petersen 图：外圈为 $5$-圈 $v_1v_2v_3v_4v_5v_1$，内圈为五角星 $u_1u_3u_5u_2u_4u_1$，另有 $5$ 条轮辐边 $v_iu_i$，$i=1,2,3,4,5$。）",
      "answer": "【参考解答】\nI. 【证明】因为 $\\kappa(G) = 1$，所以 $G$ 中存在割点 $v$。于是 $G - v$ 至少有两个连通分支，记其中一个连通分支的顶点集为 $V_1$，其余所有连通分支的顶点集之并记为 $V_2$（$V_1 \\ne \\varnothing, V_2 \\ne \\varnothing$）。\n顶点 $v$ 在 $G$ 中的度数为 $r$，因此 $v$ 与 $V_1$ 之间的边数加上 $v$ 与 $V_2$ 之间的边数等于 $r$。由抽屉原理，这两者中至少有一个不超过 $\\lfloor r/2 \\rfloor$，不妨设 $v$ 与 $V_1$ 之间的边集 $E_1$ 满足 $|E_1| \\le \\lfloor r/2 \\rfloor$。\n由于在 $G$ 中 $V_1$ 与 $V_2$ 之间没有边，删去边集 $E_1$ 后，$V_1$ 与 $V_2 \\cup \\{v\\}$ 之间没有任何边相连（$V_1 \\ne \\varnothing$ 且 $v \\in V_2 \\cup \\{v\\} \\ne \\varnothing$），故 $G - E_1$ 不连通。\n因此边连通度 $\\lambda(G) \\le |E_1| \\le \\left\\lfloor \\frac{r}{2} \\right\\rfloor$。\n\nII. 【证明】设 Petersen 图外圈为 $v_1 v_2 v_3 v_4 v_5 v_1$，内圈为 $u_1 u_3 u_5 u_2 u_4 u_1$，轮辐边集为 $S = \\{v_i u_i \\mid 1 \\le i \\le 5\\}$。\n采用反证法。假设 Petersen 图存在一条哈密顿圈 $C$（含 $10$ 条边），则余下的 $5$ 条边 $M = E(G) \\setminus E(C)$ 使每个顶点的度数恰好为 $3 - 2 = 1$，即 $M$ 是一个完美匹配（$1$-因子）。\n由于 $C$ 既要经过外圈又要经过内圈，且是连通闭圈，故 $C$ 中包含的轮辐边数 $|C \\cap S|$ 必为正偶数，即 $|C \\cap S| = 2$ 或 $4$：\n- **情况 1：$|C \\cap S| = 2$**。设 $C \\cap S = \\{v_i u_i, v_j u_j\\}$（$i \\ne j$）。\n  - 若 $v_i, v_j$ 在外圈相邻（不妨设 $i=1, j=2$）：若 $v_1 v_2 \\in E(C)$，则余下 $v_3, v_4, v_5$ 在 $C$ 中必全连外圈边，将导致 $v_1$ 或 $v_2$ 度数超限或分裂；故 $v_1 v_2 \\notin E(C)$，外圈其余 $4$ 条边全在 $C$ 中。此时 $M$ 中包含 $v_1 v_2$ 及三条轮辐 $v_3u_3, v_4u_4, v_5u_5$，为使 $M$ 成为完美匹配，余下的 $u_1$ 与 $u_2$ 必须在 $M$ 中相邻，即 $u_1 u_2 \\in E(G)$，但内圈中 $u_1$ 与 $u_2$ 并不相邻，矛盾！\n  - 若 $v_i, v_j$ 在外圈不相邻（不妨设 $i=1, j=3$）：则 $v_2, v_4, v_5$ 均无轮辐边在 $C$ 中，因此它们在外圈的邻边必全在 $C$ 中，即外圈全部 $5$ 条边都在 $C$ 中，构成了一个 $5$-圈，无法构成长度为 $10$ 的哈密顿圈，矛盾！\n- **情况 2：$|C \\cap S| = 4$**。不妨设唯一不在 $C$ 中的轮辐边是 $v_1 u_1$，即 $v_1 u_1 \\in M$。\n  - 外圈剩余 $4$ 个顶点 $\\{v_2, v_3, v_4, v_5\\}$ 必须在 $M$ 中两两匹配，唯一可行的是 $\\{v_2 v_3, v_4 v_5\\} \\subseteq M$，从而外圈留在 $C$ 中的边为 $\\{v_1 v_2, v_3 v_4, v_5 v_1\\}$。\n  - 内圈 $u_1 u_3 u_5 u_2 u_4 u_1$ 去掉 $u_1$ 后是路 $u_3 - u_5 - u_2 - u_4$，其在 $M$ 中的唯一完美匹配为 $\\{u_3 u_5, u_2 u_4\\} \\subseteq M$，从而内圈留在 $C$ 中的边为 $\\{u_1 u_3, u_5 u_2, u_4 u_1\\}$。\n  - 于是 $C$ 中必包含闭圈 $v_1 - v_2 - u_2 - u_5 - v_5 - v_1$（长度为 $5$），与 $C$ 是长度为 $10$ 的圈矛盾！\n综上，Petersen 图不存在哈密顿圈，即不是 Hamilton 图。",
      "note": ""
    },
    {
      "id": "hw_ch08_01",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "hw_26fall",
      "source_detail": "26秋第8章作业第1题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "点连通度",
        "最小度",
        "k-连通图"
      ],
      "question": "设 $G$ 是一个有 $p$ 个顶点的图，$\\delta(G) \\ge \\frac{p+k-1}{2}$，试证：$G$ 是 $k$-连通的。",
      "answer": "【证明】从 $G$ 中任意删去 $k-1$ 个顶点得到图 $G_1=(V_1, E_1)$（若 $p \\le k-1$，注意到 $\\delta(G) \\le p-1$ 与 $\\delta(G) \\ge (p+k-1)/2$ 蕴含 $k \\le p-1$，故 $G_1$ 至少有 $2$ 个顶点）。设 $G_1$ 是 $(p_1, q_1)$ 图，其中 $p_1 = p - (k - 1) = p - k + 1$。\n\n因为删去 $k-1$ 个顶点时，每个保留顶点的度数至多减少 $k-1$，所以在 $G_1$ 中有\n$$\\delta(G_1) \\ge \\delta(G) - (k - 1) \\ge \\frac{p + k - 1}{2} - (k - 1) = \\frac{p - k + 1}{2} = \\frac{p_1}{2}.$$\n由 $\\delta(G_1) \\ge \\frac{p_1}{2}$ 可知 $G_1$ 中任意两个不相邻顶点的度数之和 $\\ge p_1$（必有公共邻接点），从而 $G_1$ 必定连通。\n\n因为从 $G$ 中任意删去 $k-1$ 个顶点所得图均连通，所以 $\\kappa(G) \\ge k$，即 $G$ 是 $k$-连通的。",
      "note": "与23级第8章作业第1题完全一致。"
    },
    {
      "id": "hw_ch08_02",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "hw_26fall",
      "source_detail": "26秋第8章作业第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "三次图",
        "点连通度",
        "边连通度",
        "Whitney不等式"
      ],
      "question": "设 $G$ 是一个三次图，试证：$\\kappa(G) = \\lambda(G)$。",
      "answer": "【证明】如果 $G$ 不连通，则 $\\kappa(G) = \\lambda(G) = 0$。\n\n设 $G$ 连通。因为 $G$ 是 $3$-正则图（三次图），所以 $\\delta(G) = 3$。由 Whitney 不等式 $\\kappa(G) \\le \\lambda(G) \\le \\delta(G)$ 可知 $\\kappa(G) \\le 3$，分以下三种情况讨论：\n1. 若 $\\kappa(G) = 3$，则由 $3 = \\kappa(G) \\le \\lambda(G) \\le \\delta(G) = 3$ 可知，$\\kappa(G) = \\lambda(G) = 3$；\n2. 若 $\\kappa(G) = 1$，则由本章第 $3$ 题（对 $r$-正则图且 $\\kappa(G)=1$，有 $\\lambda(G) \\le \\lfloor r/2 \\rfloor$）可知 $\\lambda(G) \\le \\lfloor 3/2 \\rfloor = 1$，又因为 $G$ 连通故 $\\lambda(G) \\ge 1$，所以 $\\kappa(G) = \\lambda(G) = 1$；\n3. 若 $\\kappa(G) = 2$，假设 $\\lambda(G) \\neq 2$，由 $2 = \\kappa(G) \\le \\lambda(G) \\le 3$ 知必有 $\\lambda(G) = 3$。另一方面，因 $\\kappa(G)=2$，存在 $2$ 个顶点 $\\{u, v\\}$ 使 $G-u-v$ 不连通，分枝记为 $G_1$ 与 $G_2$。由于 $G$ 是 $3$-正则图，$u$（或 $v$）连向 $G_1$ 与 $G_2$ 之一至多只有 $1$ 条边（否则至多有 3 条边，按鸽巢原理在 $G_1, G_2$ 中必有一侧至多得到 $1$ 条边；即使 $u$ 向 $G_1$ 连 $2$ 条、$G_2$ 连 $1$ 条，若 $v$ 向 $G_1$ 连 $2$ 条、$G_2$ 连 $1$ 条，则断开 $u,v$ 连向 $G_2$ 的这 $2$ 条边即得大小为 $2$ 的边割，故 $\\lambda(G) \\le 2$；若 $u,v$ 相邻且均向某侧连 $1$ 条边，同样存在大小为 $2$ 的边割）。因此必有 $\\lambda(G) = 2$，从而 $\\kappa(G) = \\lambda(G) = 2$。\n\n综上，对任何三次图 $G$ 均有 $\\kappa(G) = \\lambda(G)$。",
      "note": "26秋原文“k(G) = (G)”中 λ 和 κ 因Symbol字体导出丢失；注意第3种情况也可结合解答PDF图8-1的4种3-正则图结构说明。"
    },
    {
      "id": "hw_ch08_03",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "hw_26fall",
      "source_detail": "26秋第8章作业第3题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "正则图",
        "点连通度",
        "边连通度",
        "抽屉原理"
      ],
      "question": "设 $r \\ge 2$，$G$ 是 $r$-正则图且 $\\kappa(G)=1$。试证：$\\lambda(G) \\le \\lfloor r/2 \\rfloor$。",
      "answer": "【证明】因为 $\\kappa(G)=1$，所以 $G$ 连通且存在割点 $v$，从而 $G - v$ 至少有两个连通分支。将其中的一个分支记为 $G_1=(V_1, E_1)$，其余分支合并构成的子图记为 $G_2=(V_2, E_2)$。\n\n因为 $G$ 是 $r$-正则图，所以 $\\deg(v) = r$，且与 $v$ 关联的这 $r$ 条边的另一端点必然分别落在 $V_1$ 与 $V_2$ 中（至少各有 $1$ 条，但总数为 $r$）。设 $v$ 与 $V_1$ 间有 $a$ 条边，与 $V_2$ 间有 $b$ 条边，则 $a + b = r$。由抽屉原理（或最小值原理），必有\n$$a \\le \\left\\lfloor \\frac{r}{2} \\right\\rfloor \\quad \\text{或} \\quad b \\le \\left\\lfloor \\frac{r}{2} \\right\\rfloor.$$\n从 $G$ 中删去 $v$ 与对应那一侧（$V_1$ 或 $V_2$）之间的所有边，即可使 $G$ 不连通，因此存在大小至多为 $\\lfloor r/2 \\rfloor$ 的边割，故\n$$\\lambda(G) \\le \\left\\lfloor \\frac{r}{2} \\right\\rfloor.$$",
      "note": "勘误提示：23级作业题解答PDF中证明部分误将下取整 $\\lfloor r/2 \\rfloor$ 印作上取整 $\\lceil r/2 \\rceil$（如 $r=3$ 时 $\\lfloor 3/2 \\rfloor=1$，而非 $\\lceil 3/2 \\rceil=2$），此处已按严格数学推导修正为 $\\lfloor r/2 \\rfloor$。"
    },
    {
      "id": "hw_ch08_04",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "hw_26fall",
      "source_detail": "26秋第8章作业第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "Tutte定理",
        "完美匹配",
        "3-正则图",
        "Petersen定理"
      ],
      "question": "已知 Tutte 定理：图 $G=(V, E)$ 有完美匹配当且仅当对任意的 $S \\subseteq V$，$O(G-S) \\le |S|$，其中 $O(G-S)$ 表示 $G-S$ 的奇分支（顶点数为奇数的连通分支）的数量。\n试利用 Tutte 定理证明：如果一个 $3$-正则图没有桥，那么它一定有一个完美匹配。",
      "answer": "【参考解答】采用反证法。假设无桥的 $3$-正则图 $G=(V,E)$ 没有完美匹配，则由 Tutte 定理，存在顶点子集 $S \\subseteq V$，使得 $G-S$ 的奇分支数满足 $m = O(G-S) > |S|$。\n\n（注意若 $S = \\varnothing$，则因 $3$-正则图任一连通分支中由握手定理 $2|E_i| = 3|V_i|$ 知 $|V_i|$ 必为偶数，故 $O(G)=0=|S|$，从而必有 $S \\neq \\varnothing$。）\n\n设 $G-S$ 的 $m$ 个奇分支分别为 $G_1=(V_1, E_1), G_2=(V_2, E_2), \\dots, G_m=(V_m, E_m)$，其中每个 $|V_i|$ 为奇数。对每个 $i \\in \\{1,2,\\dots,m\\}$，记一端在 $V_i$、另一端在 $S$ 中的边数为 $e(V_i, S)$。\n\n因为 $G$ 是 $3$-正则图，所以在 $G$ 中统计 $V_i$ 内所有顶点的度数之和，有\n$$3|V_i| = \\sum_{v \\in V_i} \\deg_G(v) = 2|E_i| + e(V_i, S).$$\n由于 $3$ 与 $|V_i|$ 均为奇数，$3|V_i|$ 为奇数；而 $2|E_i|$ 为偶数，故 $e(V_i, S)$ 必为正奇数。\n\n若 $e(V_i, S) = 1$，则该唯一连接 $V_i$ 与 $V \\setminus V_i$ 的边必为 $G$ 的一条桥，这与题设“$G$ 没有桥”矛盾。因此对每个 $i=1,2,\\dots,m$，均有\n$$e(V_i, S) \\ge 3.$$\n\n于是，与 $S$ 相连的跨接边总数满足：\n$$3m \\le \\sum_{i=1}^m e(V_i, S) \\le \\sum_{u \\in S} \\deg_G(u) = 3|S|.$$\n两边同除以 $3$ 得 $m \\le |S|$，这与 $m = O(G-S) > |S|$ 矛盾！\n\n因此，无桥的 $3$-正则图一定有完美匹配（即 Petersen 定理）。",
      "note": "著名的 Petersen 定理，26秋新增题，期末高频证明题模板。"
    },
    {
      "id": "hw_ch08_05",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "hw_26fall",
      "source_detail": "26秋第8章作业第5题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "网络流",
        "最大流",
        "最小割",
        "Ford-Fulkerson"
      ],
      "question": "给定如图 8-1 所示的一个运输网络，假设 $v_1$ 为源点，$v_6$ 为汇点，请为该网络找出一个最大流和一个最小割。\n（图 8-1 容量网络描述：顶点集 $V=\\{v_1,v_2,v_3,v_4,v_5,v_6\\}$，有向弧及容量分别为：$(v_1,v_2):7$，$(v_1,v_3):8$，$(v_2,v_5):9$，$(v_2,v_4):6$，$(v_3,v_4):5$，$(v_3,v_6):4$，$(v_4,v_5):7$，$(v_4,v_6):5$，$(v_5,v_6):6$。）",
      "answer": "【解】该容量网络的最大流值（及最小割容量）为 $15$。\n\n**一个最大流 $f$ 为：**\n- $f(v_1, v_2) = 7$（饱和）\n- $f(v_1, v_3) = 8$（饱和）\n- $f(v_2, v_5) = 2$\n- $f(v_2, v_4) = 5$\n- $f(v_3, v_4) = 4$\n- $f(v_3, v_6) = 4$（饱和）\n- $f(v_4, v_5) = 4$\n- $f(v_4, v_6) = 5$（饱和）\n- $f(v_5, v_6) = 6$（饱和）\n\n检验流量守恒：源点 $v_1$ 净流出 $7+8=15$；汇点 $v_6$ 净流入 $6+5+4=15$；中间各点 $v_2$（$7=2+5$）、$v_3$（$8=4+4$）、$v_4$（$5+4=4+5$）、$v_5$（$2+4=6$）均满足流量平衡，且每条弧上的流量均不超过其容量。\n\n**一个最小割为：**\n取 $S=\\{v_1\\},\\ T=\\{v_2,v_3,v_4,v_5,v_6\\}$，割集为 $\\{(v_1,v_2), (v_1,v_3)\\}$，其容量为 $7 + 8 = 15$，等于最大流值 $15$。（注：取 $S'=\\{v_1,v_2,v_3,v_4,v_5\\},\\ T'=\\{v_6\\}$ 对应的割集 $\\{(v_5,v_6), (v_4,v_6), (v_3,v_6)\\}$ 容量亦为 $6+5+4=15$，同样是最小割。）",
      "note": "对应23级第8章作业解答PDF第7题（图8-3、图8-4）。"
    },
    {
      "id": "tbex_ch08_01",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章例8.1",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "顶点连通度",
        "边连通度",
        "割点",
        "桥"
      ],
      "question": "确定下列各类图的顶点连通度 $\\kappa(G)$ 和边连通度 $\\lambda(G)$：（1）不连通图 $G$；（2）连通的非平凡图 $G$；（3）连通且有割点的图 $G$；（4）连通且有桥的图 $G$；（5）平凡图 $K_1$；（6）完全图 $K_p$（$p>1$）；（7）非平凡树 $T$。",
      "answer": "根据顶点连通度 $\\kappa(G)$ 和边连通度 $\\lambda(G)$ 的定义（为从 $G$ 得到不连通图或平凡图所需去掉的最少顶点或边数）：\n（1）若 $G$ 不连通，则 $\\kappa(G)=0$，$\\lambda(G)=0$；\n（2）若 $G$ 连通并且不是平凡图，则 $\\kappa(G) \\ge 1$，$\\lambda(G) \\ge 1$；\n（3）若 $G$ 连通且有割点，则 $\\kappa(G)=1$；\n（4）若 $G$ 连通且有桥，则 $\\lambda(G)=1$；\n（5）对平凡图 $K_1$，$\\kappa(K_1)=0$，$\\lambda(K_1)=0$；\n（6）对完全图 $K_p$（$p>1$），删去任意 $p-1$ 个顶点才得到平凡图 $K_1$，且任意两点间需断开与某点关联的全部 $p-1$ 条边才不连通，故 $\\kappa(K_p)=p-1$，$\\lambda(K_p)=p-1$；\n（7）若 $T$ 为非平凡树，由于树连通且每条边都是桥、每个度数 $\\ge 2$ 的顶点都是割点（若 $T \\cong K_2$，删去 1 个顶点得 $K_1$），故 $\\kappa(T)=1$，$\\lambda(T)=1$。",
      "note": "注意平凡图 $K_1$ 本身已满足定义中的“得到平凡图”，因此 $\\kappa(K_1)=\\lambda(K_1)=0$；而 $K_p$（$p \\ge 2$）任意删去少于 $p-1$ 个顶点仍连通，所以必须删到只剩 $1$ 个顶点（平凡图）为止，故 $\\kappa(K_p)=p-1$。"
    },
    {
      "id": "tbex_ch08_02",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章例8.2",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "边连通度",
        "最小度",
        "图构造"
      ],
      "question": "构造一个 $(p,q)$ 图 $G$，使得 $\\delta(G)=\\lfloor p/2-1 \\rfloor$（原书记为 $[p/2-1]$），且 $\\lambda(G)<\\delta(G)$。",
      "answer": "当 $p \\ge 6$（取 $p$ 为偶数）时，令 $n = \\lfloor p/2 \\rfloor$，构造由两个 $n$ 阶完全图 $K_n$ 并在它们之间仅连接 $1$ 条边所构成的图 $G$（见原书图 8.6）：\n- 顶点集为两个不相交的 $K_n$ 的顶点集之并，总顶点数为 $p=2n$；\n- 边集为两个 $K_n$ 的所有边加上连接两个 $K_n$ 的 $1$ 条桥边，总边数为 $q = n(n-1)+1$；\n此时未与桥边关联的顶点度数为 $n-1$，故 $\\delta(G) = n-1 = \\lfloor p/2 - 1 \\rfloor$。又因为该桥边为割边，去掉它即不连通，所以 $\\lambda(G)=1$。由于 $p \\ge 6$，有 $n \\ge 3$，从而 $\\delta(G) = n-1 \\ge 2 > 1 = \\lambda(G)$，满足题目要求。",
      "note": "若 $p \\ge 7$ 为奇数，可取一个 $K_n$ 与一个 $K_{n+1}$（其中 $n=\\lfloor p/2 \\rfloor$）并在二者之间连 $1$ 条边，同样满足 $\\delta(G)=n-1=\\lfloor p/2-1 \\rfloor > 1 = \\lambda(G)$。该例说明定理 8.3（$\\delta(G) \\ge \\lfloor p/2 \\rfloor \\implies \\lambda(G)=\\delta(G)$）中的下界 $\\lfloor p/2 \\rfloor$ 是紧的。"
    },
    {
      "id": "tbex_ch08_03",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章例8.3",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "布尔矩阵",
        "König定理",
        "独立单位元",
        "线集覆盖"
      ],
      "question": "定理 8.13 指出：在任何一个布尔矩阵 $M$ 中，互相独立的单位元（既不在同一行也不在同一列的 $1$）的最多数目等于覆盖 $M$ 的线集（由若干行或列构成，使得 $M$ 中每个 $1$ 均在其中某条线上）的最小基数。给定如下 $5 \\times 6$ 布尔矩阵 $A$，验证定理 8.13 的结论：\n$$A = \\begin{bmatrix} 0 & 0 & 1 & 0 & 0 & 0 \\\\ 1 & 1 & 0 & 1 & 0 & 1 \\\\ 0 & 0 & 1 & 0 & 0 & 1 \\\\ 0 & 1 & 1 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 0 & 0 & 1 \\end{bmatrix}$$",
      "answer": "【参考解答】\n1. 求互相独立的单位元的最多数目：\n观察第 1、3、5 行，其中的单位元 $1$ 仅出现在第 3 列与第 6 列，因此从这三行中至多只能选取 $2$ 个互相独立的单位元；第 2 行与第 4 行总共至多只能选取 $2$ 个互相独立的单位元。故 $A$ 中互相独立的单位元数目不超过 $2+2=4$。\n另一方面，取位置 $(1,3), (2,1), (3,6), (4,2)$ 处的 $4$ 个单位元，它们位于第 $1,2,3,4$ 行且位于第 $3,1,6,2$ 列，互不同行也互不同列，因此互相独立的单位元最多数目为 $4$。\n2. 求覆盖 $A$ 的线集的最小基数：\n选取线集 $L = \\{ \\text{第 2 行},\\ \\text{第 4 行},\\ \\text{第 3 列},\\ \\text{第 6 列} \\}$，共 $4$ 条线。检查矩阵所有单位元：第 2 行与第 4 行的 $1$ 被各自所在行覆盖；第 1、3、5 行的 $1$ 仅在第 3 列与第 6 列，均被第 3 列与第 6 列覆盖。因此 $L$ 覆盖了 $A$ 中的全部单位元。由于已找到 $4$ 个互相独立的单位元，任何覆盖线集至少需要 $4$ 条线，故最小线集覆盖的基数为 $4$。\n综上，互相独立的单位元的最多数目与覆盖 $A$ 的线集的最小基数均为 $4$，验证了定理 8.13。",
      "note": "将布尔矩阵视为二分图（行对应 $V_1$、列对应 $V_2$、元素 $1$ 对应边）的关联矩阵时，互相独立的单位元对应二分图的匹配，最小线集覆盖对应二分图的最小点覆盖，因此定理 8.13 与 König 定理（定理 8.26：$\\alpha'(G)=\\beta(G)$）等价。"
    },
    {
      "id": "tbex_ch08_04",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章例8.4",
      "q_type": "简答题",
      "importance": 1,
      "tags": [
        "容量网络",
        "源点",
        "汇点"
      ],
      "question": "如图 8.8 所示为一个容量网络 $D=(V,A,w)$，其中源点为 $s$，汇点为 $t$，弧上的数值为弧的容量。具体顶点集为 $V=\\{s, v_1, v_2, v_3, v_4, v_5, v_6, v_7, t\\}$，有向弧及其标注容量为：$w(sv_1)=5$，$w(sv_4)=2$，$w(sv_6)=8$，$w(v_1v_2)=4$，$w(v_1v_4)=6$，$w(v_2v_3)=9$，$w(v_3t)=5$，$w(v_4v_3)=7$，$w(v_4v_5)=5$，$w(v_5t)=4$，$w(v_5v_7)=1$，$w(v_6v_4)=5$，$w(v_6v_7)=4$，$w(v_7t)=3$，另有有向弧 $v_4v_7$（原书图 8.8 中该弧未标容量）。请说明该网络作为容量网络的结构特征。",
      "answer": "【参考解答】\n依据定义 8.5，容量网络 $D=(V,A,w)$ 是带权有向图，满足：\n（1）源点 $s$ 满足入度 $\\mathrm{id}(s)=0$，出弧为 $sv_1, sv_4, sv_6$；\n（2）汇点 $t$ 满足出度 $\\mathrm{od}(t)=0$，入弧为 $v_3t, v_5t, v_7t$；\n（3）其余中间顶点 $u \\in V \\setminus \\{s,t\\} = \\{v_1, v_2, v_3, v_4, v_5, v_6, v_7\\}$ 均满足 $\\mathrm{id}(u)>0$ 且 $\\mathrm{od}(u)>0$；\n（4）每条弧上的非负实数权值 $w(x) \\ge 0$ 表示该弧的最大允许通过流量（容量）。若需计算从 $s$ 到 $t$ 的最大流，因汇点 $t$ 的三条入弧容量之和为 $5+4+3=12$，故网络最大流上界不超过 $12$（若给定 $w(v_4v_7)$ 后即可用增广路法求精确最大流）。",
      "note": "勘误提示：原书第 225 页图 8.8 中，弧 $v_4v_7$ 未印刷容量数值。"
    },
    {
      "id": "tbex_ch08_05",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章例8.5",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "割集",
        "割集容量",
        "容量网络"
      ],
      "question": "如图 8.9 所示的容量网络 $D=(V,A,w)$ 中，顶点集 $V=\\{s, v_1, v_2, v_3, v_4, t\\}$（源点为 $s$，汇点为 $t$），有向弧与容量为：$w(sv_1)=4$，$w(sv_3)=6$，$w(v_3v_1)=2$，$w(v_1v_2)=3$，$w(v_2v_3)=8$，$w(v_2v_4)=5$，$w(v_3v_4)=4$，$w(v_2t)=7$，$w(v_4t)=3$。验证弧集 $C_1=\\{v_1v_2, v_3v_4\\}$ 与 $C_2=\\{sv_3, v_2v_3, v_2v_4, v_2t\\}$ 均为 $D$ 的 $S$-$T$ 割集，并计算它们的容量。",
      "answer": "1. 对于弧集 $C_1=\\{v_1v_2, v_3v_4\\}$：取顶点划分 $S_1=\\{s, v_1, v_3\\}$，$T_1=V \\setminus S_1=\\{v_2, v_4, t\\}$，满足 $s \\in S_1, t \\in T_1$。检查从 $S_1$ 指向 $T_1$ 的全部弧，恰为 $v_1v_2$ 与 $v_3v_4$（注意 $v_2v_3$ 是从 $T_1$ 指向 $S_1$ 的弧，不计入割集），故 $C_1$ 是 $D$ 的一个 $S$-$T$ 割集。其容量为：\n$$C_1.\\mathrm{capacity} = w(v_1v_2) + w(v_3v_4) = 3 + 4 = 7$$\n2. 对于弧集 $C_2=\\{sv_3, v_2v_3, v_2v_4, v_2t\\}$：取顶点划分 $S_2=\\{s, v_1, v_2\\}$，$T_2=V \\setminus S_2=\\{v_3, v_4, t\\}$，满足 $s \\in S_2, t \\in T_2$。从 $S_2$ 指向 $T_2$ 的全部弧恰为 $sv_3, v_2v_3, v_2v_4, v_2t$（$v_3v_1$ 从 $T_2$ 指向 $S_2$，不计入），故 $C_2$ 也是一个 $S$-$T$ 割集。其容量为：\n$$C_2.\\mathrm{capacity} = w(sv_3) + w(v_2v_3) + w(v_2v_4) + w(v_2t) = 6 + 8 + 5 + 7 = 26$$",
      "note": "计算割集容量时极易出错的地方是把从 $T$ 指向 $S$ 的反向弧也加进去；定义 8.9 严格规定 $C=\\{uv \\mid uv \\in A, u \\in S, v \\in T\\}$，仅统计由 $S$ 指向 $T$ 的前向弧容量。"
    },
    {
      "id": "tbex_ch08_06",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章例8.6",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "最大流最小割定理",
        "可行流",
        "割集"
      ],
      "question": "如图 8.10 所示的容量网络 $D=(V,A,w)$ 中，$V=\\{s, v_1, v_2, v_3, v_4, t\\}$（源点为 $s$，汇点为 $t$），每条弧上标注的两个数 $(w, f)$ 分别为弧的容量和可行流 $f$ 的流量，具体为：$sv_1:(7,6)$，$sv_3:(5,4)$，$v_3v_1:(5,1)$，$v_1v_2:(5,5)$，$v_2v_4:(6,2)$，$v_3v_4:(5,5)$，$v_2t:(9,7)$，$v_4t:(10,3)$。证明 $f$ 是 $D$ 的最大流，且 $C=\\{v_1v_2, v_3v_4\\}$ 是 $D$ 的最小割。",
      "answer": "【证明】首先验证 $f$ 的流量：从源点 $s$ 流出的总流量（亦即汇点 $t$ 流入的总流量）为\n$$f.\\mathrm{value} = f(sv_1) + f(sv_3) = 6 + 4 = 10$$\n令 $S=\\{s, v_1, v_3\\}$，$T=V \\setminus S = \\{v_2, v_4, t\\}$，则 $s \\in S, t \\in T$，由 $S$ 指向 $T$ 的弧集为 $C=\\{v_1v_2, v_3v_4\\}$，因此 $C$ 是 $D$ 的一个 $S$-$T$ 割集。计算割集 $C$ 的容量：\n$$C.\\mathrm{capacity} = w(v_1v_2) + w(v_3v_4) = 5 + 5 = 10$$\n可见 $C.\\mathrm{capacity} = f.\\mathrm{value} = 10$。根据定理 8.16 的性质（1）（若存在可行流 $f$ 与 $S$-$T$ 割集 $C$ 满足 $C.\\mathrm{capacity}=f.\\mathrm{value}$，则 $f$ 是最大流且 $C$ 是最小割），可知 $f$ 是 $D$ 的最大流，且 $C$ 是 $D$ 的最小割。",
      "note": "勘误提示：原书第 227 页正文将 $T=\\{v_2, v_4, t\\}$ 误印为 $T=\\{v_2, v_1, t\\}$，此处已按图 8.10 修正为 $\\{v_2, v_4, t\\}$。"
    },
    {
      "id": "tbex_ch08_07",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章例8.7",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "最大流",
        "增广路",
        "后向弧",
        "最小割"
      ],
      "question": "如图 8.11(a) 所示容量网络 $D=(V,A,w)$，$V=\\{v_1, v_2, v_3, v_4, v_5\\}$，源点 $s=v_1$，汇点 $t=v_5$，弧与容量为：$w(v_1v_2)=4$，$w(v_1v_3)=6$，$w(v_2v_3)=2$，$w(v_2v_4)=3$，$w(v_3v_5)=4$，$w(v_4v_5)=5$。利用增广路方法求 $D$ 的最大流，并写出对应的最小割。",
      "answer": "令 $\\max$ 表示当前可行流流量，$d$ 表示增广路上的可增加流量。初始时 $\\max=0$，各弧上流量均为 $0$（见原书图 8.11(a)-(f)）：\n（1）存在增广路 $v_1 \\to v_2 \\to v_3 \\to v_5$（全为前向弧），$d=\\min(4,2,4)=2$。沿该增广路各弧流量加 $2$，得到 $f(v_1v_2)=2, f(v_2v_3)=2, f(v_3v_5)=2$，此时 $\\max=2$。\n（2）存在增广路 $v_1 \\to v_2 \\to v_4 \\to v_5$（全为前向弧），$d=\\min(4-2, 3, 5)=2$。沿该路各弧流量加 $2$，更新后 $f(v_1v_2)=4, f(v_2v_4)=2, f(v_4v_5)=2$，此时 $\\max=4$。\n（3）存在带后向弧的增广路 $v_1 \\to v_3 \\to v_2 \\to v_4 \\to v_5$，其中前向弧集 $P^+=\\{v_1v_3, v_2v_4, v_4v_5\\}$，后向弧集 $P^-=\\{v_3v_2 \\text{ 反向对应 } v_2v_3\\}$，可增流量 $d=\\min(6, f(v_2v_3), 3-2, 5-2)=\\min(6, 2, 1, 3)=1$。沿前向弧加 $1$、后向弧 $v_2v_3$ 减 $1$，更新后 $f(v_1v_3)=1, f(v_2v_3)=1, f(v_2v_4)=3, f(v_4v_5)=3$，此时 $\\max=5$。\n（4）存在增广路 $v_1 \\to v_3 \\to v_5$，$d=\\min(6-1, 4-2)=2$。沿该路各弧流量加 $2$，更新后 $f(v_1v_3)=3, f(v_3v_5)=4$，此时 $\\max=7$。\n此时网络中已不存在 $f$ 增广路（标号只能到达 $S=\\{v_1, v_2, v_3\\}$），最终最大流为 $\\max=7$（各弧流量：$f(v_1v_2)=4, f(v_1v_3)=3, f(v_2v_3)=1, f(v_2v_4)=3, f(v_3v_5)=4, f(v_4v_5)=3$），恰好等于最小割 $C=\\{v_2v_4, v_3v_5\\}$（对应 $S=\\{v_1,v_2,v_3\\}, T=\\{v_4,v_5\\}$）的容量 $3+4=7$。",
      "note": "第（3）步是理解 Ford-Fulkerson 增广路的关键：当正向路径看似阻塞时，必须允许沿着有流量的弧反向退流（后向弧 $v_2v_3$ 减 $1$）来重分配流量。"
    },
    {
      "id": "tbex_ch08_08",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章例8.8",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "Ford-Fulkerson算法",
        "标号法",
        "最大流",
        "最小割"
      ],
      "question": "给定如图 8.12 所示的容量网络 $D=(V,A,w)$，顶点集 $V=\\{s, v_1, v_2, v_3, v_4, t\\}$（源点为 $s$，汇点为 $t$），有向弧及容量为：$w(sv_1)=8$，$w(sv_3)=7$，$w(v_3v_1)=5$，$w(v_1v_2)=7$，$w(v_2v_3)=2$，$w(v_2v_4)=6$，$w(v_3v_4)=8$，$w(v_2t)=5$，$w(v_4t)=9$。请给出根据算法 8.1（Ford-Fulkerson 标号算法）求 $D$ 的最大流的运行过程。",
      "answer": "【参考解答】\n初始令所有弧上流量 $f(x)=0$，总流量 $f.\\mathrm{value}=0$。\n第 1 轮标号与增广：\n- 标号 $s:(s, +, \\infty)$；从 $s$ 出发，弧 $sv_1$ 未饱和，标号 $v_1:(s, +, 8)$；从 $v_1$ 出发，标号 $v_2:(v_1, +, 7)$；从 $v_2$ 出发，标号 $t:(v_2, +, 5)$。\n- 到达汇点 $t$，增广量为 $\\Delta(t)=5$。沿增广路 $s \\to v_1 \\to v_2 \\to t$ 增广后：$f(sv_1)=5, f(v_1v_2)=5, f(v_2t)=5$，当前总流量为 $5$。\n第 2 轮标号与增广：\n- 清除标号并重新标号 $s:(s, +, \\infty)$；弧 $sv_3$ 未饱和，标号 $v_3:(s, +, 7)$；从 $v_3$ 出发，标号 $v_4:(v_3, +, 7)$；从 $v_4$ 出发，标号 $t:(v_4, +, 7)$。\n- 到达汇点 $t$，增广量为 $\\Delta(t)=7$。沿增广路 $s \\to v_3 \\to v_4 \\to t$ 增广后：$f(sv_3)=7, f(v_3v_4)=7, f(v_4t)=7$，当前总流量为 $5+7=12$。\n第 3 轮标号与增广：\n- 清除标号并重新标号 $s:(s, +, \\infty)$；弧 $sv_1$ 剩余容量 $8-5=3$，标号 $v_1:(s, +, 3)$（$sv_3$ 已饱和）；从 $v_1$ 出发，弧 $v_1v_2$ 剩余容量 $7-5=2$，标号 $v_2:(v_1, +, 2)$；从 $v_2$ 出发，$v_2t$ 已饱和，但弧 $v_2v_4$ 未饱和（剩余容量 $6$），标号 $v_4:(v_2, +, 2)$；从 $v_4$ 出发，弧 $v_4t$ 剩余容量 $9-7=2$，标号 $t:(v_4, +, 2)$。\n- 到达汇点 $t$，增广量为 $\\Delta(t)=2$。沿增广路 $s \\to v_1 \\to v_2 \\to v_4 \\to t$ 增广后：$f(sv_1)=7, f(v_1v_2)=7, f(v_2v_4)=2, f(v_4t)=9$，当前总流量为 $12+2=14$。\n第 4 轮标号（终止检验）：\n- 清除标号并标记 $s:(s, +, \\infty)$；$sv_1$ 剩余容量 $8-7=1>0$，标号 $v_1:(s, +, 1)$；$sv_3$ 已饱和（$7=7$），$v_3$ 不可标号。\n- 检查 $v_1$：前向弧 $v_1v_2$ 已饱和（$7=7$），反向弧 $v_3v_1$ 流量为 $0$，无法继续标记任何未标号顶点。\n- 算法终止！已标号顶点集 $S=\\{s, v_1\\}$，$T=V \\setminus S=\\{v_2, v_3, v_4, t\\}$。最大流流量为 $14$（各弧流量：$f(sv_1)=7, f(sv_3)=7, f(v_1v_2)=7, f(v_2t)=5, f(v_2v_4)=2, f(v_3v_4)=7, f(v_4t)=9$，其余弧流量为 $0$），最小割集为 $C=\\{sv_3, v_1v_2\\}$，容量为 $7+7=14$。",
      "note": "注意图 8.12 中间斜弧与竖弧方向：$v_3 \\to v_1$ 向上（容量 $5$），$v_2 \\to v_3$ 向左下（容量 $2$），$v_2 \\to v_4$ 向下（容量 $6$）。考试时用标号法务必按算法写出 $(u, +, \\Delta(v))$ 或 $(u, -, \\Delta(v))$ 标号及终止时的最小割 $(S,T)$。"
    },
    {
      "id": "tbex_ch08_09",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章例8.9",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "偶图",
        "完全匹配",
        "Hall定理"
      ],
      "question": "（结婚问题）姑娘和小伙子们都渴望结婚，但姑娘不愿意通过媒人介绍嫁给她不认识的小伙子，每个姑娘心中有一个可接受作为配偶的小伙子们的名单。问：在什么条件下，按一夫一妻制能把这些姑娘都嫁出去，使得每一对夫妻原先互相认识？如何用图论建模？",
      "answer": "将问题抽象为偶图 $G=(V_1 \\cup V_2, E)$ 的完全匹配问题：令 $V_1$ 为姑娘的集合，$V_2$ 为小伙子的集合，对于 $u \\in V_1, v \\in V_2$，边 $uv \\in E$ 当且仅当姑娘 $u$ 愿意嫁给小伙子 $v$（二人互相认识）。问题即转化为：$G$ 中是否存在覆盖 $V_1$ 全部顶点的匹配（即寻找 $G$ 中的 $|V_1|$ 条边使得任意两条边没有公共端点，称为偶图的完全匹配）。\n根据霍尔定理（定理 8.19），能将全部姑娘嫁出去的充分必要条件是：对任意子集 $S \\subseteq V_1$，都有 $|\\Gamma(S)| \\ge |S|$，即任意 $k$ 个姑娘认识的小伙子总数至少为 $k$。",
      "note": "若同时考虑男女双方的偏好顺序并要求不存在“双方更喜欢对方而非各自当前配偶”的不稳定对，则转化为稳定婚姻匹配问题，可用 Gale-Shapley（G-S）延迟接受算法求解。"
    },
    {
      "id": "tbex_ch08_10",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章例8.10",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "偶图",
        "完全匹配",
        "Hall定理"
      ],
      "question": "（工作安排问题）一个车间里有若干名工人，每人只能熟练地干其中的若干件工作，每件工作仅需一名工人干。问：在什么条件下车间主任能为每个工人分配一件他能胜任的工作？",
      "answer": "该问题与结婚问题等价，可建模为偶图 $G=(V_1 \\cup V_2, E)$ 的完全匹配问题：令 $V_1$ 为工人集合，$V_2$ 为工作任务集合，若工人 $x \\in V_1$ 能胜任工作 $y \\in V_2$，则在 $x$ 与 $y$ 间连一条边 $xy \\in E$。能为每位工人分配一件胜任工作的条件，等价于 $G$ 存在完全匹配（大小 $|V_1|$ 的匹配）。\n由霍尔定理（定理 8.19），其充分必要条件为：对于工人的任意子集 $S \\subseteq V_1$，他们共同能胜任的工作集合 $\\Gamma(S)$ 满足 $|\\Gamma(S)| \\ge |S|$。",
      "note": "完全匹配（覆盖较小的那一部 $V_1$）与完美匹配（覆盖 $V_1 \\cup V_2$ 且要求 $|V_1|=|V_2|$）在概念上需加以区分（见定义 8.14）。"
    },
    {
      "id": "tbex_ch08_11",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章例8.11",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "独立集",
        "图建模",
        "考试安排"
      ],
      "question": "（考试安排问题）每门课程对应一个顶点，如果某个学生同时选修了课程 $c_1$ 和 $c_2$，则在 $c_1$ 和 $c_2$ 对应的顶点间连一条边，得到图 $G$。因为同一时间一个学生不能参加两门课程的考试，所以给定图 $G$，从其中选取某些顶点为其安排某个时间段的一场考试时，任意两个被选中的顶点间不能有边。请说明可同时考试的课程集合对应的图论概念，以及“至少需要安排多少场考试”对应的图论问题。",
      "answer": "在所建图模型 $G=(V,E)$ 中，顶点代表课程，边代表两门课程有共同选修学生（存在冲突）。\n（1）可安排在同一时间段同时考试的一组课程，其对应的顶点子集 $I \\subseteq V$ 满足任意两顶点间无边相连，这正是图 $G$ 的一个顶点独立集（定义 8.11）。\n（2）若要求安排所有课程的考试且使考试场次最少，等价于将 $V$ 划分为尽可能少的独立集，这在图论中对应于求图 $G$ 的点色数 $\\chi(G)$（即最少独立集覆盖数，可参考第 9 章图的着色）。",
      "note": "教材在 8.3.2 节以本例引入顶点独立集（以及极大独立集、最大独立集 $\\alpha(G)$）的概念，实际求最少场次则属于最小独立集划分/图着色问题。"
    },
    {
      "id": "tbex_ch08_12",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章例8.12",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "极大独立集",
        "布尔表达式",
        "主析取范式"
      ],
      "question": "给定如图 8.13 所示的无向图 $G=(V,E)$，其中顶点集 $V=\\{v_1, v_2, v_3, v_4, v_5, v_6\\}$，边集 $E=\\{v_1v_2, v_1v_3, v_1v_4, v_2v_4, v_3v_4, v_4v_5, v_4v_6, v_5v_6\\}$。利用布尔表达式方法求图 $G$ 的全部极大独立集。",
      "answer": "【解】根据图 $G$ 的全部边构造布尔表达式 $\\varphi = \\bigvee_{uv \\in E}(u \\land v)$：\n$$\\varphi = (v_1 \\land v_2) \\lor (v_1 \\land v_3) \\lor (v_1 \\land v_4) \\lor (v_2 \\land v_4) \\lor (v_3 \\land v_4) \\lor (v_4 \\land v_5) \\lor (v_4 \\land v_6) \\lor (v_5 \\land v_6)$$\n取否定得到 $\\bar{\\varphi}$：\n$$\\bar{\\varphi} = (\\bar{v}_1 \\lor \\bar{v}_2) \\land (\\bar{v}_1 \\lor \\bar{v}_3) \\land (\\bar{v}_1 \\lor \\bar{v}_4) \\land (\\bar{v}_2 \\lor \\bar{v}_4) \\land (\\bar{v}_3 \\lor \\bar{v}_4) \\land (\\bar{v}_4 \\lor \\bar{v}_5) \\land (\\bar{v}_4 \\lor \\bar{v}_6) \\land (\\bar{v}_5 \\lor \\bar{v}_6)$$\n通过布尔表达式的等价变换（展开并利用吸收律等化简为极小合取项的析取），可得 $\\bar{\\varphi}$ 的主析取范式为：\n$$\\begin{aligned} \\bar{\\varphi} &= (\\bar{v}_1 \\land v_2 \\land v_3 \\land \\bar{v}_4 \\land v_5 \\land \\bar{v}_6) \\lor (\\bar{v}_1 \\land v_2 \\land v_3 \\land \\bar{v}_4 \\land \\bar{v}_5 \\land v_6) \\\\ &\\quad \\lor (v_1 \\land \\bar{v}_2 \\land \\bar{v}_3 \\land \\bar{v}_4 \\land v_5 \\land \\bar{v}_6) \\lor (v_1 \\land \\bar{v}_2 \\land \\bar{v}_3 \\land \\bar{v}_4 \\land \\bar{v}_5 \\land v_6) \\\\ &\\quad \\lor (\\bar{v}_1 \\land \\bar{v}_2 \\land \\bar{v}_3 \\land v_4 \\land \\bar{v}_5 \\land \\bar{v}_6) \\end{aligned}$$\n每个极小项中取正文字（未取非）的顶点集即为极大独立集，于是图 $G$ 的所有极大独立集分别为：$\\{v_2, v_3, v_5\\}$，$\\{v_2, v_3, v_6\\}$，$\\{v_1, v_5\\}$，$\\{v_1, v_6\\}$，$\\{v_4\\}$。",
      "note": "注：本教材中将“由极小项组成的析取范式（取反后不再包含某变量则取正，但保留各独立集对应的极大项）”称为主析取范式，实际上对应 5.2.2 节中令 $\\bar{\\varphi}$ 取值为 $1$ 的所有极小赋值（极大独立集）。由结果亦可知最大独立集大小为 $\\alpha(G)=3$，最小点覆盖大小为 $\\beta(G)=|V|-\\alpha(G)=3$。"
    },
    {
      "id": "tbex_ch08_13",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章例8.13",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "独立集",
        "Mantel定理",
        "Turán定理",
        "无三角形图"
      ],
      "question": "设 $G=(V,E)$ 是一个 $(p,q)$ 图，如果 $G$ 中没有三角形，证明：$q \\le \\lfloor p^2/4 \\rfloor$（原书记为 $[p^2/4]$）。",
      "answer": "【证明】假设 $A$ 是 $G$ 的最大独立集，令 $B = V \\setminus A$。因为 $G$ 中没有三角形，对于任意顶点 $v \\in V$，其全部邻接点之间不能有边相连，因而邻集构成独立集，故必有 $\\deg(v) \\le |A|$。又因为 $A$ 是独立集，$G$ 中每条边都不可能两个端点均在 $A$ 中，即每条边均与 $B$ 中某个顶点相关联。于是有：\n$$q \\le \\sum_{v \\in B} \\deg(v) \\le \\sum_{v \\in B} |A| = |A| \\cdot |B| \\le \\left( \\frac{|A|+|B|}{2} \\right)^2 = \\frac{p^2}{4}$$\n由于边数 $q$ 为整数，故 $q \\le \\lfloor p^2/4 \\rfloor$。",
      "note": "这是著名的图兰定理（Turán 定理）在 $K_3$ 情形下的特例（Mantel 定理），利用最大独立集与补集 $B=V\\setminus A$ 证明极为简洁，高频考点。"
    },
    {
      "id": "tbex_ch08_14",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章例8.14",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "相异代表系",
        "SDR",
        "系统"
      ],
      "question": "设 $S=\\{a,b,c,d,e\\}$，$m=4$，$A_1=\\{a,b\\}$，$A_2=\\{b,c\\}$，$A_3=\\{a,c\\}$，$A_4=\\{d,e\\}$，考察序列 $T: A_1, A_2, A_3, A_4$。判断 $T$ 是否为一个系统，以及 $(a,b,c,d)$ 和 $(a,b,e,d)$ 是否为 $T$ 的相异代表系（SDR）。",
      "answer": "根据定义 8.16：$T: A_1, A_2, A_3, A_4$ 是非空集合 $S$ 的一些有穷子集构成的序列，因此 $T$ 是一个系统。\n1. 对于四元组 $(a,b,c,d)$：有 $a \\in A_1$，$b \\in A_2$，$c \\in A_3$，$d \\in A_4$，且 $a, b, c, d$ 四个元素两两不同，故 $(a,b,c,d)$ 是 $T$ 的一个相异代表系。\n2. 对于四元组 $(a,b,e,d)$：虽然 $a, b, e, d$ 两两不同，但第 3 个元素 $e \\notin A_3=\\{a,c\\}$，不满足 $a_3 \\in A_3$，因此 $(a,b,e,d)$ 不是 $T$ 的相异代表系。",
      "note": "相异代表系要求同时满足两条：（1）$a_j \\in A_j$（代表性）；（2）$i \\ne j \\implies a_i \\ne a_j$（相异性）。"
    },
    {
      "id": "tbex_ch08_15",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章例8.15",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "公共代表组",
        "SCR",
        "Hall定理",
        "矩阵排列"
      ],
      "question": "设 $\\boldsymbol{A}$ 是一个 $r \\times m$ 矩阵：\n$$\\boldsymbol{A} = \\begin{bmatrix} 1 & 2 & \\cdots & m \\\\ m+1 & m+2 & \\cdots & 2m \\\\ 2m+1 & 2m+2 & \\cdots & 3m \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ (r-1)m+1 & (r-1)m+2 & \\cdots & rm \\end{bmatrix}$$\n$r \\times m$ 矩阵 $\\boldsymbol{B}$ 仍以 $1, 2, \\dots, rm$ 为其全部 $rm$ 个元素，只是它们不规则地分布在 $\\boldsymbol{B}$ 的 $rm$ 个位置上。证明：存在一个矩阵 $\\boldsymbol{B}$ 的列变换，使 $\\boldsymbol{A}, \\boldsymbol{B}$ 的各对应列至少有一个公共元素。",
      "answer": "【证明】令 $A_1, A_2, \\dots, A_m$ 是矩阵 $\\boldsymbol{A}$ 的各列元素的集合，则 $\\{A_1, A_2, \\dots, A_m\\}$ 是集合 $S=\\{1, 2, \\dots, rm\\}$ 的一个划分；令 $B_1, B_2, \\dots, B_m$ 是矩阵 $\\boldsymbol{B}$ 的各列元素的集合，则 $\\{B_1, B_2, \\dots, B_m\\}$ 也是 $\\{1, 2, \\dots, rm\\}$ 的一个划分。\n因为对所有 $i \\in \\{1, 2, \\dots, m\\}$，均有 $|A_i| = |B_i| = r$，根据定理 8.22（若集合 $S$ 的两个划分 $\\{A_1,\\dots,A_m\\}$ 与 $\\{B_1,\\dots,B_m\\}$ 满足 $|A_i|=|B_i|=r$，则两划分有公共代表组），可知这两个划分有公共代表组。\n从而存在 $\\{1, 2, \\dots, m\\}$ 的置换 $j_1, j_2, \\dots, j_m$ 使得 $A_i \\cap B_{j_i} \\ne \\varnothing$（$i=1, 2, \\dots, m$），即存在矩阵 $\\boldsymbol{B}$ 的列变换（将原第 $j_i$ 列换到第 $i$ 列），使 $\\boldsymbol{A}, \\boldsymbol{B}$ 的各对应列至少有一个公共元素。",
      "note": "定理 8.22 本质上由霍尔定理推导的公共代表组充要条件（定理 8.21）得到：任意 $k$ 个 $A$ 列共含 $kr$ 个元素，不可能完全落入少于 $k$ 个 $B$ 列（至多 $(k-1)r$ 个元素）中。"
    },
    {
      "id": "tbex_ch08_16",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章8.5.1节例8.16",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "网络流建模",
        "偶图最大匹配",
        "最大流"
      ],
      "question": "（8.5.1 建立网络流模型）设有偶图 $G=((V_1, V_2), E)$，其中 $V_1=\\{u_1, u_2, \\dots, u_m\\}$，$V_2=\\{v_1, v_2, \\dots, v_n\\}$。试建立一个容量网络模型来求偶图 $G$ 的最大匹配，并说明其正确性。",
      "answer": "为偶图 $G$ 构造容量网络 $D=(V, A, w)$（见原书图 8.14）：\n$$V = V_1 \\cup V_2 \\cup \\{s, t\\}$$\n$$A = \\{uv \\mid uv \\in V_1 \\times V_2,\\ uv \\in E\\} \\cup (\\{s\\} \\times V_1) \\cup (V_2 \\times \\{t\\})$$\n$$w: A \\to \\mathbb{Z},\\quad \\forall x \\in A,\\ w(x)=1$$\n直观构造步骤为：\n（1）增加 1 个源点 $s$ 和 1 个汇点 $t$；\n（2）从 $s$ 到 $V_1$ 中的每个顶点连一条弧，从 $V_2$ 中的每个顶点到 $t$ 连一条弧；\n（3）将 $G$ 中的每条无向边均改为有向弧，方向从 $V_1$ 中的顶点指向 $V_2$ 中的顶点；\n（4）将所有弧的容量均置为 $1$。\n正确性说明：求出容量网络 $D$ 的整数最大流 $f$，则在从 $V_1$ 中顶点指向 $V_2$ 中顶点的弧集中，流量为 $1$ 的弧所对应的 $G$ 中的边的集合就是 $G$ 的最大匹配，最大流流量 $f.\\mathrm{value}$ 就是 $G$ 的匹配数 $\\alpha'(G)$。原因是 $D$ 中所有弧容量均为 $1$，对于 $G$ 中的边在整数最大流中要么被选中（流量为 $1$）要么不被选中（流量为 $0$），并且：\n- 对每个 $u_i \\in V_1$，从 $s$ 流入 $u_i$ 的流量不超过 $1$，故至多选择与 $u_i$ 关联的 $1$ 条边；\n- 对每个 $v_j \\in V_2$，从 $v_j$ 流入 $t$ 的流量不超过 $1$，故至多选择与 $v_j$ 关联的 $1$ 条边。\n这保证了选出的边集两两独立，从而形成合法匹配，且最大流量对应最大匹配边数。",
      "note": "真题极高频建模题！注意必须指明所有弧容量均为 $1$ 且取整数最大流（Ford-Fulkerson 算法在整数容量网络上天然产生整数流）。"
    },
    {
      "id": "tbex_ch08_17",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章8.5.1节例8.17",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "网络流建模",
        "顶点连通度",
        "Menger定理",
        "拆点法"
      ],
      "question": "（8.5.1 建立网络流模型）如何利用容量网络最大流模型求非完全图 $G=(V,E)$ 的顶点连通度 $\\kappa(G)$？",
      "answer": "根据 Menger 定理（定理 8.7），分离图 $G$ 的两个不邻接的顶点 $u$ 和 $v$ 的顶点的最少数目等于联结 $u$ 和 $v$ 的顶点不相交路的最多数量，记为 $P(u,v)$。若 $G$ 不是完全图，则 $G$ 的顶点连通度满足：\n$$\\kappa(G) = \\min_{uv \\notin E} \\{P(u,v)\\}$$\n对每对不邻接顶点 $u, v$（$uv \\notin E$），利用网络流模型求 $P(u,v)$ 的构造方法（拆点法）如下：\n（1）由 $G=(V,E)$ 构造容量网络 $D=(V_D, A, w)$：\n① 对于 $\\forall x \\in V$，在 $D$ 中引入两个顶点 $x'$ 和 $x''$，并从 $x'$ 到 $x''$ 连一条有向弧 $x'x''$，容量设为 $w(x'x'')=1$；\n② 对于 $\\forall xy \\in E$，从 $x''$ 到 $y'$ 连一条弧 $x''y'$，并从 $y''$ 到 $x'$ 连一条弧 $y''x'$，容量均设为 $\\infty$；\n③ 取 $D$ 的源点 $s=u''$，汇点 $t=v'$。\n（2）求出容量网络 $D$ 的最大流 $f$，则 $P(u,v) = f.\\mathrm{value}$。由于 $x''y'$ 容量为 $\\infty$ 不会在最小割中，最小割仅由容量为 $1$ 的内部弧 $x'x''$ 组成，这些饱和弧对应的 $G$ 中顶点 $x$ 的集合（点割集）的基数就是分离 $u$ 和 $v$ 的顶点的最少数目。遍历所有不邻接点对 $u, v$ 取最小值即得 $\\kappa(G)$。",
      "note": "注意源点是 $u''$ 而汇点是 $v'$（不包含 $u', u''$ 和 $v', v''$ 自身的点容量限制，因为不能通过删去 $u$ 或 $v$ 本身来分离它们）。若求边连通度 $\\lambda(G)$，只需将每条无向边拆为两条容量为 $1$ 的反向弧，无需拆点。"
    },
    {
      "id": "tbex_ch08_18",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章8.5.2节例8.18",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "正则图",
        "顶点连通度",
        "边连通度",
        "抽屉原理"
      ],
      "question": "（8.5.2 连通度）设 $r \\ge 2$，$G=(V,E)$ 是 $r$-正则图，且 $\\kappa(G)=1$。证明：$\\lambda(G) \\le \\lfloor r/2 \\rfloor$（原书记为 $[r/2]$）。",
      "answer": "【证明】因为 $\\kappa(G)=1$，所以 $G$ 连通且存在割点 $v$，从而 $G-v$ 至少有两个连通分支。设其中一个支为 $G_1=(V_1, E_1)$，剩下的支构成的子图记为 $G_2=(V_2, E_2)$。\n因为在 $G$ 中 $\\deg(v)=r$，且顶点 $v$ 的全部 $r$ 条关联边分别连向 $V_1$ 与 $V_2$（即 $E$ 中与 $v$ 关联的边分为 $\\{uv \\mid u \\in V_1, uv \\in E\\}$ 与 $\\{uv \\mid u \\in V_2, uv \\in E\\}$ 两部分，之和为 $r$），根据抽屉原理，必有：\n$$|\\{uv \\mid u \\in V_1,\\ uv \\in E\\}| \\le \\left\\lfloor \\frac{r}{2} \\right\\rfloor \\quad \\text{或} \\quad |\\{uv \\mid u \\in V_2,\\ uv \\in E\\}| \\le \\left\\lfloor \\frac{r}{2} \\right\\rfloor$$\n又因为 $V_1$ 与 $V_2$ 之间在 $G-v$ 中没有任何边相连，删去上述边数不超过 $\\lfloor r/2 \\rfloor$ 的那一组边即可将 $G$ 断开（$G_1$ 与 $G_2 \\cup \\{v\\}$ 分离，或 $G_2$ 与 $G_1 \\cup \\{v\\}$ 分离），于是 $\\lambda(G) \\le \\lfloor r/2 \\rfloor$。",
      "note": "短小精悍的必会证明题！直接用于推导例 8.19 中 $3$-正则图在 $\\kappa(G)=1$ 时的结论 $\\lambda(G) \\le \\lfloor 3/2 \\rfloor = 1$。"
    },
    {
      "id": "tbex_ch08_19",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章8.5.2节例8.19",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "3-正则图",
        "顶点连通度",
        "边连通度"
      ],
      "question": "（8.5.2 连通度）设 $G$ 是 $3$-正则图，证明：$\\kappa(G)=\\lambda(G)$。",
      "answer": "【证明】如果 $G$ 不连通，则 $\\kappa(G)=\\lambda(G)=0$。\n现设 $G$ 连通。因为 $G$ 是 $3$-正则图，故 $\\delta(G)=3$，由定理 8.1 知 $\\kappa(G) \\le \\lambda(G) \\le \\delta(G)=3$，因此 $\\kappa(G) \\in \\{1, 2, 3\\}$，分以下 $3$ 种情况讨论：\n（1）如果 $\\kappa(G)=3$，则由定理 8.1 可知 $3 = \\kappa(G) \\le \\lambda(G) \\le \\delta(G)=3$，故 $\\kappa(G)=\\lambda(G)=3$；\n（2）如果 $\\kappa(G)=1$，则由例 8.18 可知 $\\lambda(G) \\le \\lfloor 3/2 \\rfloor = 1$，再结合 $\\kappa(G) \\le \\lambda(G)$ 得 $\\kappa(G)=\\lambda(G)=1$；\n（3）如果 $\\kappa(G)=2$，设 $\\{u,v\\}$ 是 $G$ 的一个 $2$-点割集。由于 $G$ 为 $3$-正则图，图 $G-\\{u,v\\}$ 的连通情况及 $u,v$ 与各分支的连接方式共有 4 种可能（见原书图 8.15）：\n① $G-\\{u,v\\}$ 有 2 个分支 $G_1, G_2$，$uv \\notin E$，$u, v$ 各自向 $G_1$ 连 $1$ 条边、向 $G_2$ 连 $2$ 条边；\n② $G-\\{u,v\\}$ 有 2 个分支 $G_1, G_2$，$uv \\notin E$，$u$ 向 $G_1$ 连 $1$ 条边、向 $G_2$ 连 $2$ 条边，而 $v$ 向 $G_1$ 连 $2$ 条边、向 $G_2$ 连 $1$ 条边；\n③ $G-\\{u,v\\}$ 有 2 个分支 $G_1, G_2$，$uv \\in E$，$u, v$ 各自向 $G_1$ 和 $G_2$ 各连 $1$ 条边；\n④ $G-\\{u,v\\}$ 有 3 个分支 $G_1, G_2, G_3$，$uv \\notin E$，$u, v$ 各自向每个分支恰连 $1$ 条边。\n无论哪种情况，总存在 $2$ 条边（如①、③、④中去掉连接某一分支的 $2$ 条边，或②中去掉 $u$ 连向 $G_1$ 的 $1$ 条边与 $v$ 连向 $G_2$ 的 $1$ 条边）使得删去后图不连通，因此 $\\lambda(G) \\le 2$。再由 $2=\\kappa(G) \\le \\lambda(G) \\le 2$，得 $\\lambda(G)=2=\\kappa(G)$。\n综上，对任意 $3$-正则图恒有 $\\kappa(G)=\\lambda(G)$。",
      "note": "这是非常经典的真题证明题，关键在于当 $\\kappa(G)=2$ 时用度数 $3$ 的限制分析 $2$-点割集向各个分支分配的边数（总存在某侧只分得 $2$ 条边，或交叉各 $1$ 条边形成 $2$-边割集）。"
    },
    {
      "id": "tbex_ch08_20",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章8.5.2节例8.20",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "k-连通",
        "最小度",
        "顶点连通度"
      ],
      "question": "（8.5.2 连通度）设 $G=(V,E)$ 是一个 $(p,q)$ 图，$1 \\le k \\le p-1$，如果 $\\delta(G) \\ge \\frac{p+k-1}{2}$，证明：$G$ 是 $k$-连通的。",
      "answer": "【证明】从 $G$ 中任意删掉 $k-1$ 个顶点，得到剩余子图 $G_1$。假设 $G_1$ 是一个 $(p_1, q_1)$ 图，则 $p_1 = p - (k-1) = p - k + 1 \\ge 2$。\n因为每删去 $1$ 个顶点最多使剩余顶点的度数减少 $1$，删去 $k-1$ 个顶点最多使每个剩余顶点的度数减少 $k-1$，所以在 $G_1$ 中有：\n$$\\delta(G_1) \\ge \\delta(G) - (k-1) \\ge \\frac{p+k-1}{2} - (k-1) = \\frac{p-k+1}{2} = \\frac{p_1}{2}$$\n由定理（若 $\\delta(H) \\ge |V(H)|/2$，甚至 $\\delta(H) \\ge (|V(H)|-1)/2$，则图 $H$ 连通）可知，由于 $\\delta(G_1) \\ge p_1/2$，$G_1$ 必连通（否则其最小分支的顶点数至多为 $\\lfloor p_1/2 \\rfloor$，该分支内顶点度数至多为 $\\lfloor p_1/2 \\rfloor - 1 < p_1/2$，矛盾）。\n由于任意删去 $k-1$ 个顶点后图仍连通，且 $p_1 \\ge 2$（非平凡图），因此 $\\kappa(G) \\ge k$，亦即 $G$ 是 $k$-连通的。",
      "note": "当 $k=1$ 时即退化为熟悉的结论：$\\delta(G) \\ge p/2 \\implies G$ 连通（甚至 $\\delta(G) \\ge (p-1)/2$ 即可连通）。"
    },
    {
      "id": "tbex_ch08_21",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章8.5.3节例8.21",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "稳定指派",
        "匹配",
        "最优指派",
        "均衡指派"
      ],
      "question": "（8.5.3 匹配与覆盖——稳定指派问题）设有 $n$ 名工人和 $n$ 名雇主，如果工人 $i$ 为雇主 $j$ 工作，他们两人合作可以生产 $a_{ij}$ 个单位的某种货物。假定每位雇主只能雇用一名工人。如果某指派方式中，每位工人 $i$ 挣得工资 $w_i$，每位雇主 $j$ 获得利润 $p_j$，且对每一对 $(i,j)$ 均满足稳定（均衡）条件 $w_i + p_j \\ge a_{ij}$（其中若工人 $i$ 为雇主 $j$ 工作则取等号 $w_i + p_j = a_{ij}$），称此配置为稳定指派或均衡指派。证明定理 8.33：均衡指派是最优的（即其总产量 $\\sum a_{ii}$ 在所有双射指派中达到最大）。",
      "answer": "【证明】为了记号方便，重新编号使在该均衡指派中工人 $i$ 为雇主 $i$ 工作（$i=1,2,\\dots,n$）。因此对每个 $i$，劳资双方产量恰好划分给工资与利润，即：\n$$a_{ii} = w_i + p_i$$\n对所有 $i$ 求和得：\n$$\\sum_{i=1}^n a_{ii} = \\sum_{i=1}^n w_i + \\sum_{i=1}^n p_i$$\n现在考虑任一其他指派方式，设其中工人 $i$ 为雇主 $\\sigma_i$ 工作（$\\sigma$ 是 $\\{1,2,\\dots,n\\}$ 上的一个一一对应置换）。根据均衡指派条件 $w_i + p_j \\ge a_{ij}$，令 $j=\\sigma_i$ 并对 $i$ 求和，得：\n$$\\sum_{i=1}^n a_{i,\\sigma_i} \\le \\sum_{i=1}^n w_i + \\sum_{i=1}^n p_{\\sigma_i} = \\sum_{i=1}^n w_i + \\sum_{i=1}^n p_i$$\n最后一个等式成立是因为 $\\sigma$ 是一一对应。结合上述两式，立得：\n$$\\sum_{i=1}^n a_{ii} \\ge \\sum_{i=1}^n a_{i,\\sigma_i}$$\n这证明了该均衡指派的总产量不小于任何其他指派，即均衡指派是最优的。",
      "note": "该问题在组合优化中对应带权二分图最大权匹配的对偶问题（线性规划对偶定理，也是 Kuhn-Munkres / KM 算法求顶标可行性的核心思想）。"
    },
    {
      "id": "tbex_ch08_22",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第8章8.5.4节例8.22",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "Menger定理",
        "边连通",
        "铁路交通图",
        "反证法"
      ],
      "question": "（8.5.4 门格尔定理）从敌区的铁路交通图上发现，要使两个城市 $v_1$ 和 $v_2$ 的铁路交通完全断绝，至少要炸坏 $k$ 段铁路。如果图上有一个城市 $v_3$，$v_3$ 与 $v_1$、$v_3$ 与 $v_2$ 间均有一段铁路 $e_1$ 和 $e_2$ 相通，证明：把 $e_1$ 和 $e_2$ 炸掉后，至少还得炸坏 $k-1$ 段铁路才能使 $v_1$ 和 $v_2$ 间的铁路交通完全断绝。",
      "answer": "【证明】以城市为顶点，若两城市间有不经过其他城市的铁路，则在此二顶点间联结一条边，于是敌区铁路交通图对应一个无向图 $G=(V,E)$，其中 $v_1, v_2, v_3 \\in V$ 且 $e_1 = v_1v_3 \\in E,\\ e_2 = v_2v_3 \\in E$。\n令 $G'$ 为从 $G$ 中去掉 $e_1=v_1v_3$ 与 $e_2=v_2v_3$ 后得到的图，再从 $G'$ 中去掉任意 $k-2$ 条边得到的图记为 $G''$（即 $G''$ 是从 $G$ 中共去掉了包含 $e_1, e_2$ 在内的 $k$ 条边所得的图）。\n按假设，$G''$ 有可能已经分离了 $v_1$ 与 $v_2$。但是，如果在 $G''$ 中 $v_1$ 与 $v_2$ 之间没有路，我们用反证法导出矛盾：\n1. 将 $e_1$ 加回到 $G''$ 中，所得图记为 $G'''$。由于 $G'''$ 只比 $G$ 少了 $k-1$ 条边，根据已知条件（分离 $v_1, v_2$ 至少需删 $k$ 条边），$G'''$ 中 $v_1$ 与 $v_2$ 之间必有一条路。既然加入 $e_1=v_1v_3$ 才连通 $v_1$ 与 $v_2$，这条路必经过 $e_1$，从而在 $G''$ 中 $v_2$ 与 $v_3$ 之间必有一条路（否则在 $G'''$ 中 $v_1$ 与 $v_2$ 间仍无路）；\n2. 同时，在 $G''$ 中 $v_1$ 与 $v_3$ 之间必定无路（否则结合 $G''$ 中 $v_2$ 与 $v_3$ 间有路，就会推出 $G''$ 中 $v_1$ 与 $v_2$ 间有路，与假设矛盾）；\n3. 然而，把 $e_2=v_2v_3$ 加回到 $G''$ 中所得到的图只比 $G$ 少了 $k-1$ 条边，该图中 $v_1$ 与 $v_2$ 间理应有路；但已知在 $G''$ 中 $v_1$ 与 $v_3$ 间无路、$v_2$ 与 $v_3$ 间本已有路，在 $v_2$ 与 $v_3$ 间再加一条边 $e_2$ 并不能使 $v_1$ 与 $v_2$ 连通，故加 $e_2$ 后的图中 $v_1$ 与 $v_2$ 间依然无路，矛盾！\n因此假设不成立，即 $G''$ 中 $v_1$ 与 $v_2$ 之间必仍有路。这就证明了把 $e_1$ 和 $e_2$ 炸掉后，至少还得炸坏 $k-1$ 段铁路才能使 $v_1$ 和 $v_2$ 间的铁路交通完全断绝。",
      "note": "也可从 Menger 定理（边形式，定理 8.8）直观理解：原图中 $v_1$ 到 $v_2$ 存在 $k$ 条边不相交路，其中含有 $e_1, e_2$ 的路至多通过 $e_1$ 或 $e_2$ 破坏两条？注意若 $v_1-v_3-v_2$ 是一条路，则同时删去 $e_1, e_2$ 只破坏了这一条 $v_1$-$v_2$ 路（除非另有其他边不相交路分别使用了 $e_1$ 和 $e_2$，但此时删去 $e_1,e_2$ 后通过调整仍只减少 $1$ 条？）。教材给出的纯图论反证法完全不依赖具体路径分解，非常严谨！"
    },
    {
      "id": "tb_ch08_01",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第8章习题第1题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "点连通度",
        "最小度",
        "k-连通"
      ],
      "question": "设 $G$ 有 $p$ 个顶点，最小度 $\\delta(G) \\ge (p + k - 1) / 2$。证明 $G$ 是 $k$-连通的。",
      "answer": "设删除了 $s < k$ 个点后图不连通，取剩余图中最小的分支，大小至多 $(p - s) / 2$。其中任一点的邻点只能来自本分支或已删除的点，原度数至多 $(p - s) / 2 - 1 + s = (p + s - 2) / 2 < (p + k - 1) / 2$，矛盾。另由 $\\delta(G) \\le p - 1$ 知 $p \\ge k + 1$，符合 $k$-连通的顶点数要求。",
      "note": ""
    },
    {
      "id": "tb_ch08_02",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第8章习题第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "三次图",
        "点连通度",
        "边连通度"
      ],
      "question": "证明三次图 $G$ 满足 $\\kappa(G) = \\lambda(G)$。",
      "answer": "用一般不等式 $\\kappa \\le \\lambda \\le \\delta = 3$。不连通时两者均为 $0$，$\\kappa = 1$ 时由第 7 章第 6 题知有桥（故 $\\lambda = 1$），$\\kappa = 3$ 时直接有 $\\lambda = 3$。只需考虑 $\\kappa = 2$，取割点集 $\\{x, y\\}$。若 $xy$ 是边，至多 $4$ 条边把 $x, y$ 接到其余各分支，至少有一个分支只靠至多 $2$ 条边连到外部，删去它们即可。若 $xy$ 不是边，把其余分支分成两个非空组，再把 $x, y$ 各放到与自己相连边数较多的一组。它们各有 $3$ 条边，所以各至多贡献 $1$ 条跨组边，删掉跨组边即断开。因此 $\\lambda \\le 2$，从而 $\\kappa(G) = \\lambda(G)$。",
      "note": ""
    },
    {
      "id": "tb_ch08_03",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第8章习题第3题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "正则图",
        "点连通度",
        "边连通度"
      ],
      "question": "若 $r \\ge 2$，$G$ 是 $r$-正则图，且 $\\kappa(G) = 1$，证明 $\\lambda(G) \\le \\lfloor r / 2 \\rfloor$。",
      "answer": "删掉一个割点 $v$ 后，至少出现两个分支。这些分支接到 $v$ 的边总共只有 $r$ 条，故某个分支至多用 $\\lfloor r / 2 \\rfloor$ 条边接到 $v$。仅删这些边即能断开该分支，因此 $\\lambda(G) \\le \\lfloor r / 2 \\rfloor$。",
      "note": ""
    },
    {
      "id": "tb_ch08_04",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第8章习题第4题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "边连通度",
        "门格尔定理",
        "边不重路"
      ],
      "question": "证明 $G$ 是 $2$-边连通，当且仅当任意两个不同顶点间至少有两条边不重叠的路。",
      "answer": "若每一对顶点有两条这样的路，删去一条边最多破坏其中一条，图仍连通。反过来，$2$-边连通意味着分开任意两点的割至少含 $2$ 条边。由门格尔定理的边版本，两点间边不重叠的路的最大条数等于分开这两点所需删除的最少边数，故至少有两条。",
      "note": ""
    },
    {
      "id": "tb_ch08_05",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第8章习题第5题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "相异代表系",
        "SDR",
        "集合族"
      ],
      "question": "求 $S_1 = \\{1, 2, 3\\}$，$S_2 = S_3 = \\{1, 3\\}$，$S_4 = \\{3, 4, 5\\}$ 的所有相异代表系。",
      "answer": "按集合顺序写成四元组，共四个：$(2, 1, 3, 4)$、$(2, 1, 3, 5)$、$(2, 3, 1, 4)$、$(2, 3, 1, 5)$。因 $S_2, S_3$ 必用尽 $1$ 和 $3$，于是 $S_1$ 只能用 $2$，$S_4$ 可选 $4$ 或 $5$。",
      "note": "原扫描中第四个集合的下标也印作 $1$，按四个集合的顺序记为 $S_4$。"
    },
    {
      "id": "tb_ch08_06",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第8章习题第6题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "最大匹配",
        "最小边覆盖",
        "最小顶点覆盖"
      ],
      "question": "给出图 8.16 的一个最大匹配和一个最小覆盖。以 $ij$ 表示 $v_i v_j$，图的边集为 $\\{12, 23, 14, 46, 67, 75, 53, 17, 36\\}$（图中有 $7$ 个顶点 $v_1, \\dots, v_7$，见原书图 8.16）。",
      "answer": "最大匹配可取 $\\{12, 46, 35\\}$（即 $\\{v_1v_2, v_4v_6, v_3v_5\\}$）。因为 $7$ 个点最多支持 $3$ 条互不共端点的边。\n\n若按边覆盖理解，最小边覆盖可再加 $67$，得到 $\\{12, 46, 35, 67\\}$。每边最多覆盖两个点，覆盖 $7$ 点至少要 $4$ 条边。\n\n若按顶点覆盖理解，最小顶点覆盖可取 $\\{v_1, v_3, v_6, v_7\\}$，检查每条边都有一个端点在其中。若顶点覆盖只用三点，则对匹配中的 $12, 35, 46$ 三条边必须各取一端。如果不取 $v_7$，边 $17, 57, 67$ 强制取 $v_1, v_5, v_6$，这又漏掉 $23$。若取 $v_7$，还需对三条匹配边各取一端，至少四点。因此四点最少。",
      "note": "注意区分“最小边覆盖”（基数 $4$）与“最小顶点覆盖”（基数 $4$），原题解答两类均已给出。"
    },
    {
      "id": "tb_ch08_07",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第8章习题第7题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "网络流",
        "最大流",
        "最小割"
      ],
      "question": "求图 8.17 从 $v_1$ 到 $v_6$ 的一个最大流和一个最小割（见原书图 8.17）。有向图的顶点集为 $\\{v_1, v_2, v_3, v_4, v_5, v_6\\}$，弧及容量如下：$1 \\to 2$ 容量 $7$，$1 \\to 3$ 容量 $8$，$2 \\to 5$ 容量 $9$，$2 \\to 4$ 容量 $6$，$3 \\to 4$ 容量 $5$，$3 \\to 6$ 容量 $4$，$4 \\to 5$ 容量 $7$，$4 \\to 6$ 容量 $5$，$5 \\to 6$ 容量 $6$。",
      "answer": "最大流为 $15$。可按如下路径送流：\n- 沿 $1 \\to 2 \\to 5 \\to 6$ 送 $6$；\n- 沿 $1 \\to 2 \\to 4 \\to 6$ 送 $1$；\n- 沿 $1 \\to 3 \\to 4 \\to 6$ 送 $4$；\n- 沿 $1 \\to 3 \\to 6$ 送 $4$。\n\n各弧流量分别为：$f(1,2)=7$，$f(1,3)=8$，$f(2,5)=6$，$f(2,4)=1$，$f(3,4)=4$，$f(3,6)=4$，$f(4,5)=0$，$f(4,6)=5$，$f(5,6)=6$，均不超容量，中途流入等于流出。\n\n一组最小割是把源点 $v_1$ 单独置于一侧，割为 $(\\{v_1\\}, \\{v_2, v_3, v_4, v_5, v_6\\})$，割弧为 $1 \\to 2, 1 \\to 3$，容量 $7 + 8 = 15$（注：$(\\{v_1, v_2, v_3, v_4, v_5\\}, \\{v_6\\})$ 亦为最小割，容量 $4 + 5 + 6 = 15$）。任何流至多达到此容量，所以流和割均最优。",
      "note": "汇总PDF原表格最右列被截断，已交叉核对教材配套图及流守恒，补全最后一条弧 $5 \\to 6$ 容量为 $6$。"
    },
    {
      "id": "tb_ch08_08",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第8章习题第8题",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "边连通度",
        "网络流模型",
        "最大流最小割定理"
      ],
      "question": "参照书中例 8.17，构造网络流模型求无向图 $G$ 的边连通度 $\\lambda(G)$。",
      "answer": "把每条无向边换成一对互反的容量为 $1$ 的弧。任选固定源点 $s$，对每个 $t \\ne s$ 求一次最大流，取最小值。任何把 $s, t$ 分开的割，每条原跨组边恰贡献一条从源侧到汇侧的弧，所以流值等于最小 $s, t$ 割中的原边数。全图任意非平凡割总把某个 $t$ 与固定的 $s$ 分开，因此取最小值正好得到 $\\lambda(G)$。",
      "note": ""
    },
    {
      "id": "tb_ch08_09",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第8章习题第9题",
      "q_type": "构造题",
      "importance": 1,
      "tags": [
        "混合图",
        "欧拉回路",
        "最大流判定"
      ],
      "question": "设计判定方法：在由单行街和双向街组成的城市路网中，能否从某处出发，每条街恰走一次并回到起点？提示用一个最大流判定混合图的欧拉回路。",
      "answer": "每条单行街保留为有向弧，每条双向街保留为一条待定向的边。先检查忽略方向后所有有街道的路口是否处于同一连通分支。设 $a_v, b_v$ 分别为单行弧在 $v$ 的入度和出度，$d_v$ 为双向边数。为了让总入度等于总出度，必须把 $r_v = (d_v + a_v - b_v) / 2$ 条双向边定向为从 $v$ 出发。若 $r_v$ 不是 $0$ 至 $d_v$ 的整数，则不可能。\n\n建网络：源点向每条待定向边的专属节点发一条容量 $1$ 的弧，每个这样的节点再向它的两个端点各发容量 $1$ 的弧，各端点向汇点发容量 $r_v$ 的弧。检查最大流能否饱和源点的所有弧。整数流为每条双向边选出唯一的出发端点。由于 $\\sum_v r_v$ 恰为双向边数，饱和时各点要求都满足。所得有向图底层连通且出入度平衡，有欧拉回路，可沿回路行车。",
      "note": "原书未给出实际路网，故此题的结果是判定方法。"
    },
    {
      "id": "ppt_ch08_01",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第8章PPT 例8.1（第5页）",
      "q_type": "简答题",
      "importance": 1,
      "tags": [
        "顶点连通度",
        "平凡图",
        "不连通图"
      ],
      "question": "设 $G=(V,E)$，求下列情形下 $G$ 的顶点连通度 $\\kappa(G)$：\n1) $G$ 不连通；\n2) $G=K_1$（平凡图）。",
      "answer": "根据顶点连通度的定义：从图 $G$ 得到一个不连通图或平凡图所需去掉的最少顶点数称为 $G$ 的顶点连通度，记为 $\\kappa(G)$。\n1) 若 $G$ 不连通，则无需去掉任何顶点已是不连通图，故 $\\kappa(G)=0$；\n2) 若 $G=K_1$，则 $G$ 本身已是平凡图，无需去掉任何顶点，故 $\\kappa(K_1)=0$。",
      "note": ""
    },
    {
      "id": "ppt_ch08_02",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第8章PPT 定理8.3（第9页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "边连通度",
        "最小度",
        "反证法"
      ],
      "question": "设 $G=(V,E)$ 是 $p$ 阶简单图，如果 $\\delta(G)\\ge \\lfloor p/2 \\rfloor$，试证明：$\\lambda(G)=\\delta(G)$。",
      "answer": "【参考解答】对任意图恒有 $\\lambda(G)\\le \\delta(G)$，故只需证明 $\\lambda(G)\\ge \\delta(G)$。\n使用反证法，假设 $\\lambda(G) < \\delta(G)$。\n首先证明 $G$ 是连通的：若 $G$ 不连通，则 $G$ 至少有一个连通分支 $C$ 满足 $|V(C)| \\le \\lfloor p/2 \\rfloor$，于是 $C$ 中任意顶点的度数不超过 $|V(C)|-1 \\le \\lfloor p/2 \\rfloor - 1 < \\delta(G)$，矛盾。因此 $G$ 连通，从而 $\\lambda(G)\\ge 1$。\n从 $G$ 中去掉 $\\lambda(G)$ 条边后，得到一个恰有两个连通分支 $A$ 与 $V\\setminus A$ 的图（如原PPT示意图，两分支之间恰有 $\\lambda(G)$ 条割边）。不妨设 $|A| \\le |V\\setminus A|$，则 $|A| \\le \\lfloor p/2 \\rfloor \\le \\delta(G)$。\n考察分支 $A$ 中的每个顶点 $u$：在 $A$ 内部，$u$ 至多与 $|A|-1$ 个顶点相邻，因此 $u$ 至少有 $\\delta(G)-(|A|-1)$ 条边连向 $V\\setminus A$。于是 $A$ 与 $V\\setminus A$ 之间的割边总数满足\n$$\\lambda(G) \\ge |A|\\bigl(\\delta(G)-|A|+1\\bigr).$$\n作差可得\n$$|A|\\bigl(\\delta(G)-|A|+1\\bigr) - \\delta(G) = (|A|-1)\\bigl(\\delta(G)-|A|\\bigr) \\ge 0,$$\n（因 $|A|\\ge 1$ 且 $\\delta(G)\\ge |A|$），从而 $\\lambda(G) \\ge \\delta(G)$，与假设 $\\lambda(G) < \\delta(G)$ 矛盾。\n综上，必有 $\\lambda(G)=\\delta(G)$。",
      "note": "原PPT中将下取整记为 $[p/2]$；若 $\\delta(G)$ 降为 $\\lfloor p/2 \\rfloor - 1$，则该等式不再一定成立（见例8.2）。"
    },
    {
      "id": "ppt_ch08_03",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第8章PPT 例8.2（第9页）",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "边连通度",
        "最小度",
        "图构造"
      ],
      "question": "构造一个满足 $\\delta(G)=\\lfloor p/2 \\rfloor - 1$ 且 $\\lambda(G) < \\delta(G)$ 的 $(p,q)$ 图。",
      "answer": "【参考解答】取整数 $k\\ge 3$，令 $p=2k$。取两个互不相交的 $k$ 阶完全图 $K_k$，分别记为 $H_1$ 与 $H_2$，再从 $H_1$ 中任取一顶点 $u$、从 $H_2$ 中任取一顶点 $v$，连接边 $uv$，得到图 $G$。\n在图 $G$ 中：\n1) 顶点数 $p=2k$，边数 $q = 2\\binom{k}{2}+1 = k(k-1)+1$；\n2) 除 $u,v$ 的度数为 $k$ 外，其余所有顶点的度数均为 $k-1$，故 $\\delta(G)=k-1=\\lfloor p/2 \\rfloor - 1$；\n3) 边 $uv$ 是 $G$ 的一条桥（割边），去掉 $uv$ 即得两个不连通的分支 $H_1$ 与 $H_2$，故 $\\lambda(G)=1 < k-1 = \\delta(G)$（当 $k\\ge 3$ 时，$1 < k-1$ 成立；例如取 $k=3$ 即得一个 $(6,7)$ 图，满足 $\\delta(G)=2, \\lambda(G)=1$）。",
      "note": "说明定理8.3中的下界 $\\delta(G)\\ge \\lfloor p/2 \\rfloor$ 是紧的，无法进一步放宽。"
    },
    {
      "id": "ppt_ch08_04",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第8章PPT 定理8.5（第10页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "2-连通",
        "圈",
        "数学归纳法",
        "Whitney定理"
      ],
      "question": "设 $G=(V,E)$，$|V|=p\\ge 3$，试证明：$G$ 是 $2$-连通的当且仅当 $G$ 的任意两个不同顶点都在 $G$ 的同一个圈上。",
      "answer": "【参考解答】\n（充分性 $\\Leftarrow$）因为 $|V|=p\\ge 3$ 且任意两个不同顶点都在同一个圈上，所以 $G$ 连通。从 $G$ 中任意去掉一个顶点 $w\\in V$，对 $V\\setminus\\{w\\}$ 中任意两个不同顶点 $u,v$，在原图 $G$ 中存在同时经过 $u$ 和 $v$ 的圈 $C$；去掉 $w$ 后，圈 $C$ 至多被破坏一处，仍保留一条连接 $u$ 与 $v$ 的通路，故 $G-w$ 连通。因此不存在割点，$\\kappa(G)\\ge 2$，即 $G$ 是 $2$-连通的。\n（必要性 $\\Rightarrow$）设 $G$ 是 $2$-连通的，对任意两个不同顶点 $u,v\\in V$，按两点间的最短路距离 $d(u,v)$ 施数学归纳法：\n1) 当 $d(u,v)=1$ 时，$uv\\in E$。因为 $G$ 是 $2$-连通的且 $p\\ge 3$，$G$ 不存在割边（若 $uv$ 为割边，则去掉 $u$ 或 $v$ 之一必使图不连通或变为 $K_1$，与 $\\kappa(G)\\ge 2$ 矛盾），所以边 $uv$ 必在 $G$ 的某个圈上，即 $u,v$ 在同一个圈上。\n2) 设当 $d(x,y) < k$（$k\\ge 2$）时结论成立，考虑 $d(u,v)=k$ 的情形。取 $u$ 到 $v$ 的一条长为 $k$ 的最短路 $P: u=w_0, w_1, \\dots, w_{k-1}, w_k=v$。则 $d(u,w_{k-1})=k-1 < k$，由归纳假设，$u$ 与 $w_{k-1}$ 在同一个圈 $C$ 上。若 $v\\in V(C)$，则 $u,v$ 已在 $C$ 上；下设 $v\\notin V(C)$。因为 $G$ 是 $2$-连通的，$G-w_{k-1}$ 仍连通，故在 $G-w_{k-1}$ 中存在从 $v$ 到 $u$ 的路 $Q$。沿 $Q$ 从 $v$ 出发，设 $z$ 是 $Q$ 上第一个落在圈 $C$ 上的顶点（因 $u\\in V(C)\\cap V(Q)$，$z$ 必存在且 $z\\neq w_{k-1}$）。顶点 $z$ 与 $w_{k-1}$ 将圈 $C$ 分成两条内部不相交的路 $P_1$ 与 $P_2$，不妨设 $u\\in V(P_1)$（当 $z=u$ 时任选其一作为 $P_1$）。此时，将 $C$ 中的另一段 $P_2$ 替换为由 $Q$ 上 $z$ 到 $v$ 的子路 $Q[z,v]$ 与边 $vw_{k-1}$ 拼成的路，由于 $Q[z,v]$ 仅在 $z$ 处与 $C$ 相交且 $v\\notin V(C)$，所得闭链构成一个同时包含 $u$ 和 $v$ 的圈。\n由数学归纳法，命题得证。",
      "note": "该定理常用于判定 $2$-连通图及证明相关性质，关键技巧是对最短路距离 $d(u,v)$ 施归纳。"
    },
    {
      "id": "ppt_ch08_05",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第8章PPT 例8.7（第21页）",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "网络流",
        "最大流",
        "增广路",
        "Ford-Fulkerson算法"
      ],
      "question": "考虑如下容量网络 $N=(V,A,c)$（见原PPT第21页图）：顶点集 $V=\\{v_1,v_2,v_3,v_4,v_5\\}$，其中发点为 $v_1$，收点为 $v_5$；有向弧及其容量分别为：\n$(v_1,v_2)$ 容量为 $4$，$(v_1,v_3)$ 容量为 $6$，$(v_2,v_3)$ 容量为 $2$，$(v_2,v_4)$ 容量为 $3$，$(v_3,v_5)$ 容量为 $4$，$(v_4,v_5)$ 容量为 $5$。\n试用 Ford-Fulkerson 增广路方法求从 $v_1$ 到 $v_5$ 的最大流及最小割。",
      "answer": "从零流 $f=0$ 开始，依次寻找增广路并更新流量：\n1) 选取增广路 $P_1: v_1\\to v_2\\to v_3\\to v_5$，瓶颈容量 $\\delta_1 = \\min\\{4, 2, 4\\} = 2$。增广后各弧流量：$f(v_1,v_2)=2, f(v_2,v_3)=2, f(v_3,v_5)=2$，总流量 $|f|=2$。\n2) 选取增广路 $P_2: v_1\\to v_2\\to v_4\\to v_5$，瓶颈容量 $\\delta_2 = \\min\\{4-2, 3, 5\\} = 2$。增广后各弧流量：$f(v_1,v_2)=4, f(v_2,v_3)=2, f(v_2,v_4)=2, f(v_3,v_5)=2, f(v_4,v_5)=2$，总流量 $|f|=4$。\n3) 选取含反向弧 $(v_3,v_2)$ 的增广路 $P_3: v_1\\to v_3\\to v_2\\to v_4\\to v_5$，瓶颈容量 $\\delta_3 = \\min\\{6, 2, 3-2, 5-2\\} = 1$（将 $(v_2,v_3)$ 上流量退回 $1$）。增广后各弧流量：$f(v_1,v_2)=4, f(v_1,v_3)=1, f(v_2,v_3)=1, f(v_2,v_4)=3, f(v_3,v_5)=2, f(v_4,v_5)=3$，总流量 $|f|=5$。\n4) 选取增广路 $P_4: v_1\\to v_3\\to v_5$，瓶颈容量 $\\delta_4 = \\min\\{6-1, 4-2\\} = 2$。增广后各弧流量：$f(v_1,v_2)=4, f(v_1,v_3)=3, f(v_2,v_3)=1, f(v_2,v_4)=3, f(v_3,v_5)=4, f(v_4,v_5)=3$，总流量 $|f|=7$。\n此时残余网络中从 $v_1$ 出发仅能到达 $S=\\{v_1,v_3,v_2\\}$（经未饱和前向弧 $(v_1,v_3)$ 及反向弧 $(v_3,v_2)$），无法到达 $T=\\{v_4,v_5\\}$，不存在增广路。故最大流为 $7$，对应的最小割为 $(S,T)=\\{(v_2,v_4),(v_3,v_5)\\}$，割容量 $c(S,T)=3+4=7$。",
      "note": "第3步利用反向弧退流是增广路算法的精髓，也是手工求最大流的常见失分点。"
    },
    {
      "id": "ppt_ch08_06",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第8章PPT 例8.9、例8.10（第25页）",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "二分图匹配",
        "完备匹配",
        "Hall定理"
      ],
      "question": "试对下列两个实际问题建立图论模型并说明求解条件：\n1)（例8.9 结婚问题）有若干名姑娘与小伙子，在什么条件下，按一夫一妻制能把这些姑娘都嫁出去，使得每一对夫妻原先互相认识？\n2)（例8.10 工作安排问题）有若干名工人与若干件工作，在什么条件下车间主任能为每个工人分配一件他能胜任的工作？",
      "answer": "【参考解答】两者均可建模为二分图 $G=(X,Y,E)$ 的完备匹配（饱和 $X$ 的匹配）问题：\n1) 结婚问题：令 $X$ 为姑娘集合，$Y$ 为小伙子集合，若姑娘 $x\\in X$ 与小伙子 $y\\in Y$ 互相认识，则在 $x,y$ 间连一条边，得二分图 $G=(X,Y,E)$。问题等价于 $G$ 中是否存在将 $X$ 中所有顶点都饱和的匹配。由 Hall 婚配定理，充要条件是：对任意子集 $S\\subseteq X$，均有 $|N_G(S)| \\ge |S|$（即任意 $k$ 名姑娘总共认识的小伙子不少于 $k$ 名）。\n2) 工作安排问题：令 $X$ 为工人集合，$Y$ 为工作集合，若工人 $x\\in X$ 能胜任工作 $y\\in Y$，则在 $x,y$ 间连边，得二分图 $G=(X,Y,E)$。同样由 Hall 定理，能为每位工人分配一件胜任工作的充要条件是：对任意工人子集 $S\\subseteq X$，他们能够胜任的工作种类总数 $|N_G(S)| \\ge |S|$。",
      "note": ""
    },
    {
      "id": "ppt_ch08_07",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第8章PPT 例8.11（第26-27页）",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "独立集",
        "图建模",
        "顶点着色"
      ],
      "question": "（考试安排问题）同一时间一名学生不能参加 $2$ 门考试。给定所有课程以及每位学生的选课情况：\n1) 如何用图论对“可以同时安排在同一场次的课程”进行建模？\n2) 如何求至少需要安排多少场考试？",
      "answer": "【参考解答】\n1) 建模：以每门课程对应一个顶点；若某名学生同时选修了课程 $c_1$ 和 $c_2$，则在 $c_1$ 与 $c_2$ 之间连一条边，得到冲突图 $G=(V,E)$。在某个时间段的一场考试中，所安排的课程之间不能有边相连，即对应图 $G$ 的一个顶点独立集 $I\\subseteq V$（对 $\\forall u,v\\in I, u\\neq v$，均有 $uv\\notin E$）。\n2) 最少考试场次：等价于将 $V$ 划分为最少个数的互不相交的独立集，即求图 $G$ 的顶点色数 $\\chi(G)$（同一颜色类的课程安排在同一场次考试）。",
      "note": ""
    },
    {
      "id": "ppt_ch08_08",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第8章PPT 8.5习题选解第3题（P243第3题，第48页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "正则图",
        "顶点连通度",
        "边连通度",
        "抽屉原理"
      ],
      "question": "设 $r\\ge 2$，$G$ 是 $r$-正则图且 $\\kappa(G)=1$。试证：$\\lambda(G)\\le \\lfloor r/2 \\rfloor$。",
      "answer": "【参考解答】因为 $\\kappa(G)=1$ 且 $r\\ge 2$（故 $G$ 不是 $K_1$ 且连通），$G$ 中必存在割点 $v\\in V(G)$。\n去掉顶点 $v$ 后，$G-v$ 至少有 $k\\ge 2$ 个连通分支，记为 $G_1, G_2, \\dots, G_k$。\n由于 $G$ 是 $r$-正则图，顶点 $v$ 的度数为 $r$，即与 $v$ 关联的边共有 $r$ 条。这 $r$ 条边分布到 $G_1, G_2, \\dots, G_k$ 这 $k$ 个连通分支中。由抽屉原理，至少存在一个连通分支 $G_i$，使得 $v$ 与 $G_i$ 之间的边数不超过 $\\lfloor r/k \\rfloor \\le \\lfloor r/2 \\rfloor$。\n记 $E_i$ 为 $v$ 与 $V(G_i)$ 之间的所有边构成的集合。因为 $G$ 连通，$|E_i|\\ge 1$；又因为 $G_i$ 与其余分支之间无边相连，去掉边集 $E_i$ 后 $V(G_i)$ 即与 $V(G)\\setminus V(G_i)$ 不连通，所以 $E_i$ 是 $G$ 的一个边割。\n因此 $\\lambda(G) \\le |E_i| \\le \\lfloor r/2 \\rfloor$。",
      "note": "本结论是紧接着证明三次图（3-正则图）中 $\\kappa(G)=\\lambda(G)$ 的关键引理。"
    },
    {
      "id": "ppt_ch08_09",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第8章PPT 8.5习题选解第4题（P243第2题，第48页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "三次图",
        "顶点连通度",
        "边连通度",
        "分情况讨论"
      ],
      "question": "设 $G$ 是一个三次图（$3$-正则图），试证：$\\kappa(G)=\\lambda(G)$。",
      "answer": "【参考解答】对任意简单图恒有 $\\kappa(G)\\le \\lambda(G)\\le \\delta(G)$。因为 $G$ 是三次图，所以 $\\delta(G)=3$，从而 $0\\le \\kappa(G)\\le \\lambda(G)\\le 3$。按 $\\kappa(G)$ 的取值分 $4$ 种情况讨论：\n1) 若 $\\kappa(G)=0$：因三次图顶点数至少为 $4$，不可能为 $K_1$，故 $G$ 不连通，从而 $\\lambda(G)=0=\\kappa(G)$。\n2) 若 $\\kappa(G)=3$：由 $3=\\kappa(G)\\le \\lambda(G)\\le 3$，直接得 $\\lambda(G)=3=\\kappa(G)$。\n3) 若 $\\kappa(G)=1$：由 $r=3$ 时的前题结论（$P_{243}$ 第3题），有 $\\lambda(G)\\le \\lfloor 3/2 \\rfloor = 1$；又 $\\lambda(G)\\ge \\kappa(G)=1$，故 $\\lambda(G)=1=\\kappa(G)$。\n4) 若 $\\kappa(G)=2$：此时 $2\\le \\lambda(G)\\le 3$，只需证明 $\\lambda(G)\\le 2$。设 $\\{u,v\\}$ 是 $G$ 的一个 $2$-顶点割，则 $G-\\{u,v\\}$ 分成 $k\\ge 2$ 个连通分支 $G_1,\\dots,G_k$。由于 $\\kappa(G)=2$，单独去掉 $u$ 或 $v$ 均不能使图不连通，因此 $u$ 与 $v$ 在每一个分支 $G_i$ 中至少各有 $1$ 条边相连。设 $\\{u,v\\}$ 与 $G_i$ 之间的边数为 $e_i$，则 $\\sum_{i=1}^k e_i \\le \\deg(u)+\\deg(v)=6$，且每个 $e_i\\ge 2$。\n- 若存在某个 $G_i$ 满足 $e_i=2$，则去掉这 $2$ 条边即分离 $G_i$，故 $\\lambda(G)\\le 2$；\n- 否则所有 $e_i\\ge 3$，结合 $\\sum_{i=1}^k e_i \\le 6$ 可知只能是 $k=2$ 且 $e_1=e_2=3$，此时 $uv\\notin E(G)$。因 $\\deg(u)=\\deg(v)=3$ 且 $u,v$ 与 $G_1,G_2$ 均有边相连，不妨设 $u$ 向 $G_1$ 连有 $1$ 条边 $e_u$、向 $G_2$ 连有 $2$ 条边，则 $v$ 必向 $G_1$ 连有 $2$ 条边、向 $G_2$ 连有 $1$ 条边 $e_v$。去掉 $\\{e_u,e_v\\}$ 这 $2$ 条边后，顶点集 $V(G_1)\\cup\\{v\\}$ 与 $V(G_2)\\cup\\{u\\}$ 之间再无任何边相连，故 $\\lambda(G)\\le 2$。\n从而 $\\lambda(G)=2=\\kappa(G)$。\n综上，对任意三次图均有 $\\kappa(G)=\\lambda(G)$。",
      "note": "高频证明真题原型。关键在第4种情况 $\\kappa(G)=2$ 时对最小点割 $\\{u,v\\}$ 与分支间连边数的精细分析。"
    },
    {
      "id": "old_2020gt_08",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "exam_old",
      "source_detail": "2020春哈工大《集合论与图论》期末试题 第8题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "边连通度",
        "最小度",
        "握手定理"
      ],
      "question": "如果 $(p, q)$ 图 $G$（$p$ 个顶点、$q$ 条边）是 $k$-边连通的，试证：$q \\ge \\frac{kp}{2}$。（6分）",
      "answer": "【参考解答】\n因为 $(p, q)$ 图 $G$ 是 $k$-边连通的，由定义知其边连通度 $\\lambda(G) \\ge k$。\n由连通度基本不等式 $\\kappa(G) \\le \\lambda(G) \\le \\delta(G)$（具体而言，与任一最小度顶点关联的所有 $\\delta(G)$ 条边构成一个边割，故 $\\lambda(G) \\le \\delta(G)$），可得：\n$$\\delta(G) \\ge \\lambda(G) \\ge k.$$\n因此，图 $G$ 中每一个顶点的度数 $d(v) \\ge \\delta(G) \\ge k$。由握手定理：\n$$2q = \\sum_{v \\in V(G)} d(v) \\ge \\sum_{v \\in V(G)} k = kp.$$\n两边同除以 $2$，即得 $q \\ge \\frac{kp}{2}$。",
      "note": ""
    },
    {
      "id": "old_2021gt_03",
      "chapter": 8,
      "chapter_name": "第8章 连通度、匹配和覆盖",
      "source_type": "exam_old",
      "source_detail": "2021秋哈工大《集合论与图论》期末试卷（回忆版）填空题第6题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "彼得森图",
        "独立数",
        "覆盖数",
        "加莱恒等式"
      ],
      "question": "（见原卷附图：10个顶点、15条边的 3-正则图，即彼得森图：外圈为 5 圈 $v_1v_2v_3v_4v_5v_1$，内圈为五角星 $u_1u_3u_5u_2u_4u_1$，且 $v_i$ 与 $u_i$ 相连）求彼得森图的点独立数 $\\beta_0$、边独立数（匹配数）$\\beta_1$、点覆盖数 $\\alpha_0$、边覆盖数 $\\alpha_1$。",
      "answer": "【参考解答】\n彼得森图有 $n = 10$ 个顶点，$m = 15$ 条边，且为 $3$-正则图、无孤立点：\n1. **点独立数 $\\beta_0 = 4$**：由 3-正则性及无三角形/5圈结构可验证最大独立集大小为 $4$（例如取外圈不相邻 2 点 $\\{v_1, v_3\\}$ 与内圈不相邻且不连外圈已选点的 2 点 $\\{u_2, u_5\\}$ 组成 4 元独立集；若存在 5 元独立集 $I$，则从 $I$ 出发有 $5\\times 3=15$ 条边连向 $V\\setminus I$，但 $|V\\setminus I|=5$ 且总边数仅 $15$，这意味着图必须是 $K_{5,5}$ 型二分图，与彼得森图含 5 奇圈矛盾）。\n2. **点覆盖数 $\\alpha_0 = 6$**：由加莱恒等式 $\\alpha_0 + \\beta_0 = n$，得 $\\alpha_0 = 10 - 4 = 6$。\n3. **边独立数 $\\beta_1 = 5$**：彼得森图存在完美匹配（例如取连接内外圈的 5 条辐射边 $\\{v_1u_1, v_2u_2, v_3u_3, v_4u_4, v_5u_5\\}$），故最大匹配数为 $5$。\n4. **边覆盖数 $\\alpha_1 = 5$**：因图无孤立点，由恒等式 $\\alpha_1 + \\beta_1 = n$，得 $\\alpha_1 = 10 - 5 = 5$。",
      "note": "彼得森图是图论万能反例库：非哈密顿图（但有哈密顿通路）、非平面图（同胚收缩得 $K_5$）、点染色数 $\\chi=3$、边染色数 $\\chi'=4$。"
    },
    {
      "id": "exam_2023a_c05",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》一、选择题第5题",
      "q_type": "选择题",
      "importance": 3,
      "tags": [
        "平面图",
        "库拉托夫斯基定理",
        "K5"
      ],
      "question": "从无向完全图 $K_5$ 中最少删除____条边后，所得的图就可以成为可平面图。\nA. $0$\nB. $1$\nC. $2$\nD. $3$",
      "answer": "B。$K_5$ 有 $5$ 个顶点、$10$ 条边，不是可平面图；删去任意 $1$ 条边后得 $9$ 条边（$K_5 - e$），此时满足 $q \\le 3p - 6$ 且不含 $K_5$ 或 $K_{3,3}$ 细分，可平面嵌入。",
      "note": ""
    },
    {
      "id": "exam_2024sim_p01",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》四、证明题第1题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "平面图着色",
        "欧拉公式",
        "4-可着色",
        "无三角形平面图"
      ],
      "question": "证明：没有三角形的平面图是 $4$-可着色的。",
      "answer": "【证明】（不失一般性，可先考虑简单图；若不连通可对各连通分支分别着色。）先证存在一个顶点 $v$，使得 $\\deg(v) \\le 3$。\n反证法。设图 $G = (V, E)$ 是没有三角形的平面图，假设对于任意的 $v \\in V$，均有 $\\deg(v) \\ge 4$。\n则由握手定理，至少有 $2q \\ge 4p$。由于 $G$ 没有三角形且任意顶点度数至少为 $4$（$p \\ge 4$），在平面嵌入中：\n1. 若每个面都是由圈围成的：由于没有三角形，每个面的边界边数（面次数）至少为 $4$，由欧拉定理推论可得 $q \\le 2p - 4$，这与 $2q \\ge 4p$（即 $q \\ge 2p$）矛盾。\n2. 若存在面不是由圈围成的：在平面连通分支中删除所有桥不会减少外部面或产生三角形，由一般无三角形平面图推论仍有 $q \\le 2p - 4$（严格含桥时 $q < 2p - 4$），同样与 $2q \\ge 4p$ 矛盾。\n因此假设不成立，必存在一个顶点 $v$，使得 $\\deg(v) \\le 3$。\n\n再证 $G$ 是 $4$-可着色的，对顶点数 $p$ 施数学归纳法：\n当 $p = 1, 2, 3, 4$ 时，至多 $4$ 个顶点，显然是 $4$-可着色的。\n假设 $p < k$（$k \\ge 5$）时结论成立，往证 $p = k$ 时也成立。\n当 $p = k$ 时，由前述结论取 $v \\in V$ 使得 $\\deg(v) \\le 3$。将 $v$ 从 $G$ 中删除，所得图 $G - v$ 仍是无三角形的平面图且顶点数为 $k - 1 < k$，由归纳假设 $G - v$ 是 $4$-可着色的。为 $G - v$ 指派一种 $4$-着色方案，再将顶点 $v$ 加回；由于 $\\deg(v) \\le 3$，至多有 $3$ 个顶点与 $v$ 相邻，它们至多使用 $3$ 种颜色，将 $4$ 种颜色中剩下的一种分配给 $v$，即得 $G$ 的一个正常 $4$-着色。故 $G$ 是 $4$-可着色的。",
      "note": ""
    },
    {
      "id": "exam_2025a_08",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "exam_main",
      "source_detail": "《2025秋离散数学A卷回忆题》第8题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "点色数",
        "最大独立集",
        "最小点覆盖",
        "最小支配集",
        "最大匹配"
      ],
      "question": "给定一个 $7$ 阶简单无向图 $G$，其顶点集为 $\\{1, 2, 3, 4, 5, 6, 7\\}$，边集如下：上半部分外圈为 $1-2-5-4-1$，中心顶点 $3$ 与 $1, 2, 5, 4$ 均相邻；下半部分是一个三角形 $5-6-7-5$（即全图边集为 $\\{12, 25, 54, 41, 31, 32, 35, 34, 56, 67, 75\\}$）。求图 $G$ 的点色数 $\\chi(G)$、一个最大独立集、一个最小点覆盖、一个最小支配集、一个最大匹配和一个最小边覆盖（并说明理由）。",
      "answer": "【参考解答】\n1. **点色数 $\\chi(G) = 3$**：图中含有三角形（如 $\\{1,2,3\\}$ 和 $\\{5,6,7\\}$），故至少需要 $3$ 种颜色（$\\chi(G) \\ge 3$）。可构造正常 $3$-着色方案：色类为 $\\{1, 5\\}$、$\\{2, 4, 6\\}$、$\\{3, 7\\}$，各色类内部均无边相邻，故 $\\chi(G) = 3$。\n2. **最大独立集（独立数 $\\alpha(G) = 3$）**：取 $\\{2, 4, 6\\}$ 易验证两两不相邻，大小为 $3$。另一方面，可将 $7$ 个顶点划分为两个团 $\\{1, 2, 3\\}$、$\\{5, 6, 7\\}$ 及单点 $\\{4\\}$，任何独立集在每个团中至多取 $1$ 个顶点，故独立数至多为 $3$。因此 $\\{2, 4, 6\\}$ 是最大独立集。\n3. **最小点覆盖（点覆盖数 $\\beta(G) = 4$）**：取最大独立集 $\\{2, 4, 6\\}$ 的补集 $\\{1, 3, 5, 7\\}$，其大小为 $4$。因为点覆盖的补集必为独立集，故最小点覆盖大小等于 $p - \\alpha(G) = 7 - 3 = 4$。\n4. **最小支配集（支配数 $\\gamma(G) = 2$）**：取 $\\{3, 5\\}$（顶点 $3$ 支配 $\\{1,2,3,4,5\\}$，顶点 $5$ 支配 $\\{2,3,4,5,6,7\\}$），可支配全图。图中不存在度数为 $6$ 的顶点，故单个顶点无法支配全图（$\\gamma(G) \\ge 2$）。因此 $\\{3, 5\\}$ 是最小支配集。\n5. **最大匹配（匹配数 $\\alpha'(G) = 3$）**：取边集 $\\{12, 34, 67\\}$，含 $3$ 条两两无公共端点的边。因图只有 $7$ 个顶点，任意匹配至多含 $\\lfloor 7/2 \\rfloor = 3$ 条边，故 $\\{12, 34, 67\\}$ 是最大匹配。\n6. **最小边覆盖（边覆盖数 $\\beta'(G) = 4$）**：由加莱（Gallai）恒等式 $\\alpha'(G) + \\beta'(G) = p$，得 $\\beta'(G) = 7 - 3 = 4$（$3$ 条边至多覆盖 $6$ 个顶点）。在上述最大匹配 $\\{12, 34, 67\\}$ 中再加入覆盖顶点 $5$ 的边 $56$，即 $\\{12, 34, 67, 56\\}$ 为一个最小边覆盖。",
      "note": ""
    },
    {
      "id": "exam_2025a_09",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "exam_main",
      "source_detail": "《2025秋离散数学A卷回忆题》第9题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "平面图",
        "欧拉公式",
        "凸正多面体"
      ],
      "question": "利用图论欧拉公式证明凸正多面体只有五种。",
      "answer": "【证明】在凸正多面体中，设每个面是正 $r$ 边形，每个顶点关联 $s$ 条棱（其中 $r, s \\ge 3$ 为整数）。将其底面及表面连续投影（平面嵌入）为一个连通平面图，设顶点数、边数、面数分别为 $V, E, F$。\n由每个面有 $r$ 条边、每条边为两个面共有，以及每个顶点度数为 $s$，有\n$$rF = 2E, \\qquad sV = 2E \\implies F = \\frac{2E}{r},\\quad V = \\frac{2E}{s}.$$\n代入平面图欧拉公式 $V - E + F = 2$，得\n$$\\frac{2E}{s} - E + \\frac{2E}{r} = 2 \\implies \\frac{1}{r} + \\frac{1}{s} = \\frac{1}{2} + \\frac{1}{E} > \\frac{1}{2}.$$\n因为 $r \\ge 3, s \\ge 3$，若 $r \\ge 4$ 且 $s \\ge 4$，则 $\\frac{1}{r} + \\frac{1}{s} \\le \\frac{1}{2}$，矛盾，因此 $r$ 与 $s$ 中至少有一个等于 $3$：\n- 若 $r = 3$，则 $\\frac{1}{s} > \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$，故 $s \\in \\{3, 4, 5\\}$，对应 $(r,s) = (3,3), (3,4), (3,5)$（分别对应正四面体、正八面体、正二十面体）；\n- 若 $s = 3$，同理得 $r \\in \\{3, 4, 5\\}$，新增 $(r,s) = (4,3), (5,3)$（分别对应正六面体、正十二面体）。\n\n进一步地，对每种 $(r, s)$ 组合，固定棱长后每个面的形状与内角唯一确定，顶点处的立体角（截球面正 $s$ 边形）与二面角随之唯一确定，由凸性沿相邻面展开唯一确定整个多面体的几何形状。因此凸正多面体共有且只有上述五种。",
      "note": ""
    },
    {
      "id": "exam_2025wt_08",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "exam_main",
      "source_detail": "《2025秋问天讲师团模拟试题》二、证明题第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "Grinberg定理",
        "可平面哈密顿图",
        "Ore定理",
        "哈密顿图"
      ],
      "question": "I. 画出一个可平面的 Hamilton 图，并写出可平面 Hamilton 图的 Grinberg 定理（只写一条即可，使用 $f_i$ 和 $g_i$ 分别表示 $i$ 次的内面和外面）然后证明其中之一；\nII. 证明 Ore 定理：设 $G = (V, E)$ 是顶点数 $p \\ge 3$ 的简单图，若对任意不相邻顶点 $v, u \\in V$，有 $\\deg(v) + \\deg(u) \\ge p$，则 $G$ 是哈密顿图。",
      "answer": "【参考解答】\nI. **可平面 Hamilton 图示例**：取正四面体图 $K_4$（顶点集 $\\{v_1, v_2, v_3, v_4\\}$，外圈三角形 $v_1v_2v_3v_1$，内部顶点 $v_4$ 与 $v_1, v_2, v_3$ 相连；其含哈密顿圈 $v_1 v_2 v_4 v_3 v_1$，且内部有 $2$ 个 $3$-面、外部有 $2$ 个 $3$-面，$f_3 = 2, g_3 = 2$）。\n\n**Grinberg 定理**：设 $G$ 是具有哈密顿圈 $C$ 的平面图，将 $G$ 平面嵌入后，$f_i$ 表示 $C$ 内部 $i$ 次面的个数，$g_i$ 表示 $C$ 外部 $i$ 次面的个数，则\n$$\\sum_{i \\ge 3} (i - 2)(f_i - g_i) = 0.$$\n（若按只证明 $\\sum (i-2)f_i = p - 2$ 亦可作为其中之一，下面完整证明该恒等式。）\n\n【证明】设 $G$ 的顶点数为 $p$，哈密顿圈 $C$ 的长度为 $p$。考察 $C$ 内部区域：设 $C$ 内部共有 $m_1$ 条对角线（弦），每条弦将内部区域一分为二，故内部面总数为\n$$\\sum_{i \\ge 3} f_i = m_1 + 1.$$\n另一方面，统计所有内部面的边界边数（面次数）之和：圈 $C$ 上的 $p$ 条边各自恰好是一个内部面的边界，而内部的 $m_1$ 条弦各自是两个内部面的公共边界（被计算 $2$ 次），故\n$$\\sum_{i \\ge 3} i f_i = p + 2m_1.$$\n两式消去 $m_1$，得\n$$\\sum_{i \\ge 3} (i - 2) f_i = \\sum_{i \\ge 3} i f_i - 2\\sum_{i \\ge 3} f_i = (p + 2m_1) - 2(m_1 + 1) = p - 2.$$\n同理，在 $C$ 的外部区域（含无界外部面），设内部外侧共有 $m_2$ 条弦，有 $\\sum_{i \\ge 3} g_i = m_2 + 1$ 与 $\\sum_{i \\ge 3} i g_i = p + 2m_2$，故\n$$\\sum_{i \\ge 3} (i - 2) g_i = p - 2.$$\n两式相减即得 $\\sum_{i \\ge 3} (i - 2)(f_i - g_i) = 0$。\n\nII. 【证明】（Ore 定理）采用反证法。假设存在满足条件但非哈密顿图的 $p$ 阶简单图（$p \\ge 3$）。在所有这些反例中，选取边数最多的一个图记为 $G$。\n由于 $K_p$（$p \\ge 3$）是哈密顿图，故 $G$ 不是完全图，从而存在一对不相邻顶点 $u, v \\in V(G)$。\n在 $G$ 中添加边 $uv$ 得到图 $G + uv$，它的边数比 $G$ 多 $1$，且仍满足 Ore 条件，由 $G$ 的极大性可知 $G + uv$ 必存在一条哈密顿圈 $C$。显然 $C$ 必包含新边 $uv$（否则 $C$ 也是 $G$ 的哈密顿圈）。\n从 $C$ 中删去边 $uv$，得到 $G$ 中的一条哈密顿路 $v_1 v_2 \\cdots v_p$，其中 $v_1 = u$，$v_p = v$。\n考虑以下两个下标集合：\n$$S = \\{i \\in \\{2, \\dots, p\\} \\mid v_1 v_i \\in E(G)\\}, \\qquad T = \\{i \\in \\{2, \\dots, p\\} \\mid v_{i-1} v_p \\in E(G)\\}.$$\n因为 $v_1$ 与 $v_p$ 不相邻，故 $p \\notin S$，且显然 $S \\subseteq \\{2, \\dots, p-1\\}$，$T \\subseteq \\{2, \\dots, p\\}$。注意 $|S| = \\deg_G(v_1)$，$|T| = \\deg_G(v_p)$，且 $S \\cup T \\subseteq \\{2, 3, \\dots, p\\}$（当 $i \\in T$ 且 $i=p$ 时表示 $v_{p-1}v_p \\in E(G)$，成立；实际上 $S, T$ 中若把 $p$ 排除，$p \\in T$ 恒成立但 $p \\notin S$，更准确地，$v_1$ 不与 $v_p$ 相邻，故 $S \\subseteq \\{2, \\dots, p-1\\}$；而对 $T$ 若 $v_{p-1}v_p \\in E$ 则 $p \\in T$，这样 $S \\cup T$ 大小为 $p-1$ 吗？不，$S \\cup T \\subseteq \\{2, \\dots, p\\}$ 大小最大是 $p-1$，而 $|S| + |T| \\ge p$！）。\n由抽屉原理（或容斥原理）：\n$$|S \\cap T| = |S| + |T| - |S \\cup T| \\ge \\deg_G(v_1) + \\deg_G(v_p) - (p - 1) \\ge p - (p - 1) = 1.$$\n（注：即使 $p \\in T$，因 $p \\notin S$，故交集元素 $i \\in S \\cap T$ 必满足 $2 \\le i \\le p-1$，精确一点若 $i=2$ 则 $v_{i-1}=v_1$ 与 $v_p$ 不相邻，故 $2 \\notin T$，从而 $S \\cup T \\subseteq \\{2, \\dots, p\\}$ 严格成立，且事实上 $S \\cap T \\subseteq \\{3, \\dots, p-1\\}$。）\n于是存在某个 $i \\in S \\cap T$，即 $v_1 v_i \\in E(G)$ 且 $v_{i-1} v_p \\in E(G)$。此时\n$$v_1 v_2 \\cdots v_{i-1} v_p v_{p-1} \\cdots v_i v_1$$\n是 $G$ 中的一条哈密顿圈，这与 $G$ 不是哈密顿图矛盾！故 $G$ 必为哈密顿图。",
      "note": ""
    },
    {
      "id": "exam_2025wt_09",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "exam_main",
      "source_detail": "《2025秋问天讲师团模拟试题》二、证明题第3题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "极大平面图",
        "最小度",
        "欧拉公式推论"
      ],
      "question": "设 $G$ 是一张 $(p, q)$ 图（简单极大平面图）。\nI. 如果 $G$ 是一张极大平面图而且 $p \\ge 4$，证明：$\\delta(G) \\ge 3$；\nII. 在 $p \\ge 4$ 时，证明：$G$ 中有 $4$ 个度不超过 $5$ 的顶点。",
      "answer": "【参考解答】\nI. 【证明】由极大平面图（$p \\ge 3$）的性质：在平面嵌入下，图 $G$ 连通且每个面的边界都是长度为 $3$ 的圈（三角形），并且对任意边均落在两个不同三角形面的边界上（因为 $p \\ge 4$ 时不存在由单一三角形双面嵌套构成全部图的情况）。\n假设存在顶点 $v \\in V(G)$ 使得 $\\deg(v) \\le 2$。\n- 若 $\\deg(v) = 0$，由于 $p \\ge 4$，在 $v$ 所在的面中必存在其他顶点，将 $v$ 与之连边不会破坏平面性，这与 $G$ 是极大平面图矛盾；\n- 若 $\\deg(v) = 1$，则与 $v$ 关联的唯一边是桥，从而 $v$ 所在的面边界包含该桥两次，不可能是 $3$-圈，与极大平面图所有面均为 $3$-圈矛盾；\n- 若 $\\deg(v) = 2$，设与 $v$ 相邻的两个顶点为 $u, w$。由于 $G$ 中包含 $v$ 的边仅有 $vu, vw$，若 $uw \\notin E(G)$，则在 $v$ 关联的某面中可直接添加边 $uw$ 而不破坏平面性，矛盾；若 $uw \\in E(G)$，则 $v-u-w-v$ 构成一个 $3$-圈，它把平面分成内部和外部两个区域。因为 $p \\ge 4$ 且 $G$ 连通，其余 $p - 3 \\ge 1$ 个顶点必位于该 $3$-圈的外部（或内部）区域中，且不与 $v$ 相邻，从而包含 $v$ 的外部（或内部）面的边界除 $u, v, w$ 外还必须包含其他顶点（或该区域内的顶点可与 $v$ 连边而不与其它边交叉），这既破坏了“所有面均为 $3$-圈”又破坏了极大性，矛盾！\n综上，对所有 $v \\in V(G)$ 均有 $\\deg(v) \\ge 3$，即 $\\delta(G) \\ge 3$。\n\nII. 【证明】（承接第 I 问条件，$G$ 为 $p \\ge 4$ 的极大平面图。）\n由简单平面图的欧拉定理推论，边数满足 $q = 3p - 6$，故所有顶点的度数之和为\n$$\\sum_{v \\in V(G)} \\deg(v) = 2q = 6p - 12.$$\n采用反证法。假设 $G$ 中度不超过 $5$ 的顶点至多只有 $3$ 个（设其集合为 $S$，$|S| \\le 3$），则其余 $p - |S|$ 个顶点的度数均大于或等于 $6$。\n由第 I 问已证 $\\delta(G) \\ge 3$，故 $S$ 中每个顶点的度数均不少于 $3$，从而总度数满足\n$$\\sum_{v \\in V(G)} \\deg(v) \\ge 3|S| + 6(p - |S|) = 6p - 3|S| \\ge 6p - 3 \\times 3 = 6p - 9.$$\n于是有 $6p - 12 \\ge 6p - 9$，即 $-12 \\ge -9$，矛盾！\n因此假设不成立，$G$ 中至少有 $4$ 个度不超过 $5$ 的顶点。",
      "note": "注：第 II 问承接第 I 问“$G$ 为极大平面图”的设定（此时直接利用 $\\delta(G)\\ge 3$ 和 $2q=6p-12$ 一步得出矛盾）。"
    },
    {
      "id": "hw_ch09_01",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "hw_26fall",
      "source_detail": "26秋第9章作业第1题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "哈密顿圈",
        "Tutte碎片",
        "边收缩",
        "反证法"
      ],
      "question": "利用教材 217 页例 8.8 的结论证明图 1 中没有同时包含边 $x$ 和 $y$ 的哈密顿圈。\n（图 1 描述：一个 $14$ 顶点 $3$-正则平面图，由内层一个五边形圈，外层顶部 $1$ 个顶点、底部 $2$ 个相邻顶点，以及左、右各 $1$ 个三角形组成。顶部顶点分别连接左三角形上顶点、右三角形上顶点及内五边形顶部顶点；左三角形包含外侧边 $x$ 及其对向顶点 $u$，其中 $x$ 的两端点分别连向顶部顶点与左下角底顶点，$u$ 连向内五边形左上顶点；对称地，右三角形包含外侧边 $y$ 及其对向顶点 $v$，其中 $y$ 的两端点分别连向顶部顶点与右下角底顶点，$v$ 连向内五边形右上顶点；底部两顶点除互相邻接外，还分别连接内五边形左下与右下顶点。）",
      "answer": "【证明】采用反证法。假设图 1（即解答图 9-1）中存在一个同时包含边 $x$ 和边 $y$ 的哈密顿圈 $C$。\n\n将边 $x$ 和边 $y$ 分别收缩为两个顶点 $s$ 和 $t$，得到缩简图（对应解答图 9-1-1）。由于 $x$ 和 $y$ 均在哈密顿圈 $C$ 上，收缩后 $C$ 仍对应新图的一个哈密顿圈；同时，左三角形中与 $x$ 相对的顶点 $u$ 和右三角形中与 $y$ 相对的顶点 $v$ 在新图中变成度为 $2$ 的顶点，故它们的两条关联边（分别记为 $su, ur$ 和 $tv, vp$，其中 $r, p$ 为内五边形的左上、右上顶点）必都在该哈密顿圈上。\n\n将度为 $2$ 的顶点 $u$ 及其两条关联边合并为一条边 $sr$，将 $v$ 及其两条关联边合并为一条边 $tp$，即得到教材例 8.8（第 217 页，对应旧版教材第 284 页例 9.2.2）中的图，且与 $s, t$ 对应位置（原图 9-1-1 中 $sr, tp$ 对应关系）处于同一个哈密顿圈上，这与教材例 8.8 的结论矛盾。\n\n因此，图 1 中没有同时包含边 $x$ 和 $y$ 的哈密顿圈。",
      "note": "26秋原文所指“教材217页例8.8”对应新版教材，23级解答中称为“284页例9.2.2”，均指收缩后得到的经典 $10$ 顶点非哈密顿性质引理。"
    },
    {
      "id": "hw_ch09_02",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "hw_26fall",
      "source_detail": "26秋第9章作业第2题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "Tutte图",
        "哈密顿图",
        "反证法",
        "平面3-正则图"
      ],
      "question": "利用上面第 1 题的结论证明图 2 所示的 Tutte 图不是哈密顿图。\n（图 2 Tutte 图描述：具有 $46$ 个顶点的 $3$-正则平面图，由中心顶点 $u$（度为 $3$）连接三个同构的 $15$ 顶点 Tutte 碎片（左上方、右上方和正下方各一个）构成，三个碎片的外侧拐角再两两由 $3$ 条外边相连。在正下方碎片中，与 $u$ 相连的顶点记为 $v_1$，$v_1$ 在该碎片内还邻接 $v_2, v_3$；该碎片左下角顶点 $v_6$ 与左上角碎片左下角顶点 $v_7$ 相连，右下角顶点 $v_4$ 与右上角碎片右下角顶点 $v_5$ 相连，左上与右上碎片的最顶部顶点间亦有一条外边相连。）",
      "answer": "【证明】采用反证法。假设 Tutte 图是哈密顿图，则它存在一个哈密顿圈 $C$。因为中心顶点 $u$ 的度 $\\deg(u) = 3$，所以与 $u$ 关联的 $3$ 条边中恰有 $2$ 条在 $C$ 上，从而至少有 $1$ 条不在 $C$ 上。由对称性，不妨设连接 $u$ 与下方碎片的边 $uv_1$ 不在 $C$ 上。\n\n于是，删去边 $uv_1$ 后的图 $G - uv_1$ 仍含有哈密顿圈 $C$。此时 $\\deg_{G-uv_1}(v_1) = 2$，因此 $v_1$ 的两条关联边 $v_1v_2$ 和 $v_1v_3$ 必都在 $C$ 上。\n\n在 $G - uv_1$ 中，连接下方碎片与上方两个碎片的边仅剩 $v_4v_5$ 与 $v_6v_7$（若去掉 $v_4v_5$，则 $v_6v_7$ 将成为桥）。因此 $v_4v_5$ 与 $v_6v_7$ 均必须在哈密顿圈 $C$ 上，且上方两个碎片中的所有顶点必须通过 $C$ 上一条从 $v_5$ 到 $v_7$ 的路 $v_5 \\cdots v_7$ 串接起来。\n\n将路 $v_4v_5 \\cdots v_7v_6$ 收缩为单条边 $v_4v_6$，并将路 $v_2v_1v_3$ 收缩为单条边 $v_2v_3$，则下方碎片化为第 1 题图 1（图 9-1）所示的图，且上述哈密顿圈 $C$ 收缩为该图的一个同时包含边 $v_2v_3$（对应边 $x$ 或 $y$）与 $v_4v_6$（对应另一边）的哈密顿圈 $C_1$。由第 1 题的结论这是不可能的，矛盾！\n\n因此，Tutte 图不是哈密顿图。",
      "note": "Tutte 图是“$3$-连通平面 $3$-正则图未必是哈密顿图”（否证 Tait 猜想）的著名反例。"
    },
    {
      "id": "hw_ch09_03",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "hw_26fall",
      "source_detail": "26秋第9章作业第3题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "平面图",
        "欧拉公式",
        "顶点度下界"
      ],
      "question": "设 $G$ 是具有 $p$ 个顶点的平面连通图，面数为 $f$，则：\n(1) 如果 $p \\ge 3$，则 $f \\le 2p-4$；\n(2) 如果 $\\delta(G)=4$，则 $G$ 中至少有 $6$ 个顶点的度小于等于 $5$。",
      "answer": "【证明】\n(1) 由平面连通图的欧拉公式 $p - q + f = 2$，得 $f = q + 2 - p$。当 $p \\ge 3$ 时，平面简单连通图满足边数上界 $q \\le 3p - 6$，代入得\n$$f = q + 2 - p \\le (3p - 6) + 2 - p = 2p - 4.$$\n\n(2) 采用反证法。假设 $G$ 中至多含有 $5$ 个度小于等于 $5$ 的顶点。因为 $\\delta(G)=4$，这至多 $5$ 个顶点的度数均 $\\ge 4$，而其余至少 $p - 5$ 个顶点的度数均 $\\ge 6$（注意由 $\\delta(G)=4$ 易知 $p \\ge 5$）。由握手定理，得\n$$2q = \\sum_{v \\in V} \\deg(v) \\ge 5 \\times 4 + 6 \\times (p - 5) = 6p - 10,$$\n即 $q \\ge 3p - 5$，这与平面图边数上界 $q \\le 3p - 6$ 相矛盾！\n因此，$G$ 中至少有 $6$ 个顶点的度小于等于 $5$。",
      "note": "期末高频证明题，(2) 常作为平面图 $6$-色或 $5$-色定理归纳步的核心引理。"
    },
    {
      "id": "hw_ch09_04",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "hw_26fall",
      "source_detail": "26秋第9章作业第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "图的着色",
        "色数",
        "边数下界"
      ],
      "question": "设 $G=(V, E)$，色数 $\\chi(G)=k$（原题记作 $\\kappa(G)=k$），则 $G$ 中至少有 $k(k-1)/2$ 条边。",
      "answer": "【证明】给定 $G$ 的一种 $k$-正常着色，设着 $c_1, c_2, \\dots, c_k$ 色的非空顶点子集分别为 $V_1, V_2, \\dots, V_k$。则对任意 $1 \\le i < j \\le k$，$V_i$ 与 $V_j$ 之间至少存在一条边。\n\n否则，若某对 $V_i$ 与 $V_j$（$i \\neq j$）之间没有任何边相连，则可将 $V_i$ 与 $V_j$ 中所有顶点合并着同一种颜色，从而得到 $G$ 的一种 $(k-1)$-着色，这与 $\\chi(G)=k$ 矛盾。\n\n由于互不相同的色类对 $\\{V_i, V_j\\}$ 共有 $\\binom{k}{2} = \\frac{k(k-1)}{2}$ 对，且每对色类间至少有 $1$ 条边，这些边互不相同，因此 $G$ 中至少有 $\\frac{k(k-1)}{2}$ 条边。",
      "note": "哈工大教材与作业中部分地方将色数记为 $\\kappa(G)$，现代标准教材记为 $\\chi(G)$，解答中已作说明；亦可用数学归纳法证明。"
    },
    {
      "id": "hw_ch09_05",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "hw_26fall",
      "source_detail": "26秋第9章作业第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "平面图",
        "欧拉公式",
        "面度",
        "握手定理"
      ],
      "question": "设 $G$ 是面数 $f < 12$ 的平面图，$G$ 中顶点度至少为 $3$，则 $G$ 中存在至多由 $4$ 条边围成的面。",
      "answer": "【参考解答】采用反证法。假设 $G$ 中不存在至多由 $4$ 条边围成的面，即 $G$ 的每个面的边界长度（面的次数）均至少为 $5$。设 $G$ 有 $p$ 个顶点、$q$ 条边、$f$ 个面和 $k$ 个连通分支（$k \\ge 1$）。\n\n1. 对每个面求和，由面的次数与边数的关系，有\n$$2q = \\sum_{R} \\deg(R) \\ge 5f \\implies f \\le \\frac{2}{5}q \\quad \\left(\\text{即 } q \\ge \\frac{5}{2}f\\right).$$\n2. 对每个顶点求和，因为 $\\delta(G) \\ge 3$，由握手定理，有\n$$2q = \\sum_{v \\in V} \\deg(v) \\ge 3p \\implies p \\le \\frac{2}{3}q.$$\n3. 由平面图的广义欧拉公式 $p - q + f = k + 1 \\ge 2$，代入 $p \\le \\frac{2}{3}q$，得\n$$2 \\le p - q + f \\le \\frac{2}{3}q - q + f = f - \\frac{1}{3}q.$$\n再将 $q \\ge \\frac{5}{2}f$ 代入，得\n$$2 \\le f - \\frac{1}{3} \\cdot \\frac{5}{2}f = \\frac{1}{6}f \\implies f \\ge 12,$$\n这与已知条件 $f < 12$ 相矛盾！\n\n因此，$G$ 中必存在至多由 $4$ 条边围成的面。",
      "note": "26秋新增题。该界是紧的，例如正十二面体平面图恰有 $f=12$、$\\delta=3$，且所有面均为五边形（$5$ 条边）。"
    },
    {
      "id": "tbex_ch09_01",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章例9.4",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "欧拉公式",
        "凸多面体",
        "平面图"
      ],
      "question": "证明：不存在 $7$ 条棱的凸多面体。",
      "answer": "【证明】采用反证法。\n假设存在 $7$ 条棱的凸多面体，其对应的平面连通图为 $G=(V,E)$，则 $q=7$。由欧拉公式 $p-q+f=2$ 可得 $p-7+f=2$，即 $p+f=9$。\n又因为每个面至少有 $3$ 条边，且每条边在两个面上，于是 $2q = 14 \\ge 3f$，即 $f \\le \\frac{14}{3}$，从而 $f \\le 4$，故 $p = 9 - f \\ge 5$。\n但因为凸多面体每个顶点的度至少为 $3$，则 $3p \\le \\sum_{v \\in V} \\deg v = 2q = 14$，即 $p \\le \\frac{14}{3}$，从而 $p \\le 4$，矛盾。\n因此，不存在 $7$ 条棱的凸多面体。",
      "note": "原书书写为“$f \\le 14/3$，所以 $f=4$，故 $p=5$……$p=4$ 矛盾”，严谨推导应为 $f \\le 4 \\implies p \\ge 5$ 与 $p \\le 4$ 矛盾。"
    },
    {
      "id": "tbex_ch09_02",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章例9.5",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "凸多面体",
        "欧拉公式",
        "构造法"
      ],
      "question": "对于什么样的 $q$ 值，存在 $q$ 条棱的凸多面体？",
      "answer": "【解】当且仅当 $q \\ge 6$ 且 $q \\ne 7$ 时，存在 $q$ 条棱的凸多面体。下面通过构造法证明对 $q \\ge 6$ 且 $q \\ne 7$ 必存在 $q$ 条棱的凸多面体（见原书图9.3）：\n设 $k \\in \\mathbb{N}$。\n（1）当 $k \\ge 3$ 时，以 $k$ 边形为底的棱锥是凸多面体，底面有 $k$ 条棱、侧面有 $k$ 条棱，共有 $2k$ 条棱，由此覆盖所有 $q \\ge 6$ 的偶数。\n（2）当 $k \\ge 4$ 时，以 $k-1$ 边形为底的棱锥（共有 $2(k-1)$ 条棱）是一个凸多面体，将其底角（度为 $3$ 的顶点）“锯掉一个小尖儿”（新增一个三角形截面及 $3$ 条棱，见原书图9.3，通过“锯掉一个小尖儿”构造具有 $2k+1$ 条棱的凸多面体），得到的仍是凸多面体，共有 $2(k-1)+3 = 2k+1$ 条棱，由此覆盖所有 $q \\ge 9$ 的奇数。\n再结合例9.4（$q=7$ 不存在）以及凸多面体至少有 $4$ 个顶点且顶点度 $\\ge 3$（故 $2q \\ge 3 \\times 4 \\implies q \\ge 6$），可知当且仅当 $q \\ge 6$ 且 $q \\ne 7$ 时存在 $q$ 条棱的凸多面体。",
      "note": ""
    },
    {
      "id": "tbex_ch09_03",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章例9.6",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "正多面体",
        "欧拉公式",
        "欧拉定理"
      ],
      "question": "各个面都是全等的多边形且各个多面角都是全等的多面角的多面体称为正多面体，利用欧拉公式证明：正多面体只有 $5$ 种。",
      "answer": "【证明】每个正多面体对应一个平面连通图 $G=(V,E)$（正四面体、正六面体、正八面体示意图见原书图9.4）。设 $G$ 是一个 $(p,q)$ 图，$\\forall v \\in V, \\deg v = m$（则 $m \\ge 3$），每个面的边数记为 $n$（则 $n \\ge 3$），假设 $G$ 共有 $f$ 个面。\n由欧拉定理（握手定理）知 $mp = 2q$，从而有 $p = \\frac{2q}{m}$；又因为每条边在两个面上，所以 $nf = 2q$，于是 $f = \\frac{2q}{n}$。\n将 $p = \\frac{2q}{m}$ 和 $f = \\frac{2q}{n}$ 代入欧拉公式 $p - q + f = 2$，得\n$$\\frac{2q}{m} - q + \\frac{2q}{n} = 2$$\n亦即\n$$\\frac{1}{m} + \\frac{1}{n} = \\frac{1}{2} + \\frac{1}{q}$$\n由于 $\\frac{1}{q} > 0$，故 $\\frac{1}{m} + \\frac{1}{n} > \\frac{1}{2}$。因此，$m$ 和 $n$ 不能同时大于 $3$，于是 $m$ 和 $n$ 必有一个等于 $3$。\n- 如果 $m = 3$，则 $\\frac{1}{n} > \\frac{1}{6}$，结合 $n \\ge 3$ 得 $n = 3, 4$ 或 $5$；\n- 如果 $n = 3$，则 $\\frac{1}{m} > \\frac{1}{6}$，结合 $m \\ge 3$ 得 $m = 3, 4$ 或 $5$。\n综合这两种情况，$m$ 和 $n$ 的组合只有 $5$ 种：\n① $m=3, n=3$（正四面体，$p=4, q=6, f=4$）；\n② $m=3, n=4$（正六面体，$p=8, q=12, f=6$）；\n③ $m=4, n=3$（正八面体，$p=6, q=12, f=8$）；\n④ $m=3, n=5$（正十二面体，$p=20, q=30, f=12$）；\n⑤ $m=5, n=3$（正二十面体，$p=12, q=30, f=20$）。\n因此，正多面体只有 $5$ 种。",
      "note": "高频必考证明题，注意公式变形 $1/m + 1/n = 1/2 + 1/q$ 及分类讨论。"
    },
    {
      "id": "tbex_ch09_04",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章例9.7",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "Grinberg定理",
        "非哈密顿平面图",
        "平面图"
      ],
      "question": "应用 Grinberg 定理证明：原书图9.5所示的 Grinberg 图（一个 $3$-正则平面图，其外部面次数为 $9$，内部共有 $3$ 个 $8$ 次面，其余内部面次数均为 $5$）不是哈密顿图。",
      "answer": "【证明】采用反证法。\n假设原书图9.5所示的 Grinberg 图是哈密顿图，设其有一个哈密顿圈 $C$，记 $f_i$ 为 $C$ 的内部由 $i$ 条边围成的面的个数，$g_i$ 为 $C$ 的外部由 $i$ 条边围成的面的个数。\n由于图中只存在次数为 $5, 8, 9$ 的面，根据 Grinberg 定理（定理9.2）的性质（3）：\n$$\\sum_{i=1}^{p} (i-2)(f_i - g_i) = 0$$\n可得\n$$3(f_5 - g_5) + 6(f_8 - g_8) + 7(f_9 - g_9) = 0$$\n由于图中次数为 $9$ 的面只有一个（即外部面），因此 $f_9 - g_9 = \\pm 1$，从而\n$$3(f_5 - g_5) + 6(f_8 - g_8) = \\pm 7$$\n该等式左端能被 $3$ 整除而右端不能被 $3$ 整除，所以不成立，矛盾。\n因此，图9.5所示的 Grinberg 图不是哈密顿图。",
      "note": "Grinberg 图共有 $46$ 个顶点、$69$ 条边、$25$ 个面（$1$ 个 $9$ 次面、$3$ 个 $8$ 次面、$21$ 个 $5$ 次面），是利用 Grinberg 定理同余条件判定非哈密顿平面图的典型例题。"
    },
    {
      "id": "tbex_ch09_05",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章例9.8",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "Grinberg定理",
        "哈密顿圈",
        "平面图"
      ],
      "question": "证明：原书图9.6中的哈密顿平面图（五棱柱结构平面图：由内、外两个 $5$ 次面及中间一圈 $5$ 个 $4$ 次面组成），图中两条不相邻的侧棱边 $x$ 和边 $y$ 不能同时出现在一个哈密顿圈上。",
      "answer": "【证明】显然，原书图9.6中的图是一个哈密顿平面图，且其所有面仅为 $4$ 次面（共 $5$ 个）和 $5$ 次面（共 $2$ 个）。\n由 Grinberg 定理（定理9.2）可得：\n$$2(f_4 - g_4) + 3(f_5 - g_5) = 0$$\n亦即 $f_4 - g_4$ 能被 $3$ 整除。因为 $4$ 次面共有 $5$ 个（即 $f_4 + g_4 = 5$），所以 $f_4 - g_4 = \\pm 3$，因此对于该图的每个哈密顿圈 $C$，必有 $4$ 个 $4$ 次面在 $C$ 的外部、$1$ 个 $4$ 次面在 $C$ 的内部，或者有 $1$ 个 $4$ 次面在 $C$ 的外部、$4$ 个 $4$ 次面在 $C$ 的内部。\n假设边 $x$ 和边 $y$ 同时出现在一个哈密顿圈 $C$ 上。由于每条非桥边恰为两个面的公共边界，而圈将平面分为内部与外部，故以 $x$ 为公共边的两个 $4$ 次面必有 $1$ 个在 $C$ 的内部、$1$ 个在 $C$ 的外部；同理，以 $y$ 为公共边的两个 $4$ 次面亦必有 $1$ 个在 $C$ 的内部、$1$ 个在 $C$ 的外部。\n由于与 $x$ 关联的两个 $4$ 次面和与 $y$ 关联的两个 $4$ 次面互不重合（$x$ 与 $y$ 不相邻且不共面），于是 $C$ 的内部与外部都至少有两个 $4$ 次面，矛盾。\n因此，边 $x$ 和边 $y$ 不能同时出现在一个哈密顿圈上。",
      "note": "【勘误提示】原书图9.6在印刷时漏绘了顶部外五边形顶点与内五边形顶点之间的一条连接边；按证明中“$4$ 次面共有 $5$ 个，且 $x,y$ 分别为两对互不相交的 $4$ 次面的公共边”，该图实为五棱柱图（$10$ 顶点、$15$ 条边，两个 $5$ 次面与五个 $4$ 次面）。"
    },
    {
      "id": "tbex_ch09_06",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章例9.10",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "欧拉公式",
        "生成树",
        "内部面"
      ],
      "question": "证明：连通平面图 $G$ 中删去其一生成树的所有边，所剩下的边的条数恰为 $G$ 的有界面（内部面）的个数。",
      "answer": "【证明】设 $G=(V,E)$ 是有 $f$ 个面的 $(p,q)$ 连通平面图，由欧拉公式有 $p - q + f = 2$。\n$G$ 的任一生成树都有 $p - 1$ 条边，所以删去任一生成树的所有边后，所剩下的边数为 $q - (p - 1) = q - p + 1$。\n由于 $f = (q - p + 1) + 1$，所以 $q - p + 1 = f - 1$。\n而平面图的面中有唯一的外部面，其余面皆为内部面（有界面），故内部面数恰为 $f - 1$，即剩下的边数正好为内部面数。",
      "note": "该结论表明平面图基本圈（余树弦数 $q-p+1$）的数量等于其内部面数。"
    },
    {
      "id": "tbex_ch09_07",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章例9.11",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "极大平面图",
        "欧拉公式推论",
        "建模"
      ],
      "question": "$n$ 个直径为 $1$ 的玻璃球（$n \\ge 3$）任意撒向地面，问：至多有几对球两两相切？",
      "answer": "【解】将落地后的 $n$ 个球看作 $n$ 个顶点，两个顶点之间有一条边当且仅当相应的两球相切。由于各球直径相等且均在水平地面上，球心连线在地面上的投影互不相交，从而得到一个有 $n$ 个顶点的平面图 $G$。\n所求问题即为求 $n$ 阶平面图 $G$ 的最大边数 $q$。\n由欧拉公式推论（推论9.3）可知，任意 $n$ 阶平面图满足 $q \\le 3n - 6$（当且仅当 $G$ 为极大平面图时取等号，且平面上可构造出达到上界的配置）。\n因此，至多有 $3n - 6$ 对球两两相切。",
      "note": "注意题目条件 $n \\ge 3$ 恰好保证推论9.3（$q \\le 3p - 6$）适用。"
    },
    {
      "id": "tbex_ch09_08",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章例9.12",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "顶点着色",
        "色数",
        "Petersen图"
      ],
      "question": "求 Petersen 图（原书写作 Peterson 图）的顶点色数 $\\chi(G)$，并构造它的一种 $3$-着色方案（见原书图9.8）。",
      "answer": "【解】Petersen 图由外圈 $5$-圈（按顺时针方向依次记顶点为 $u_1, u_2, u_3, u_4, u_5$，其中 $u_1$ 在正上方）、内圈五角星 $5$-圈（对应顶点记为 $v_1, v_2, v_3, v_4, v_5$，其中 $v_i$ 与 $v_{i+2\\pmod 5}$ 相邻）以及连接内外圈的 $5$ 条轮辐边 $u_i v_i$（$i=1,2,3,4,5$）组成。\n因为 Petersen 图含有长度为 $5$ 的奇圈，所以 $\\chi(G) \\ge 3$。\n按原书图9.8构造 $3$-着色方案如下（可用颜色 $c_1, c_2, c_3$）：\n- 外圈顶点：$u_1$ 染 $c_1$，$u_2$ 染 $c_2$，$u_3$ 染 $c_3$，$u_4$ 染 $c_1$，$u_5$ 染 $c_2$；\n- 内圈顶点：$v_1$ 染 $c_2$，$v_2$ 染 $c_1$，$v_3$ 染 $c_1$，$v_4$ 染 $c_3$，$v_5$ 染 $c_3$。\n经检验，外圈相邻顶点、轮辐边两端顶点以及内圈五角星相邻顶点均不同色，故该图是 $3$-可着色的，从而 $\\chi(G) = 3$。",
      "note": "亦可直接由 Brooks 定理（定理9.7）结合含奇圈直接得出 $\\chi(G)=3$。"
    },
    {
      "id": "tbex_ch09_09",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章例9.13",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "顶点着色",
        "色数",
        "图论建模"
      ],
      "question": "（考试安排问题）某高校共有 $n$ 门选修课 $c_1, c_2, \\cdots, c_n$ 需要进行期末考试，同一个学生不能在同一时间段参加两门课或两门以上课的考试，问：最少需要安排几场考试？如何建立图论模型求解？",
      "answer": "【解】建立图模型 $G=(V,E)$：令顶点集 $V = \\{c_1, c_2, \\cdots, c_n\\}$，$c_i c_j \\in E$ 当且仅当选修课 $c_i$ 与 $c_j$ 被同一个学生同时选修。\n对图 $G$ 进行正常顶点着色，同一颜色的顶点集（独立集）对应安排在同一时间段考试的课程集合（互不冲突）。\n于是，求最少的考试场次数的问题转换为求图 $G$ 的顶点色数 $\\chi(G)$。",
      "note": ""
    },
    {
      "id": "tbex_ch09_10",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章例9.14",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "顶点着色",
        "色数",
        "图论建模"
      ],
      "question": "（化学品仓库隔间设计问题）某工厂生产 $n$ 种化学品 $c_1, c_2, \\cdots, c_n$，其中的某些制品互不相容，如果相互接触会发生化学反应甚至引起爆炸，为安全起见，该工厂必须把仓库划分成若干隔间，以便把互不相容的制品放在不同的隔间，试问该仓库至少应划分成几个隔间？如何建立图论模型求解？",
      "answer": "【解】建立图模型 $G=(V,E)$：令顶点集 $V = \\{c_1, c_2, \\cdots, c_n\\}$，$c_i c_j \\in E$ 当且仅当化学品 $c_i$ 与 $c_j$ 互不相容。\n对图 $G$ 进行正常顶点着色，同一颜色的顶点集（独立集）对应可安全存放在同一隔间中的化学品集合。\n于是，求最少隔间数的问题转换为求图 $G$ 的顶点色数 $\\chi(G)$。",
      "note": ""
    },
    {
      "id": "tbex_ch09_11",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章例9.15",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "边着色",
        "边色数",
        "Vizing定理",
        "Petersen图"
      ],
      "question": "给出 Petersen 图（原书写作 Peterson 图）的边色数 $\\chi'(G)$，并构造其一种 $4$-边着色方案（见原书图9.13）。",
      "answer": "【解】Petersen 图的最大度 $\\Delta(G) = 3$，由 Vizing 定理（定理9.14）知 $3 \\le \\chi'(G) \\le 4$。由于 Petersen 图不存在 $3$-边着色（否则其必可分解为 $3$ 个完美匹配从而具有 $2$-因子，但可验证其不存在不含奇圈的 $2$-因子/不满足 $3$-边可着色性），故其边色数 $\\chi'(G) = 4$。\n按原书图9.13构造一种 $4$-边着色方案如下（设外圈 $5$-圈顺时针顶点为 $u_1, u_2, u_3, u_4, u_5$，其中 $u_1$ 在正上方；内圈五角星对应顶点为 $v_1, v_2, v_3, v_4, v_5$，轮辐边为 $u_i v_i$）：\n- 外圈 $5$ 条边：$u_5 u_1$ 染 $c_1$，$u_1 u_2$ 染 $c_3$，$u_2 u_3$ 染 $c_4$，$u_3 u_4$ 染 $c_1$，$u_4 u_5$ 染 $c_3$；\n- $5$ 条轮辐边：$u_1 v_1, u_2 v_2, u_3 v_3, u_4 v_4, u_5 v_5$ 均染 $c_2$；\n- 内圈五角星 $5$ 条边：$v_1 v_4$ 染 $c_1$，$v_1 v_3$ 染 $c_3$，$v_2 v_5$ 染 $c_4$，$v_2 v_4$ 染 $c_3$，$v_3 v_5$ 染 $c_1$。\n经检验，任一顶点关联的三条边颜色均互不相同，即为 Petersen 图的一种合法 $4$-边着色。",
      "note": "Petersen 图是边色数达到 Vizing 定理上界 $\\Delta(G)+1$（即第二类图）的最经典反例。"
    },
    {
      "id": "tbex_ch09_12",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章9.6习题选解例9.16",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "欧拉公式",
        "无三角形平面图",
        "最小度"
      ],
      "question": "设 $G$ 是一个没有三角形的平面图。应用欧拉公式证明 $G$ 中有一个顶点 $v$ 使得 $\\deg v \\le 3$。",
      "answer": "【证明】采用反证法。假若不然，则对 $\\forall v \\in V$，均有 $\\deg v \\ge 4$，从而有 $4p \\le \\sum_{v \\in V} \\deg v = 2q$，亦即 $4p \\le 2q$。\n其次，由于 $G$ 中没有三角形（且不含重边与自环的简单图前提下；若为树或含桥，也可先对 $G$ 的一个极小不可满足连通分支或一般情况处理），当 $G$ 连通且有圈时每个面上至少有 $4$ 条边（若无圈则是树，必有度 $\\le 1$ 的顶点，与 $\\deg v \\ge 4$ 矛盾），于是有 $4f \\le 2q$。\n若 $G$ 不连通，可对它的任一连通分支应用上述讨论（不失一般性设 $G$ 连通），故 $4(p + f) \\le 4q$，即 $p - q + f \\le 0$，这与连通平面图的欧拉公式 $p - q + f = 2$ 相矛盾。\n因此，$G$ 中存在一个顶点 $v$ 使得 $\\deg v \\le 3$。",
      "note": "等价于对无三角形平面图有 $\\delta(G) \\le 3$，也可直接由推论9.5（若连通且 $p \\ge 3$ 则 $q \\le 2p-4$）得出 $2q \\le 4p-8 < 4p$。"
    },
    {
      "id": "tbex_ch09_13",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章9.6习题选解例9.17",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "无三角形平面图",
        "顶点着色",
        "数学归纳法"
      ],
      "question": "设 $G$ 是一个没有三角形的 $(p,q)$ 平面图。应用数学归纳法证明 $\\chi(G) \\le 4$（实际上可以证明 $\\chi(G) \\le 3$）。",
      "answer": "【证明】施归纳于顶点数 $p$。\n显然，$p = 1, 2, 3, 4$ 时结论成立。\n假设 $p = k \\ge 4$ 时结论成立，往证对 $p = k+1$ 时结论成立。\n设 $G=(V,E)$ 是一个没有三角形的 $(k+1, q)$ 平面图。由例9.16可知，$\\exists v \\in V$ 使得 $\\deg v \\le 3$。\n因为 $G - v$ 仍是一个没有三角形的 $k$ 阶平面图，由归纳假设，$\\chi(G - v) \\le 4$。\n在 $G - v$ 的一个 $4$-着色方案中，与 $v$ 邻接的至多 $3$ 个顶点至多使用 $3$ 种颜色，于是用剩下的至少 $1$ 种颜色为 $v$ 染色，即可得到 $G$ 的一个 $4$-着色方案，故 $\\chi(G) \\le 4$。",
      "note": "注：无三角形平面图 $\\chi(G) \\le 3$ 即为 Grötzsch 定理。"
    },
    {
      "id": "tbex_ch09_14",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章9.6习题选解例9.18",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "色数下界",
        "正则图",
        "独立数"
      ],
      "question": "设 $G=(V,E)$ 是一个具有 $p$ 个顶点的 $d$-正则图（$d < p$），证明：$\\chi(G) \\ge \\frac{p}{p-d}$。",
      "answer": "【证明】$\\forall v \\in V$，与 $v$ 不邻接的顶点（不含 $v$ 自身）有 $p - d - 1$ 个，因此与 $v$ 着相同颜色的顶点数（含 $v$ 自身，同一色组构成独立集）至多为 $(p - d - 1) + 1 = p - d$。\n设 $\\chi(G)$ 种颜色将 $V$ 划分为 $\\chi(G)$ 个色组，每个色组的顶点数不超过 $p - d$，所以\n$$p \\le \\chi(G)(p - d)$$\n亦即 $\\chi(G) \\ge \\frac{p}{p-d}$。",
      "note": "本质利用了结论 $\\alpha(G) \\le p - d$ 与 $\\chi(G) \\cdot \\alpha(G) \\ge p$。"
    },
    {
      "id": "tbex_ch09_15",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章9.6习题选解例9.19",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "色数下界",
        "柯西不等式",
        "握手定理"
      ],
      "question": "设 $G=(V,E)$ 是一个 $(p,q)$ 图，证明：$\\chi(G) \\ge \\frac{p^2}{p^2 - 2q}$。",
      "answer": "【证明】给定 $G$ 的一种 $\\chi(G)$-着色方案，对 $\\forall i \\, (1 \\le i \\le \\chi(G))$，假设着第 $i$ 种色的顶点数为 $n_i$，则 $\\sum_{i=1}^{\\chi(G)} n_i = p$。\n由于同色顶点间无边相连，每个着第 $i$ 种色的顶点 $v$ 至少与同色组的其余 $n_i - 1$ 个顶点不邻接，从而至多与 $p - n_i$ 个顶点邻接，即 $\\deg v \\le p - n_i$。\n根据欧拉定理（握手定理）可知：\n$$2q = \\sum_{v \\in V} \\deg v \\le \\sum_{i=1}^{\\chi(G)} n_i(p - n_i) = p \\sum_{i=1}^{\\chi(G)} n_i - \\sum_{i=1}^{\\chi(G)} n_i^2 = p^2 - \\sum_{i=1}^{\\chi(G)} n_i^2$$\n再由柯西不等式可知，当且仅当各 $n_i = \\frac{p}{\\chi(G)}$ 时，$\\sum_{i=1}^{\\chi(G)} n_i^2$ 达到最小值 $\\chi(G) \\left(\\frac{p}{\\chi(G)}\\right)^2 = \\frac{p^2}{\\chi(G)}$，于是有\n$$p^2 - 2q \\ge \\sum_{i=1}^{\\chi(G)} n_i^2 \\ge \\frac{p^2}{\\chi(G)}$$\n（注：因为图不含自环和重边，$q \\le \\binom{p}{2} < \\frac{p^2}{2}$，故 $p^2 - 2q > 0$。）因此，\n$$\\chi(G) \\ge \\frac{p^2}{p^2 - 2q}$$",
      "note": "非常经典的色数与边数关系不等式，相当于 Turán 定理的推论。"
    },
    {
      "id": "tbex_ch09_16",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章9.6习题选解例9.20",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "Grinberg定理",
        "哈密顿圈",
        "边收缩"
      ],
      "question": "证明：原书图9.16所示的图 $G$（由图9.6对应的平面图在左、右相应部位附带边 $x, y$ 及顶点 $u, v$ 等结构构成）中没有同时包含边 $x$ 和 $y$ 的哈密顿圈。",
      "answer": "【证明】采用反证法。\n假设原书图9.16所示的图 $G$ 中有一个同时包含边 $x$ 和 $y$ 的哈密顿圈 $C$。将 $x, y$ 两边分别收缩为两点 $s$ 和 $t$，于是原图中的顶点 $u, v$ 变成度为 $2$ 的顶点（见原书图9.17，其 $2$-度点 $u$ 邻接于 $s$ 和 $r$，$2$-度点 $v$ 邻接于 $t$ 和 $p$），且所得新图仍含有对应的哈密顿圈。\n由于 $u$ 和 $v$ 的度均为 $2$，与 $u$ 关联的两条邻边（路 $sur$）以及与 $v$ 关联的两条邻边（路 $tvp$）必然全部出现在所有哈密顿圈上。\n将长度均为 $2$ 的路 $sur$ 和 $tvp$ 分别看作一条边，即可得到原书图9.6，并且这两条对应边同时位于图9.6的一个哈密顿圈上，根据例9.8的证明，这是不可能的，矛盾。\n因此，图9.16所示的图 $G$ 中没有同时包含边 $x$ 和 $y$ 的哈密顿圈。",
      "note": "【勘误提示】原书图9.16与图9.17的插图与图9.6类似，印刷时遗漏了顶部内外顶点连边，且图9.16中 $x,y$ 标于外侧上方；理解时应结合例9.8五棱柱结构及收缩后经 $2$-度点 $u,v$ 退化为图9.6的逻辑。"
    },
    {
      "id": "tbex_ch09_17",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章9.6习题选解例9.21",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "Tutte图",
        "非哈密顿平面图",
        "3-正则平面图"
      ],
      "question": "利用例9.20的结论证明：原书图9.18所示的 Tutte 图（由三个对称的 Tutte 构块连接于中心顶点 $v_1$ 及其邻点 $u, v_2, v_3$ 和外围顶点 $v_4, v_5, v_6, v_7$ 等构成的 $3$-正则 $3$-连通平面图）不是哈密顿图。",
      "answer": "【证明】假设原书图9.18所示的 Tutte 图是哈密顿图，则存在哈密顿圈 $C$。因为 $\\deg u = 3$，所以与 $u$ 关联的 $3$ 条边只能有 $2$ 条在 $C$ 上。\n不妨设 $uv_1$ 不在 $C$ 上（由图的对称性，若另一条与中间或右侧构块相连的边不在 $C$ 上，可对相应构块作完全对称的讨论），则 $G - uv_1$ 仍有哈密顿圈 $C_1$，且此时 $\\deg v_1 = 2$。因此，与 $v_1$ 关联的另外两条边 $v_1 v_2$ 和 $v_1 v_3$ 都在 $C_1$ 上（其中 $v_1 v_3$ 与 $v_1 v_2$ 分别为进入两个对称 Tutte 构块的边）。\n在 $G - uv_1$ 中，如果去掉 $v_1 v_3$（或对称地考察左下方构块的三个出口），边 $v_4 v_5$ 将变成桥，故 $v_4 v_5$ 和 $v_6 v_7$ 均在 $C_1$ 上，且 $v_1 v_3 \\cdots v_5 v_4$ 是 $C_1$ 上经过另一构块的一条路。将构块外部分收缩后（原书写作：将其收缩为 $v_4 v_6$ 后得到的图为哈密顿图，从而有哈密顿圈 $C_2$，且 $v_4 v_6$ 在 $C_2$ 上；$v_1 v_2$ 和 $v_4 v_6$ 亦在 $C_1$ 上，将 $v_1 v_2$ 和 $v_6 v_7$ 收缩为 $v_4 v_7$ 后仍在 $C_2$ 上，即 $v_2 v_3$ 和 $v_4 v_6$ 在同一个哈密顿圈 $C_2$ 上），等价于例9.20中所示构块的对应两条边（相当于 $x$ 和 $y$）同时出现在一个哈密顿圈上。根据例9.20的结论，这是不可能的。\n所以，Tutte 图不是哈密顿图。",
      "note": "Tutte 图（$46$ 顶点、$69$ 条边）是泰特（Tait）猜想“每个 $3$-正则 $3$-连通平面图都是哈密顿图”的首个著名反例。原书证明第3–5行顶点下标（如 $v_4 v_6$、$v_4 v_7$ 等）存在印刷笔误，核心逻辑是：在删去 $uv_1$ 后，对某一个含 $2$-度端点的 Tutte 构块，圈 $C_1$ 必同时经过该构块顶部与底部/侧边对应的两条特定边，把构块之外的部分收缩为单点或单边后即与例9.20（或例9.22）矛盾。"
    },
    {
      "id": "tbex_ch09_18",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章9.6习题选解例9.22",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "哈密顿圈",
        "边收缩",
        "反证法"
      ],
      "question": "证明：原书图9.19所示的平面图 $G$（顶部有一条连接左顶点 $u$ 与右顶点 $v$ 的边 $x$，且 $u$ 下方邻接于 $u'$、$v$ 下方邻接于 $v'$，其余部分在原书图9.20中由去边 $x$ 后再收缩 $uu'$ 和 $vv'$ 可化归为图9.16所示结构）的每个哈密顿圈均含有边 $x$。",
      "answer": "【证明】采用反证法。\n假设有一个哈密顿圈不含边 $x$，则 $G - x$ 仍含有哈密顿圈 $C$（如图9.20(a)所示的 $G'$）。\n在 $G'$ 中，因为 $\\deg u = \\deg v = 2$，所以与 $u$ 和 $v$ 关联的边均必在哈密顿圈 $C$ 上（特别是 $uu'$ 和 $vv'$ 均在 $C$ 上）。\n将边 $uu'$ 和 $vv'$ 分别收缩后，得到原书图9.20(b)所示的图 $G''$（与图9.16同构），其中对应于原图顶部的两条边 $x$ 和 $y$ 均在诱导出的哈密顿圈 $C$ 上。\n根据例9.20的结论，这是不可能的，矛盾。\n因此，图9.19所示的图 $G$ 的每个哈密顿圈均含有边 $x$。",
      "note": ""
    },
    {
      "id": "tbex_ch09_19",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章9.6习题选解例9.23",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "欧拉公式",
        "面次数",
        "正十二面体"
      ],
      "question": "设 $G=(V,E)$ 是一个平面图，其面数为 $f$，$f < 12$，$G$ 中顶点的度至少为 $3$，则\n（1）证明：$G$ 中存在至多由 $4$ 条边围成的面。\n（2）举例说明，如果 $f = 12$ 且对 $\\forall v \\in V$，均有 $\\deg v \\ge 3$，则（1）不成立。",
      "answer": "【证明】（1）设 $G$ 连通（否则讨论其每个连通支，各连通支的面数均小于 $f < 12$），则 $p - q + f = 2$。由已知 $f < 12$ 且 $3p \\le \\sum_{v \\in V} \\deg v = 2q$ 即 $p \\le \\frac{2q}{3}$，故\n$$2 = p - q + f < \\frac{2q}{3} - q + 12 = 12 - \\frac{q}{3}$$\n即 $q < 30$。\n采用反证法。假若 $G$ 的每个面至少由 $5$ 条边围成，则 $5f \\le 2q$，即 $f \\le \\frac{2q}{5}$，从而\n$$2 = p - q + f \\le \\frac{2q}{3} - q + \\frac{2q}{5} = \\frac{q}{15}$$\n即 $q \\ge 30$，与 $q < 30$ 矛盾。因此，$G$ 中存在至多由 $4$ 条边围成的面。\n（2）如果 $G$ 为正十二面体对应的平面图，则其面数 $f = 12$，每个顶点的度均为 $3$（满足 $\\deg v \\ge 3$），而其每个面都由 $5$ 条边围成（围长为 $5$），不存在由至多 $4$ 条边围成的面，故（1）不成立。",
      "note": "原书第（1）问中写为 $f < 2q/5$ 并得 $q < 30$ 与 $q \\ge 30$ 矛盾，实际上由 $5f \\le 2q$ 应为 $f \\le 2q/5$，不影响 $2 \\le q/15 \\implies q \\ge 30$ 的矛盾推导。"
    },
    {
      "id": "tbex_ch09_20",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章9.6习题选解例9.24",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "极大平面图",
        "欧拉公式",
        "三角形面"
      ],
      "question": "设 $G=(V,E)$ 是具有 $p \\, (p \\ge 3)$ 个顶点的平面连通图，每个面为三角形，则 $G$ 是极大平面图。",
      "answer": "【证明方法一】设 $G$ 的面数为 $f$，边数为 $q$。因为每个面均为三角形（次数为 $3$），且每条边在两个面上（无桥），所以 $2q = 3f$，即 $f = \\frac{2q}{3}$。\n代入欧拉公式 $p - q + f = 2$ 得\n$$p = q - \\frac{2q}{3} + 2 = \\frac{q}{3} + 2$$\n亦即 $q = 3p - 6$。因为任一 $p$ 阶平面图至多有 $3p - 6$ 条边，所以 $G$ 不能再加边而不破坏平面性，即 $G$ 为极大平面图。\n【证明方法二】采用反证法。假若 $G$ 不是极大平面图，则 $\\exists u, v \\in V, uv \\notin E$，但 $G_1 = G + uv$ 仍为平面图。设 $G_1$ 是具有 $f_1$ 个面的 $(p_1, q_1)$ 图，则 $p_1 = p = \\frac{q}{3} + 2$，$q_1 = q + 1$，$f_1 = f + 1$。\n由推论9.3 知 $q_1 \\le 3p_1 - 6$，得\n$$q + 1 \\le 3\\left(\\frac{q}{3} + 2\\right) - 6 = q$$\n矛盾。因此，$G$ 为极大平面图。",
      "note": "注意当每个面为三角形时（且 $G$ 连通、$p \\ge 3$），必不含桥，故每条边都在两个不同面上（或同一面的两侧），总面度之和仍为 $2q = 3f$。"
    },
    {
      "id": "tbex_ch09_21",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章9.6习题选解例9.25",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "欧拉公式推论",
        "平面图",
        "最小度"
      ],
      "question": "设 $G=(V,E)$ 是一个 $(p,q)$ 平面连通图，其面数为 $f$，则\n（1）如果 $p \\ge 3$，则 $f \\le 2p - 4$。\n（2）如果 $\\delta(G) = 4$，则 $G$ 中至少有 $6$ 个顶点的度小于或等于 $5$。",
      "answer": "【证明】（1）由欧拉公式 $p - q + f = 2$，得 $f = q + 2 - p$。\n又因为当 $p \\ge 3$ 时平面图满足 $q \\le 3p - 6$，所以\n$$f \\le (3p - 6) + 2 - p = 2p - 4$$\n（2）采用反证法。假设 $G$ 中至多含有 $5$ 个度小于或等于 $5$ 的顶点。因为 $\\delta(G) = 4$，所有顶点的度均不小于 $4$，且除这至多 $5$ 个顶点外，其余至少 $p - 5$ 个顶点的度均不小于 $6$（显然 $p \\ge 5$），所以\n$$2q = \\sum_{v \\in V} \\deg v \\ge 5 \\times 4 + 6 \\times (p - 5) = 6p - 10$$\n即 $q \\ge 3p - 5$，这与平面图满足 $q \\le 3p - 6$ 相矛盾。\n因此，$G$ 中至少有 $6$ 个顶点的度小于或等于 $5$。",
      "note": "正八面体（$p=6$，$4$-正则平面图）恰好有 $6$ 个度为 $4 \\le 5$ 的顶点，说明第（2）问的常数 $6$ 是紧的。"
    },
    {
      "id": "tbex_ch09_22",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章9.6习题选解例9.26",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "色数",
        "顶点着色",
        "边数下界"
      ],
      "question": "设 $G=(V,E)$，色数 $\\chi(G) = k$，证明：$G$ 中至少有 $\\frac{k(k-1)}{2}$ 条边。",
      "answer": "【证明】设 $G$ 的一个正常 $k$-着色方案中，着 $c_1, c_2, \\cdots, c_k$ 色的非空顶点集（色组）分别为 $V_1, V_2, \\cdots, V_k$。\n则对 $\\forall i, \\forall j \\, (1 \\le i < j \\le k)$，$V_i$ 与 $V_j$ 之间至少有一条边相连，否则 $V_i$ 与 $V_j$ 中的顶点可以合并着同一种颜色而不发生冲突，于是 $\\chi(G) \\le k - 1$，这与 $\\chi(G) = k$ 矛盾。\n由于不同无序对 $(V_i, V_j)$ 之间的边互不重合，因此 $G$ 中至少有 $\\binom{k}{2} = \\frac{k(k-1)}{2}$ 条边。",
      "note": "当 $G = K_k$ 时取等号。"
    },
    {
      "id": "tbex_ch09_23",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章9.6习题选解例9.27",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "极大平面图",
        "欧拉公式推论",
        "顶点度"
      ],
      "question": "设 $G$ 是一个 $(p,q)$ 平面图，$p \\ge 4$。证明：$G$ 中有 $4$ 个度不超过 $5$ 的顶点。",
      "answer": "【证明】向 $G$ 中不断加边直至其成为极大平面图 $G'$，加边不会减小任何顶点的度，故只要证明极大平面图 $G'$ 中至少有 $4$ 个度不超过 $5$ 的顶点即可。\n采用反证法。假设结论不成立，即 $G'$ 中度不超过 $5$ 的顶点至多有 $3$ 个，则至少有 $p - 3$ 个顶点的度 $\\ge 6$。\n又因为 $p \\ge 4$ 的极大平面图中每个顶点的度至少为 $3$（其余至多 $3$ 个顶点的度数之和至少为 $3 \\times 3 = 9$），所以所有顶点的度数之和满足：\n$$2q' = \\sum_{v \\in V} \\deg_{G'} v \\ge (p - 3) \\times 6 + 9 = 6p - 9$$\n即 $q' \\ge 3p - 4.5$，这与平面图满足 $q' \\le 3p - 6$ 相矛盾。\n因此，$G$ 中至少有 $4$ 个度不超过 $5$ 的顶点。",
      "note": "例如正四面体 $K_4$（$p=4$）恰好有 $4$ 个度为 $3 \\le 5$ 的顶点。"
    },
    {
      "id": "tbex_ch09_24",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章9.6习题选解例9.28",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "比赛图",
        "有向路",
        "鸽巢原理"
      ],
      "question": "设 $p = mn + 1$，$D$ 是一个具有 $p$ 个顶点的比赛图。对 $D$ 的弧任意染上红色与黄色之一。证明：$D$ 中有一条长至少为 $m$ 的由红色弧组成的有向路，或有一条长至少为 $n$ 的由黄色弧组成的有向路。",
      "answer": "【证明】采用反证法（原书证明方法二）。\n令 $D=(V,A)$，$V=\\{u_1, u_2, \\cdots, u_p\\}$。对 $\\forall u_i \\in V$，记以 $u_i$ 为起点的最长红色有向路为 $P_{u_i}$，其长度记为 $l_{u_i}$。\n假设结论不成立，即 $D$ 中不存在长至少为 $m$ 的红色有向路，也不存在长至少为 $n$ 的黄色有向路。则对每个 $u_i \\in V$，均有 $0 \\le l_{u_i} \\le m - 1$。\n因为 $p = mn + 1$，由鸽巢原理，在 $P_{u_1}, P_{u_2}, \\cdots, P_{u_p}$ 中必有长度相同的至少 $n + 1$ 条路。假设这 $n + 1$ 条路的起点分别为 $u_{i_1}, u_{i_2}, \\cdots, u_{i_{n+1}}$，则 $u_{i_1}, u_{i_2}, \\cdots, u_{i_{n+1}}$ 中的任意两个顶点间不存在红色弧（否则若存在红色弧，以它们为起点的最长红色路的长度就不一样了）。\n于是，$u_{i_1}, u_{i_2}, \\cdots, u_{i_{n+1}}$ 在 $D$ 中导出一个全为黄色弧的 $n+1$ 阶比赛图；而任意 $n+1$ 阶比赛图必有哈密顿有向路，故其中有一条长为 $n$ 的黄色有向路，矛盾。\n因此，$D$ 中有一条长至少为 $m$ 的由红色弧组成的有向路，或有一条长至少为 $n$ 的由黄色弧组成的有向路。",
      "note": "注：原书同时给出了无红色有向圈时利用偏序关系 $R$（推论3.8.1，即 Dilworth 定理/Erdős–Szekeres 型链与反链定理）的证明思路（方法一）；而在一般比赛图可能存在红色有向圈时，方法二中“两个顶点间有红色弧则最长简单红路长度必不同”的论断仅在局部无圈或允许重复顶点途径时直接成立，严格处理需结合有向图的无圈化或归纳构造（如 Gallai–Roy 定理的定向推广）。"
    },
    {
      "id": "tbex_ch09_25",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章9.6习题选解例9.29",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "顶点2-染色",
        "极值原理",
        "最大割"
      ],
      "question": "设 $G=(V,E)$，证明：可将 $G$ 的顶点染上黑白两色之一，使得存在如下染色法：每个白色顶点的邻接顶点中，白色顶点数小于或等于黑色顶点数；每个黑色顶点的邻接顶点中，黑色顶点数小于或等于白色顶点数。",
      "answer": "【证明方法一】令 $V_1$ 为所有白色顶点之集，$V_2$ 为所有黑色顶点之集。因为 $V$ 是有穷集合，所以 $V$ 的 $2$-划分 $\\{V_1, V_2\\}$ 的个数也是有穷的。\n定义跨组边数（割边数）函数：\n$$f(\\{V_1, V_2\\}) = |\\{uv \\mid uv \\in E, u \\in V_1, v \\in V_2\\}|$$\n取使 $f(\\{V_1, V_2\\})$ 达到最大值的划分 $\\{V_1, V_2\\}$，此即所求染色方案。\n假若不然，有两种可能：\n（1）$\\exists w \\in V_1$，$w$ 的邻接顶点中白色顶点数大于黑色顶点数。将 $w$ 改染黑色后，原白色邻边变成异色边，原黑色邻边变成同色边，故有 $f(\\{V_1, V_2\\}) < f(\\{V_1 \\setminus \\{w\\}, V_2 \\cup \\{w\\}\\})$；\n（2）$\\exists w \\in V_2$，$w$ 的邻接顶点中黑色顶点数大于白色顶点数。将 $w$ 改染白色后，同样有 $f(\\{V_1, V_2\\}) < f(\\{V_1 \\cup \\{w\\}, V_2 \\setminus \\{w\\}\\})$。\n上述两种情况均与 $f(\\{V_1, V_2\\})$ 为最大值相矛盾。因此，$f$ 取最大值时的 $V_1, V_2$ 即为所求。\n【证明方法二】取使两端异色边数达到最大的染色法即可（即 J. Propp 的 $6$ 词证明“Maximize the number of interracial neighbors.”与 A. Givental 的 $3$ 词证明“Maximize ferromagnetic energy.”）。由此还可得一个至多迭代 $q$ 次的局部搜索着色算法。",
      "note": "极值原理（最大割思想）在图论证明中的经典应用。"
    },
    {
      "id": "tbex_ch09_26",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章9.6习题选解例9.30",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "极值原理",
        "平面几何",
        "不相交匹配"
      ],
      "question": "平面上有呈一般分布（任意三点不共线）的 $2n$ 个点，其中 $n$ 个白色的，$n$ 个黑色的。证明：它们能连成 $n$ 条（注：原书误印作“$2n$ 条”）互不相交的线段，使得每条线段的一端是白色的，另一端是黑色的。",
      "answer": "【证明】在所有将 $n$ 个白点与 $n$ 个黑点一一配对连成 $n$ 条线段（每个点恰好连一条线段）的连法中，每种连法对应的线段总长度之和是一个正实数。由于总的配对连法只有有穷多种（$n!$ 种），所以必存在一种连法使得这 $n$ 条线段的长度之和达到最小。\n下面证明：总长度之和最小的连法所得到的 $n$ 条线段必互不相交（每个点只用一次，不可能在端点外重合；且因三点不共线，也不会共线重叠）。\n采用反证法。假设其中有两条线段相交，则可如下重新调整连法使其不相交且总长度严格减小（由三角形两边之和大于第三边），导出矛盾：\n- 若两条相交线段 $u_1 v_2$ 与 $v_1 u_2$ 的端点颜色分布如原书图9.21(a)所示（其中 $u_1, u_2$ 为白点，$v_1, v_2$ 为黑点），则将连法调整为 $u_1 v_1$ 和 $u_2 v_2$；\n- 若两条相交线段 $u_1 v_2$ 与 $v_1 u_2$ 的端点颜色分布如原书图9.21(b)所示（其中 $u_1, v_1$ 为黑点，$u_2, v_2$ 为白点），则将连法调整为 $u_1 u_2$ 和 $v_1 v_2$。\n设两线段交点为 $O$，在任意一种情形下，调整后的两条线段长度之和均严格小于原交叉线段长度之和：$(u_1 O + O v_2) + (v_1 O + O u_2) > (u_1 v_1 + u_2 v_2)$ 或 $(u_1 u_2 + v_1 v_2)$，同时仍满足每条线段两端异色。这与总长度最小相矛盾。\n因此，总长度最小的连法得到的 $n$ 条线段互不相交。",
      "note": "【勘误提示】原书题干及证明中多处误印为“$2n$ 条线段”，依题意共 $2n$ 个点一一配对，应为 $n$ 条线段；其余证明与图9.21(a)(b)均对应 $n$ 条线段的两两交叉消解。"
    },
    {
      "id": "tbex_ch09_27",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第9章9.6习题选解例9.31",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "Sylvester-Gallai定理",
        "极值原理",
        "平面几何"
      ],
      "question": "给定平面上的一个有穷点集，经过任两点的直线必过其中另一点，试证明这些点都在一条直线上。",
      "answer": "【证明】假设具有给定性质的这些点不共线。于是经过点集中两点的直线 $L$ 和不在 $L$ 上的点 $p$ 组成一个点-线对 $(p, L)$，由于点集有穷，这样的点-线对的个数是有穷的。每个点-线对 $(p, L)$ 对应一个点 $p$ 到直线 $L$ 的距离 $d(p, L) > 0$。于是，存在一个点-线对 $(p, L)$ 使得 $p$ 到 $L$ 的距离 $d = d(p, L)$ 为最小。\n令 $q$ 是 $p$ 到 $L$ 所作垂线的垂足。由假设 $L$ 上至少有该点集中的三个点 $a, b, c$。因此，其中必有两个点位于 $q$ 的同一侧（或其中一点与 $q$ 重合），不妨设为 $a, b$，使得 $a, b, q$ 按此顺序排列在 $q$ 的同一侧（允许 $b$ 与 $q$ 重合，且 $a \\ne b$，见原书图9.22）。\n【以下为补全参考解答（原书本页末截断）】\n考虑经过点集中的两点 $p$ 和 $a$ 的直线 $L' = pa$。因为 $p \\notin L$ 且 $a, b \\in L$、$a \\ne b$，所以点 $b$ 不在直线 $L'$ 上，从而 $(b, L')$ 也是一个合法的点-线对。\n在直角三角形 $\\triangle pqa$ 中，$\\angle pqa = 90^\\circ$ 且 $pq = d > 0$、$qa > 0$，故斜边 $pa = \\sqrt{pq^2 + qa^2} > qa$。因此，垂足 $q$ 到直线 $L' = pa$ 的距离为\n$$d(q, L') = \\frac{pq \\cdot qa}{pa} < pq = d$$\n又因为点 $b$ 在线段 $qa$ 上（允许 $b = q$，且 $b \\ne a$），由相似三角形可得 $b$ 到直线 $L'$ 的距离满足\n$$d(b, L') = \\frac{ab}{aq} \\cdot d(q, L') \\le d(q, L') < d$$\n这与点-线对 $(p, L)$ 具有最小距离 $d$ 相矛盾。\n因此，原假设不成立，这些点必都在一条直线上。",
      "note": "此题即著名的 Sylvester–Gallai 定理；原书第260页（PDF第274页）底部在“如图9.22所示，但这样一”处截断，解答后半部分已按几何极小距离法严谨补全。"
    },
    {
      "id": "tb_ch09_01",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第9章习题第1题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "平面图",
        "欧拉公式",
        "度数估计"
      ],
      "question": "设 $G$ 是有 $p$ 个顶点、$f$ 个面的平面连通简单图。证明：（1）若 $p \\ge 3$，则 $f \\le 2p - 4$；（2）若 $\\delta(G) = 4$，则至少有 $6$ 个顶点的度数不超过 $5$。",
      "answer": "（1）设边数为 $q$。每个面边界长至少 $3$，按出现次数计边界，有 $3f \\le 2q$。与欧拉公式 $p - q + f = 2$ 合用，消去 $q$ 得到 $3f \\le 2(p + f - 2)$，即 $f \\le 2p - 4$，同时也得 $q \\le 3p - 6$。\n\n（2）若有 $x$ 个度数不超过 $5$ 的点，它们至少为 $4$ 度，其他 $p - x$ 个点至少为 $6$ 度，所以 $4x + 6(p - x) = 6p - 2x \\le 2q \\le 6p - 12$，解得 $x \\ge 6$。",
      "note": ""
    },
    {
      "id": "tb_ch09_02",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第9章习题第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "顶点色数",
        "着色",
        "边数下界"
      ],
      "question": "若 $G$ 的顶点色数为 $k$，证明至少有 $k(k - 1) / 2$ 条边。",
      "answer": "取一个正好用 $k$ 色的合法着色。任意两种颜色的顶点之间至少要有一条边，否则可合并这两色，与最少需要 $k$ 色矛盾。每条边只对应一对颜色，故至少有 $\\binom{k}{2} = k(k - 1) / 2$ 条边。",
      "note": ""
    },
    {
      "id": "tb_ch09_03",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第9章习题第3题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "Herschel图",
        "哈密顿图",
        "平面图面数"
      ],
      "question": "用书中定理 9.2 证明图 9.23 的 Herschel 图不是哈密顿图。图的顶、底、中央三点记为 $t, b, c$。左右两侧各四点，记为最外点 $o_s$、中间点 $m_s$、上内点 $u_s$、下内点 $d_s$（$s = L, R$）。每侧边为 $to_s, bo_s, o_sm_s, m_su_s, m_sd_s, tu_s, bd_s, cu_s, cd_s$。",
      "answer": "按给出的边，图是二分图，一侧为 $\\{t, b, c, m_L, m_R\\}$，另一侧为 $\\{o_L, u_L, d_L, o_R, u_R, d_R\\}$。任意圈必须在两侧交替，因此长度为偶数，而全图有 $11$ 个点，不能有覆盖全图的圈。\n\n也可用定理 9.2 面数条件检验：图有 $18$ 条边，欧拉公式给出 $9$ 个面。二分图的面边界至少长 $4$，总边界长为 $2q = 36$，因此 $9$ 个面全是四边形。若有哈密顿圈，记圈内面数为 $f_{\\text{in}}$、圈内弦数为 $e_{\\text{in}}$。数圈内面的边界得 $4f_{\\text{in}} = 11 + 2e_{\\text{in}}$，两边奇偶性不同，矛盾。",
      "note": ""
    },
    {
      "id": "tb_ch09_04",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第9章习题第4题",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "极大平面图",
        "补图",
        "非平面图"
      ],
      "question": "分别判断 $9$ 个顶点和 $10$ 个顶点的极大平面图，其补图是否一定平面。",
      "answer": "两种顶点数都不一定平面。先画一个三角形 $abc$，在它的一侧插入一个点并连到该三角形的三个顶点，把该面分成三个三角面；继续在该侧的三角面中重复，直到该侧有 $3$ 个新点；在另一侧用同样的操作放入 $3$ 个新点，就得到 $9$ 点图。所有面都是三角面，故它是极大平面图。两侧新点无跨边，两组各 $3$ 个新点在补图里构成 $K_{3, 3}$ 子图，故补图不平面。再任选一个三角面插点并连三角面边界，得到 $10$ 点极大平面图，原来两组点之间仍没有跨边，补图仍含该 $K_{3, 3}$。",
      "note": ""
    },
    {
      "id": "tb_ch09_05",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第9章习题第5题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "哈密顿平面图",
        "面着色",
        "四色着色"
      ],
      "question": "证明每个哈密顿平面图都可以用至多四色给面着色，使共边的面异色。",
      "answer": "在平面嵌入中，一条哈密顿圈把平面分为内外两侧，所有顶点都在圈上。每一侧起初只有一个区域，逐条加入该侧弦，每条弦把所在区域分成两块。只看同侧的面邻接图，这一步把原区域对应点拆成两个相邻的点，旧邻边按所在块分给它们，所以始终是一棵树。每侧的面用两色即可，内外两侧用不相交的两组颜色，沿圈共边的面也异色，故至多四色即可。",
      "note": ""
    },
    {
      "id": "tb_ch09_06",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第9章习题第6题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "正则图",
        "顶点色数",
        "独立集"
      ],
      "question": "设 $G$ 为 $p$ 点 $d$-正则图。证明 $\\chi(G) \\ge p / (p - d)$。",
      "answer": "每个颜色类是独立集。若一个类有 $s$ 个点，其中任一点的 $d$ 个邻点都在类外，故 $d \\le p - s$，即 $s \\le p - d$。要覆盖 $p$ 个点，至少需 $p / (p - d)$ 个颜色类，因此 $\\chi(G) \\ge p / (p - d)$。",
      "note": ""
    },
    {
      "id": "tb_ch09_07",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第9章习题第7题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "顶点色数",
        "柯西不等式",
        "简单图"
      ],
      "question": "设 $G$ 是有 $p$ 点、$q$ 边的简单图。证明 $\\chi(G) \\ge p^2 / (p^2 - 2q)$。",
      "answer": "设最少颜色数为 $k$，各颜色类大小为 $s_1, \\dots, s_k$。同类没有边，故 $2q \\le p^2 - \\sum_i s_i^2$。由柯西不等式，$\\sum_i s_i^2 \\ge \\left(\\sum_i s_i\\right)^2 / k = p^2 / k$。代入得 $2q \\le p^2 - p^2 / k$，整理即得 $\\chi(G) = k \\ge p^2 / (p^2 - 2q)$。",
      "note": ""
    },
    {
      "id": "tb_ch09_08",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第9章习题第8题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "Petersen图",
        "边色数",
        "边着色"
      ],
      "question": "证明 Petersen 图的边色数 $\\chi'(G) = 4$，其边集见第 6 章第 6 题。",
      "answer": "该图无三角形：内外两个 $5$ 圈中都没有三角形，用辐条的圈则至少用两根辐条和两条组内边。也没有 $4$ 圈：$4$ 圈不能全在一侧，且换侧次数必须是偶数。辐条两两不相接，所以在 $4$ 圈上最多使用两条。恰用两条时，另外两边必须分别在内、外圈，要求同一对下标在模 $5$ 意义下同时相差 $\\pm 1$ 和 $\\pm 2$，矛盾。\n\n若可用三色染边，每个顶点恰接三种颜色各一条边。任选两色便得到覆盖全图的偶圈并，每个偶圈至少 $6$ 点。$10$ 个点只能形成一个 $10$ 圈，这与 Petersen 图非哈密顿矛盾，故 $\\chi'(G) \\ge 4$。\n\n四色足够：全部辐条用第 $4$ 色，两个 $5$ 圈各按环序用第 $1, 2, 1, 2, 3$ 色。从而 $\\chi'(G) = 4$。",
      "note": ""
    },
    {
      "id": "tb_ch09_09",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第9章习题第9题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "Grötzsch图",
        "顶点色数",
        "无三角形图"
      ],
      "question": "证明图 9.24 的 Grötzsch 图的顶点色数为 $4$。可将图写为：先取 $5$ 圈 $v_0, \\dots, v_4$，对每个 $v_i$ 加一个复制点 $u_i$，连接 $u_i v_{i-1}, u_i v_{i+1}$，再加一个点 $w$ 连到所有 $u_i$，下标模 $5$。",
      "answer": "先把原 $5$ 圈用三色染好，每个复制点 $u_i$ 与 $v_i$ 同色，$w$ 用第 $4$ 色，故四色足够（$\\chi(G) \\le 4$）。若能三染，设 $w$ 用第 $3$ 色，则所有复制点只用第 $1, 2$ 色。将每个原圈上第 $3$ 色的 $v_i$ 改成 $u_i$ 的颜色。被改的点原来同色，所以互不相邻。它的新颜色与左右邻点都不同，因为 $u_i$ 本来就邻接这两个点。这等于把奇数 $5$ 圈二染，矛盾。故顶点色数为 $4$。",
      "note": ""
    },
    {
      "id": "tb_ch09_10",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第9章习题第10题",
      "q_type": "简答题",
      "importance": 1,
      "tags": [
        "四色定理",
        "Kempe链",
        "错误分析"
      ],
      "question": "找出书页 262–263 给出的四色定理证明的错误。其归纳步骤删去度数至多 $5$ 的点 $v$，对 $G - v$ 四染后试图通过交换双色连通分支的颜色为 $v$ 腾出颜色。对度数至多 $3$ 或邻点只用了至多 $3$ 色的情形，直接用余色。对度数为 $4$ 且用齐 $4$ 色的情形，先尝试交换 $c_1, c_3$ 的分支。若两点被同一条双色路连着，就用这条路和经过 $v$ 的两条边围成圈，阻断另一对颜色的连接，再交换 $c_2, c_4$ 的分支。关键的五邻点情形中，按图 9.26 的位置，$v_1, v_2, v_3, v_4$ 分别染 $c_1, c_2, c_3, c_4$，$v_5$ 的颜色可为其中任意一种。证明断言：若 $v_1, v_3$ 在 $c_1, c_3$ 诱导子图的不同分支，且 $v_5$ 原来不是 $c_1$，可交换含 $v_1$ 的分支中的两色来腾出 $c_1$。若 $v_5$ 原来是 $c_1$，则交换含 $v_3$ 的分支以腾出 $c_3$。若 $v_1, v_3$ 在同一分支，则按图示利用分隔它们的双色圈，改用 $c_2, c_4$ 的分支作同类交换。判断这些步骤是否成立。",
      "answer": "这些步骤不成立，关键错误在五邻点情形。例如 $v_5$ 原来染 $c_3$，并且与 $v_1$ 同在 $c_1, c_3$ 分支。这与 $v_3$ 处在另一分支并不矛盾，甚至可以只有一条边 $v_1 v_5$ 把它们连在一起。交换含 $v_1$ 的分支后，$v_1$ 改成 $c_3$，$v_5$ 却改成 $c_1$，所以 $v$ 仍不能用 $c_1$。若 $v_5$ 原染 $c_1$ 且与 $v_3$ 同分支，则另一条换色建议也会把 $v_5$ 换成 $c_3$。同样的问题也可能出现在 $c_2, c_4$ 的换色步骤。由“换色前 $v_5$ 不用某色”不能推出“换色后该色被腾出”。此外，借平面性阻断另一条双色路，需要两对邻点在 $v$ 周围交替出现，不能只凭四个颜色标签断定图示顺序适用。",
      "note": "这就是历史上 Kempe 在 1879 年“四色定理证明”中的著名漏洞（后由 Heawood 在 1890 年指出）。"
    },
    {
      "id": "ppt_ch09_01",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第9章PPT 例9.4（第10页）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "欧拉公式",
        "凸多面体",
        "平面图"
      ],
      "question": "试证明：不存在有 $7$ 条棱的凸多面体。",
      "answer": "【参考解答】凸多面体的顶点与棱在球面或平面上构成一个简单连通平面图 $G$，其中每个顶点度数至少为 $3$，每个面至少由 $3$ 条边围成。设 $G$ 有 $p$ 个顶点、$q$ 条边（棱）、$f$ 个面，假设 $q=7$。\n由握手定理及每个顶点度数 $\\ge 3$，有\n$$2q = \\sum_{v\\in V} \\deg(v) \\ge 3p \\implies 14 \\ge 3p \\implies p \\le 4.$$\n另一方面，每个面至少有 $3$ 条边，且每条边至多在 $2$ 个面上，故\n$$2q = \\sum_{R} \\deg(R) \\ge 3f \\implies 14 \\ge 3f \\implies f \\le 4.$$\n代入欧拉公式 $p - q + f = 2$，得\n$$q = p + f - 2 \\le 4 + 4 - 2 = 6 < 7,$$\n与 $q=7$ 矛盾。因此不存在有 $7$ 条棱的凸多面体。",
      "note": ""
    },
    {
      "id": "ppt_ch09_02",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第9章PPT 例9.5（第10页）",
      "q_type": "构造题",
      "importance": 2,
      "tags": [
        "凸多面体",
        "欧拉公式",
        "构造法"
      ],
      "question": "对什么样的 $q$ 值，存在有 $q$ 条棱的凸多面体？请给出证明。",
      "answer": "【参考解答】当且仅当 $q=6$ 或 $q\\ge 8$（$q\\in\\mathbb{Z}$）时，存在有 $q$ 条棱的凸多面体。\n1) 必要性：凸多面体至少有 $4$ 个顶点且每个顶点度数至少为 $3$，故 $2q \\ge 3p \\ge 12 \\implies q\\ge 6$；又由例 9.4 知 $q\\neq 7$。因此必然有 $q=6$ 或 $q\\ge 8$。\n2) 充分性（构造法）：\n- 当 $q=2n$（$n\\ge 3$）为偶数时，构造底面为正 $n$ 边形的 $n$-棱锥：底面有 $n$ 条棱，侧面有 $n$ 条侧棱，共有 $2n$ 条棱（例如 $n=3$ 为四面体，$q=6$；$n=4$ 为四棱锥，$q=8$）。\n- 当 $q=2n+3$（$n\\ge 3$，覆盖所有 $q\\ge 9$ 的奇数）时，在 $n$-棱锥底面的一个顶点（度数为 $3$）处用平面切掉一个小角（截去一个三棱锥），截面形成一个三角形面，原有 $3$ 条棱未减少而截面新增 $3$ 条棱，总棱数变为 $2n+3$，且所得仍为凸多面体。\n综上，对所有 $q=6$ 及 $q\\ge 8$ 的整数均存在 $q$ 条棱的凸多面体。",
      "note": "PPT提示构造方法：“棱锥底边切掉一个小角儿”。"
    },
    {
      "id": "ppt_ch09_03",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第9章PPT 例9.6（第10页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "欧拉公式",
        "正多面体",
        "平面图"
      ],
      "question": "试证明：正多面体只有 $5$ 种。",
      "answer": "【参考解答】每个正多面体对应一个简单连通平面图，设其有 $p$ 个顶点、$q$ 条边（棱）、$f$ 个面，其中每个顶点的度数均为 $m$（$m\\ge 3$），每个面的边界边数均为 $n$（$n\\ge 3$）。\n由顶点度数和与面次数和可得\n$$mp = 2q, \\qquad nf = 2q,$$\n即 $p=\\frac{2q}{m}$，$f=\\frac{2q}{n}$。代入欧拉公式 $p-q+f=2$，得\n$$\\frac{2q}{m} - q + \\frac{2q}{n} = 2 \\implies \\frac{1}{m} + \\frac{1}{n} = \\frac{1}{2} + \\frac{1}{q} > \\frac{1}{2}.$$\n因为 $m\\ge 3$ 且 $n\\ge 3$，两者不能同时大于等于 $4$（否则 $\\frac{1}{m}+\\frac{1}{n}\\le \\frac{1}{4}+\\frac{1}{4}=\\frac{1}{2}$，矛盾），故至少有 $m=3$ 或 $n=3$：\n1) 若 $n=3$（每个面为三角形），则 $\\frac{1}{m} > \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$，故 $m\\in\\{3,4,5\\}$：\n   - $m=3, n=3$：解得 $q=6, p=4, f=4$（正四面体）；\n   - $m=4, n=3$：解得 $q=12, p=6, f=8$（正八面体）；\n   - $m=5, n=3$：解得 $q=30, p=12, f=20$（正二十面体）。\n2) 若 $m=3$（每个顶点度数为 $3$），则 $\\frac{1}{n} > \\frac{1}{6}$，故 $n\\in\\{3,4,5\\}$（其中 $n=3$ 已计入）：\n   - $m=3, n=4$：解得 $q=12, p=8, f=6$（正六面体）；\n   - $m=3, n=5$：解得 $q=30, p=20, f=12$（正十二面体）。\n以上共得到 $5$ 组参数解，且每种均能构造出对应的凸正多面体，因此正多面体只有 $5$ 种。",
      "note": ""
    },
    {
      "id": "ppt_ch09_04",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第9章PPT 例9.7（第13页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "Grinberg定理",
        "非哈密顿平面图",
        "模运算"
      ],
      "question": "证明 Grinberg 图（见原PPT第13页左下角图：一个 $46$ 阶、$69$ 条边、$25$ 个面的 $3$-正则平面图，其中含 $1$ 个 $9$ 边形外部面、$3$ 个 $8$ 边形面以及 $21$ 个 $5$ 边形面）不是哈密顿图。",
      "answer": "【参考解答】反证法。假设 Grinberg 图是哈密顿图，存在哈密顿圈 $C$。设圈 $C$ 内部和外部的 $k$ 边形面数分别为 $f'_k$ 和 $f''_k$（$k\\ge 3$）。由 Grinberg 定理，必满足\n$$\\sum_{k\\ge 3} (k-2)(f'_k - f''_k) = 0.$$\n由图中的面分布可知，所有面的边数仅取 $k\\in\\{5,8,9\\}$，代入上式得\n$$3(f'_5 - f''_5) + 6(f'_8 - f''_8) + 7(f'_9 - f''_9) = 0.$$\n对上式两边模 $3$，得\n$$7(f'_9 - f''_9) \\equiv 0 \\pmod 3 \\implies f'_9 - f''_9 \\equiv 0 \\pmod 3.$$\n然而，图中仅有 $1$ 个 $9$ 边形面（外部面），即 $f'_9 + f''_9 = 1$，从而 $f'_9 - f''_9 = \\pm 1 \\not\\equiv 0 \\pmod 3$，矛盾。\n因此，Grinberg 图不是哈密顿图。",
      "note": "验证：面数 $1+3+21=25$，总次数 $9+3\\times 8+21\\times 5=138=2\\times 69$。应用 Grinberg 定理的关键是观察面边数关于模 $3$（或模其他整数）的同余性质。"
    },
    {
      "id": "ppt_ch09_05",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第9章PPT 例9.8（P248 图9.6，第13页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "哈密顿圈",
        "五棱柱图",
        "反证法"
      ],
      "question": "如图9.6（五棱柱图，共 $10$ 个顶点：外五边形 $u_1u_2u_3u_4u_5$、内五边形 $v_1v_2v_3v_4v_5$ 以及连接对应顶点的 $5$ 条辐射边 $u_iv_i$；其中左上方辐射边 $u_5v_5$ 记为 $x$，右上方辐射边 $u_2v_2$ 记为 $y$），证明：$x$ 和 $y$ 不能同时出现在图9.6的一个哈密顿圈上。",
      "answer": "【参考解答】反证法。假设图9.6中存在一个同时包含边 $x=u_5v_5$ 与 $y=u_2v_2$ 的哈密顿圈 $C$。\n由于圈 $C$ 在外五边形与内五边形之间每跨越一次就使用一条辐射边，而圈是闭合的，故 $C$ 中所含辐射边 $u_iv_i$ 的条数必为偶数。因总数有 $5$ 条辐射边且 $x,y\\in C$，故 $C$ 中恰含 $2$ 条或 $4$ 条辐射边：\n1) 若 $C$ 恰含 $2$ 条辐射边（即只有 $x=u_5v_5$ 和 $y=u_2v_2$）：\n则 $u_1v_1\\notin C$，由于 $u_1$ 与 $v_1$ 在 $C$ 中的度数均为 $2$，必有路 $u_5u_1u_2$ 与 $v_5v_1v_2$ 均属于 $C$。再结合 $x=u_5v_5\\in C$ 与 $y=u_2v_2\\in C$，这 $6$ 条边构成了一个长度为 $6$ 的闭合圈 $u_1-u_2-v_2-v_1-v_5-u_5-u_1$，未能包含其余顶点 $u_3,u_4,v_3,v_4$，矛盾。\n2) 若 $C$ 恰含 $4$ 条辐射边：\n此时仅有 $1$ 条辐射边 $u_kv_k\\notin C$（$k\\in\\{1,3,4\\}$）。\n- 若 $k=1$（即 $u_1v_1\\notin C$），同理强制有 $u_5u_1u_2$ 与 $v_5v_1v_2$ 均在 $C$ 上，与 $x,y\\in C$ 仍构成上述 $6$-圈，矛盾；\n- 若 $k=3$（即 $u_3v_3\\notin C$），则 $u_2u_3u_4$ 与 $v_2v_3v_4$ 均在 $C$ 上；又因 $k=3$ 时辐射边 $u_4v_4\\in C$ 且 $y=u_2v_2\\in C$，它们共同构成 $6$-圈 $u_2-u_3-u_4-v_4-v_3-v_2-u_2$，矛盾；\n- 若 $k=4$（即 $u_4v_4\\notin C$），对称地 $u_3u_4u_5$ 与 $v_3v_4v_5$ 均在 $C$ 上，结合 $u_3v_3\\in C$ 与 $x=u_5v_5\\in C$ 构成 $6$-圈 $u_3-u_4-u_5-v_5-v_4-v_3-u_3$，矛盾。\n综上所述，不存在同时包含 $x$ 和 $y$ 的哈密顿圈。",
      "note": "本例是后续分析 Tutte 片段与 Tutte 图非哈密顿性的基础引理。"
    },
    {
      "id": "ppt_ch09_06",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第9章PPT 9.5习题选解第1题（P257 例9.20，第25页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "哈密顿圈",
        "边收缩",
        "Tutte片段"
      ],
      "question": "利用图9.6（例9.8结论）证明图9.16（见原PPT第25页图：将五棱柱图9.6的左上外顶点与右上外顶点各替换为一个三角形，分别记左侧三角形的外侧边为 $x$、右侧三角形的外侧边为 $y$，两侧三角形的第三个顶点分别连向内五边形的左上与右上顶点，构成 $14$ 阶 $3$-正则平面图）中，没有包含边 $x$ 和 $y$ 的哈密顿圈。",
      "answer": "【参考解答】反证法。假设图9.16中存在同时包含边 $x$ 与 $y$ 的哈密顿圈 $C$。\n考察左侧三角形（设其三个顶点为 $a,b,c$，其中 $x=ab$，且 $c$ 连向内五边形）：因为 $C$ 是哈密顿圈且包含边 $x=ab$，而顶点 $c$ 在图中的度数仅为 $3$，为使 $C$ 经过 $c$ 且不形成仅包含 $a,b,c$ 的 $3$-圈，$C$ 在顶点 $c$ 处必使用 $c$ 连向内五边形的那条辐射边以及 $ac,bc$ 中的恰好一条，从而在三角 $abc$ 内部走过一条包含所有 $3$ 个顶点的路。同理，在包含边 $y$ 的右侧三角形中，$C$ 也必使用该三角形连向内五边形的那条辐射边。\n将左右两个三角形分别收缩为单个顶点（并保留各自连向内五边形的辐射边），所得图恰好就是图9.6（五棱柱图），且原哈密顿圈 $C$ 收缩后成为图9.6的一个哈密顿圈，同时该哈密顿圈必包含左侧与右侧两条对应的辐射边。这与例9.8（图9.6中该两条辐射边不能同时在一个哈密顿圈上）矛盾。\n因此，图9.16中没有同时包含边 $x$ 和 $y$ 的哈密顿圈。",
      "note": "勘误提示：原PPT第25页题干中“利用例9.6”实为笔误，应指“利用图9.6（即例9.8）”。"
    },
    {
      "id": "ppt_ch09_07",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第9章PPT 9.5习题选解第2题（P258 例9.22，第26页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "哈密顿圈",
        "必经边",
        "反证法"
      ],
      "question": "利用第1题（图9.16的结论）证明图9.19（见原PPT第26页图：在图9.16的边 $x$ 与边 $y$ 上分别插入 $2$ 度顶点 $u$ 与 $v$，将原图中的 $x,y$ 位置改标为 $y,z$，再在 $u$ 与 $v$ 之间连一条新边 $x$，形成 $16$ 阶 $3$-正则平面图）中的每个哈密顿圈都含边 $x$。",
      "answer": "【参考解答】反证法。假设图9.19中存在一个不含边 $x$ 的哈密顿圈 $C$，则 $C$ 仍是去边图 $G-x$ 中的哈密顿圈。\n在图 $G-x$ 中，顶点 $u$ 与顶点 $v$ 的度数均降为 $2$，因此 $C$ 必须包含与 $u$ 关联的两条边以及与 $v$ 关联的两条边。\n将 $G-x$ 中的 $2$ 度顶点 $u$ 和 $v$ 各自的两条关联边收缩（平滑掉 $u$ 和 $v$），所得之图恰好回到图9.16，且圈 $C$ 收缩后成为图9.16的一个哈密顿圈；同时，由于 $C$ 经过 $u$ 与 $v$ 所在的三角形外侧边，收缩后所得哈密顿圈必同时包含左侧三角形外侧边（图中的 $y$）与右侧三角形外侧边（图中的 $z$）。\n这与第1题（$P_{257}$ 例9.20：图9.16中不存在同时包含左右两三角形外侧边的哈密顿圈）矛盾。\n因此，图9.19中的每个哈密顿圈都必须包含边 $x$。",
      "note": ""
    },
    {
      "id": "ppt_ch09_08",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第9章PPT 9.5习题选解第3题（第27页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "哈密顿路",
        "Tutte片段",
        "反证法"
      ],
      "question": "证明：原PPT第27页所示的 $15$ 阶平面图（即 Tutte 片段：底角两顶点为 $2$ 度顶点 $v_1,v_2$，顶角顶点为 $2$ 度顶点 $t$，其余 $12$ 个顶点度数均为 $3$；具体结构为内含 $5$-圈 $a_2b_2c_2c_1b_1$，顶部由 $t$ 连出 $l_1,r_1$ 并与内部点 $a_1$ 共同接向 $a_2$，左侧斜边含 $l_1,l_2$ 至 $v_1$ 且 $l_2$ 连 $b_1$，右侧斜边含 $r_1,r_2,r_3$ 至 $v_2$ 且 $r_2$ 连 $b_2$、$r_3$ 连 $c_2$，底边 $v_1$ 与 $v_2$ 间含 $m$ 且 $m$ 连 $c_1$）里不存在以 $v_1$ 和 $v_2$ 为端点的哈密顿路。",
      "answer": "【参考解答】反证法。假设该图 $T$ 中存在一条以 $v_1$ 和 $v_2$ 为端点的哈密顿路 $P$。\n在 $v_1$ 与 $v_2$ 之间添加一条新边 $v_1v_2$，得图 $T+v_1v_2$，则 $P\\cup\\{v_1v_2\\}$ 构成 $T+v_1v_2$ 的一个包含边 $v_1v_2$ 的哈密顿圈 $C$。\n考察最上面的 $2$ 度顶点 $t$：由于 $\\deg(t)=2$，哈密顿圈 $C$ 必包含与 $t$ 关联的两条边 $tl_1$ 与 $tr_1$。将边 $tl_1$ 收缩（即平滑掉 $2$ 度顶点 $t$，形成边 $l_1r_1$），所得 $14$ 阶 $3$-正则图恰好与图9.16同构，其中上三角形为 $l_1r_1a_1$（对应外侧边 $l_1r_1$），下三角形为 $v_1v_2m$（对应外侧边 $v_1v_2$），两三角形之间左侧隔 $1$ 个外围点 $l_2$、右侧隔 $2$ 个外围点 $r_2,r_3$。\n此时，圈 $C$ 收缩后成为图9.16中的一个同时包含上、下两个三角形外侧边 $l_1r_1$ 与 $v_1v_2$ 的哈密顿圈，这与第1题（图9.16中不存在同时包含这两个对应边的哈密顿圈）矛盾。\n因此，该图里不存在以 $v_1$ 和 $v_2$ 为端点的哈密顿路。",
      "note": ""
    },
    {
      "id": "ppt_ch09_09",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第9章PPT 9.5习题选解第4题（P257 例9.21，第28页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "Tutte图",
        "非哈密顿平面图",
        "3-连通三次图",
        "哈密顿路"
      ],
      "question": "（$P_{257}$ 例9.21）图9.18中的 Tutte 图（由 $3$ 个第3题的 $15$ 阶 Tutte 片段 $T_1,T_2,T_3$ 构成：一个中心顶点 $c$ 分别连向 $3$ 个片段的顶角 $t^{(1)},t^{(2)},t^{(3)}$，且 $3$ 个片段的底角按 $v_2^{(1)}-v_1^{(2)}$、$v_2^{(2)}-v_1^{(3)}$、$v_2^{(3)}-v_1^{(1)}$ 首尾相连，形成 $46$ 阶 $3$-正则、$3$-连通平面图）是 $3$-正则的且是 $3$-连通的。证明：Tutte 图不是哈密顿图。并回答：Tutte 图有哈密顿路吗？",
      "answer": "【参考解答】\n1) 证明 Tutte 图不是哈密顿图：\n反证法。假设 Tutte 图存在哈密顿圈 $C$。因为中心顶点 $c$ 的度数为 $3$，$C$ 仅使用与 $c$ 关联的 $3$ 条边中的 $2$ 条，必有 $1$ 条边不在 $C$ 上。不妨设 $c$ 与片段 $T_1$ 顶角 $t^{(1)}$ 之间的边不在 $C$ 上。此时 $C$ 只能通过 $T_1$ 的另外两个边界顶点 $v_1^{(1)}$ 和 $v_2^{(1)}$ 进出 $T_1$，且必须遍历 $T_1$ 的所有顶点。于是 $C$ 限制在 $T_1$ 中的部分恰好构成一条以 $v_1^{(1)}$ 和 $v_2^{(1)}$ 为端点的哈密顿路，这与第3题的结论矛盾。因此 Tutte 图不是哈密顿图。\n2) Tutte 图有哈密顿路吗？\n**有哈密顿路**（即 Tutte 图是可迹图）。在单个 Tutte 片段 $T$ 中，虽然不存在以 $v_1,v_2$ 为端点的哈密顿路，但存在从 $v_1$ 到顶角 $t$ 的哈密顿路，也存在从顶角 $t$ 到 $v_2$ 的哈密顿路（例如沿第3题记号：$t\\to l_1\\to a_1\\to r_1\\to r_2\\to b_2\\to a_2\\to b_1\\to l_2\\to v_1\\to m\\to c_1\\to c_2\\to r_3\\to v_2$，以及 $v_1\\to l_2\\to l_1\\to a_1\\to a_2\\to b_1\\to c_1\\to m\\to v_2\\to r_3\\to c_2\\to b_2\\to r_2\\to r_1\\to t$）。从而可在 Tutte 图中构造哈密顿路：\n从 $v_1^{(1)}$ 出发遍历 $T_1$ 到达 $t^{(1)}$，经中心顶点 $c$ 到达 $t^{(2)}$，遍历 $T_2$ 到达 $v_2^{(2)}$，经外圈边 $v_2^{(2)}v_1^{(3)}$ 进入 $T_3$ 并从 $v_1^{(3)}$ 遍历 $T_3$ 到达 $t^{(3)}$，即得一条覆盖全部 $46$ 个顶点的哈密顿路。",
      "note": "勘误提示：原PPT第28页蓝字曾误写“因为每个片段是第3题中的图，所以Tutte图也没有哈密顿路”，但实际上每个片段仅排除了 $v_1$ 到 $v_2$ 的哈密顿路，从 $t$ 到 $v_1$ 或 $v_2$ 均存在哈密顿路，故 Tutte 图本身存在哈密顿路。"
    },
    {
      "id": "ppt_ch09_10",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第9章PPT 9.5习题选解第5题（第29页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "欧拉公式",
        "平面图",
        "正十二面体",
        "反证法"
      ],
      "question": "设 $G$ 是面数 $f<12$ 的平面图，$G$ 中顶点度至少为 $3$，则：\n1) 证明：$G$ 中存在至多由 $4$ 条边围成的面；\n2) 举例说明：如果 $f=12$，$\\deg(v)\\ge 3$，则 1) 不成立。",
      "answer": "【参考解答】\n1) 反证法。假设 $G$ 中每个面至少由 $5$ 条边围成（即对每个面 $R$ 有 $\\deg(R)\\ge 5$）。则\n$$2q = \\sum_{R} \\deg(R) \\ge 5f \\implies q \\ge \\frac{5}{2}f.$$\n又因为每个顶点度数 $\\ge 3$，故\n$$2q = \\sum_{v\\in V} \\deg(v) \\ge 3p \\implies p \\le \\frac{2}{3}q.$$\n设 $G$ 有 $k\\ge 1$ 个连通分支，由广义欧拉公式 $p - q + f = 1 + k \\ge 2$，得\n$$2 \\le p - q + f \\le \\frac{2}{3}q - q + f = f - \\frac{1}{3}q \\le f - \\frac{1}{3}\\cdot \\frac{5}{2}f = \\frac{1}{6}f,$$\n从而推出 $f \\ge 12$，与已知 $f<12$ 矛盾。故 $G$ 中必存在至多由 $4$ 条边围成的面。\n2) 反例：取**正十二面体图**。该平面图有 $p=20$ 个顶点、$q=30$ 条边、$f=12$ 个面，每个顶点的度数均为 $3$，而它的所有 $12$ 个面全都是 $5$ 边形（均由 $5$ 条边围成），不存在至多由 $4$ 条边围成的面。",
      "note": ""
    },
    {
      "id": "ppt_ch09_11",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第9章PPT 9.5习题选解第6题（第29页）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "极大平面图",
        "欧拉公式",
        "三角形面"
      ],
      "question": "设 $G$ 是具有 $p$（$p\\ge 3$）个顶点的简单平面连通图，每个面为三角形，则 $G$ 是极大平面图。",
      "answer": "【参考解答】设 $G$ 有 $q$ 条边、$f$ 个面。因为每个面均为三角形，故每个面的次数为 $3$，由面次数和公式得\n$$2q = \\sum_{R} \\deg(R) = 3f \\implies f = \\frac{2}{3}q.$$\n又因为 $G$ 是平面连通图，由欧拉公式 $p - q + f = 2$，代入 $f=\\frac{2}{3}q$ 得\n$$p - q + \\frac{2}{3}q = 2 \\implies q = 3p - 6.$$\n对于 $p\\ge 3$ 的简单平面图，其边数上界为 $3p-6$。若在 $G$ 的任意两个不相邻顶点间再加一条边，则边数变为 $3p-5 > 3p-6$，新图不再是平面图。因此 $G$ 是极大平面图。",
      "note": ""
    },
    {
      "id": "ppt_ch09_12",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第9章PPT 9.5习题选解第7题（第30页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "欧拉公式",
        "面数上界",
        "最小度"
      ],
      "question": "设 $G$ 是具有 $p$ 个顶点的简单平面连通图，面数为 $f$，则：\n1) 如果 $p\\ge 3$，则 $f\\le 2p-4$；\n2) 如果 $\\delta(G)=4$，则 $G$ 中至少有 $6$ 个顶点的度数小于等于 $5$。",
      "answer": "【参考解答】\n1) 因为 $G$ 是简单连通平面图且 $p\\ge 3$，所以每个面至少由 $3$ 条边围成，从而 $2q \\ge 3f$。由欧拉公式 $p - q + f = 2$ 得 $q = p + f - 2$，代入 $2q\\ge 3f$ 得\n$$2(p + f - 2) \\ge 3f \\implies f \\le 2p - 4.$$\n2) 因为 $\\delta(G)=4$，所以 $G$ 中每个顶点的度数均 $\\ge 4$，且 $p\\ge 5\\ge 3$。设 $G$ 中度数小于等于 $5$（即度数为 $4$ 或 $5$）的顶点共有 $k$ 个，其余 $p-k$ 个顶点的度数均 $\\ge 6$。由握手定理得\n$$2q = \\sum_{v\\in V} \\deg(v) \\ge 4k + 6(p - k) = 6p - 2k.$$\n另一方面，因为 $G$ 是 $p\\ge 3$ 的简单平面图，有 $q \\le 3p - 6$，即 $2q \\le 6p - 12$。两式联立得\n$$6p - 2k \\le 2q \\le 6p - 12 \\implies 2k \\ge 12 \\implies k \\ge 6.$$\n因此，$G$ 中至少有 $6$ 个顶点的度数小于等于 $5$。",
      "note": "正八面体图（$p=6$, 4-正则）恰有 $6$ 个度数 $\\le 5$ 的顶点，说明下界 $6$ 是紧的。"
    },
    {
      "id": "ppt_ch09_13",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第9章PPT 9.5习题选解第8题（第30页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "顶点着色",
        "色数",
        "边数下界"
      ],
      "question": "设 $G=(V,E)$，色数 $\\chi(G)=k$，试证明：$G$ 中至少有 $\\frac{k(k-1)}{2}$ 条边。",
      "answer": "【参考解答】设用 $k$ 种颜色对 $G$ 作正常顶点着色，将顶点集 $V$ 划分为 $k$ 个互不相交的非空独立集（颜色类）$V_1, V_2, \\dots, V_k$。\n考虑任意两个不同的颜色类 $V_i$ 与 $V_j$（$1\\le i < j \\le k$）：$V_i$ 与 $V_j$ 之间必定至少存在一条边相连。否则，若 $V_i$ 与 $V_j$ 之间没有任何边，则可将 $V_j$ 中所有顶点全部改染成第 $i$ 种颜色，从而得到 $G$ 的一个正常 $(k-1)$-着色，这与色数 $\\chi(G)=k$ 矛盾。\n由于共有 $\\binom{k}{2} = \\frac{k(k-1)}{2}$ 对不同的颜色类，且每对之间至少贡献 $1$ 条互不相同的边，故 $G$ 中至少有 $\\frac{k(k-1)}{2}$ 条边。",
      "note": "原PPT第30页将色数误写为 $\\kappa(G)=k$，标准记号为 $\\chi(G)=k$。"
    },
    {
      "id": "ppt_ch09_14",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第9章PPT 9.5习题选解第9题（P259 例9.28，第31页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "比赛图",
        "色数",
        "有向路",
        "最小成本破圈"
      ],
      "question": "（$P_{259}$ 例9.28）设 $p=mn+1$，$D=(V,A)$ 是一个具有 $p$ 个顶点的比赛图（即底图为完全图 $K_p$ 的有向图）。将 $D$ 的弧任意染上红色与黄色之一，试证：$D$ 中有一条长至少为 $m$ 的由红色弧组成的有向路，或有一条长至少为 $n$ 的由黄色弧组成的有向路。",
      "answer": "【参考解答】反证法。分别记由 $D$ 中全体红色弧、全体黄色弧构成的生成子有向图为 $R=(V,A_R)$ 与 $Y=(V,A_Y)$。假设 $R$ 中不存在长度 $\\ge m$ 的有向路，且 $Y$ 中不存在长度 $\\ge n$ 的有向路。\n在 $R$ 中选取一个极小的破圈弧集 $A'_R \\subseteq A_R$（即去掉 $A'_R$ 后子图 $R' = R - A'_R$ 无有向圈，且 $A'_R$ 真子集不满足此性质）。由于 $R'$ 无有向圈且不含长度 $\\ge m$ 的有向路，对每个顶点 $v\\in V$，定义 $c_R(v)$ 为 $R'$ 中以 $v$ 为终点的最长有向路的长度，则 $c_R(v) \\in \\{0, 1, \\dots, m-1\\}$。\n考察 $R$ 中的任意弧 $(u,v)\\in A_R$：\n- 若 $(u,v)\\in A(R')$，则以 $u$ 为终点的最长路后接 $(u,v)$ 可得更长的以 $v$ 为终点的路，故 $c_R(v) \\ge c_R(u)+1 \\neq c_R(u)$；\n- 若 $(u,v)\\in A'_R$，由 $A'_R$ 的极小性，$R' + (u,v)$ 必含一个有向圈，故 $R'$ 中必存在一条从 $v$ 到 $u$ 的有向路，从而 $c_R(u) \\ge c_R(v)+1 \\neq c_R(v)$。\n因此 $c_R$ 是 $R$ 的底图的一个正常 $m$-着色，即 $\\chi(R)\\le m$。同理，对 $Y$ 用最小破圈集构造 $c_Y: V\\to \\{0,1,\\dots,n-1\\}$，可得 $\\chi(Y)\\le n$。\n现对每个顶点 $v\\in V$ 赋予颜色二元组 $c(v) = (c_R(v), c_Y(v))$，颜色总数至多为 $mn$。由于 $D$ 是比赛图，任意两不同顶点 $u,v\\in V$ 之间必有红色弧或黄色弧相连，故必有 $c_R(u)\\neq c_R(v)$ 或 $c_Y(u)\\neq c_Y(v)$，即 $c(u)\\neq c(v)$。这给出了完全图 $K_p$ 的一个正常 $mn$-着色，与 $\\chi(K_p)=p=mn+1$ 矛盾。\n因此，假设不成立，命题得证。",
      "note": "PPT提示核心思路：“利用色数的概念+最小成本破圈”，即先对单色子图求极小反馈弧集破圈以定义最长路着色。"
    },
    {
      "id": "old_2020gt_09",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "exam_old",
      "source_detail": "2020春哈工大《集合论与图论》期末试题 第9题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "平面图",
        "补图",
        "欧拉公式推论"
      ],
      "question": "设 $G$ 为顶点数 $p > 11$ 的简单可平面图，证明：$G^c$（$G$ 的补图）不是可平面图。（6分）",
      "answer": "【参考解答】\n用反证法：假设 $G^c$ 也是可平面图。\n由于 $G$ 和 $G^c$ 均为 $p$ 个顶点的简单可平面图（$p > 11 \\ge 3$），由可平面图边数上界定理（欧拉公式推论），它们的边数分别满足：\n$$|E(G)| \\le 3p - 6, \\qquad |E(G^c)| \\le 3p - 6.$$\n两式相加，得：\n$$|E(G)| + |E(G^c)| \\le 6p - 12.$$\n另一方面，由补图的定义，$G$ 与 $G^c$ 的边集构成完全图 $K_p$ 边集的一个划分，故：\n$$|E(G)| + |E(G^c)| = |E(K_p)| = \\frac{p(p - 1)}{2}.$$\n因此必须有：\n$$\\frac{p(p - 1)}{2} \\le 6p - 12 \\iff p^2 - 13p + 24 \\le 0.$$\n然而当 $p > 11$（即 $p \\ge 12$）时：\n$$p^2 - 13p + 24 = p(p - 13) + 24 = (p - 11)(p - 2) + 2 > 0,$$\n与 $p^2 - 13p + 24 \\le 0$ 矛盾！故假设不成立，$G^c$ 不是可平面图。",
      "note": "实际上即使 $p = 11$ 时 $11^2 - 13\\times 11 + 24 = 2 > 0$，即对一切 $p \\ge 11$ 均成立；仅 $p = 9, 10$ 时仍存在自补或双可平面分解（如 $p=8$ 存在，$p=9$ 据 Battle-Harary-Kodama 定理其实也不存在但不能仅靠边数界反证）。"
    },
    {
      "id": "old_2021gt_07",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "exam_old",
      "source_detail": "2021秋哈工大《集合论与图论》期末试卷（回忆版）大题第3题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "平面图",
        "欧拉公式",
        "面的次数",
        "极大平面图"
      ],
      "question": "已知一简单平面图 $G$ 有 $6$ 个顶点，$12$ 条边，求其每个面的次数，并判断其是否为极大平面图，分别说明理由。（10分）",
      "answer": "【参考解答】\n1. **连通性判断**：$6$ 个顶点的非连通简单图（至少有两个连通分支）最多有 $\\binom{5}{2} = 10$ 条边。由于本题边数 $m = 12 > 10$，故 $G$ 必为连通简单平面图。\n2. **求面数与各面次数**：由连通平面图的欧拉公式 $n - m + f = 2$，代入 $n = 6, m = 12$，得面数：\n   $$f = 2 - 6 + 12 = 8.$$\n   由于 $G$ 为简单图且 $n \\ge 3$（无重边、无自环，且任何连通分支均非孤立点/单边），每个面的次数 $\\deg(R_i) \\ge 3$（$i=1,\\dots,8$）。\n   又由平面图面次数之和公式：\n   $$\\sum_{i=1}^{8} \\deg(R_i) = 2m = 24.$$\n   因为共有 $8$ 个面且每个面次数均 $\\ge 3$，而 $8 \\times 3 = 24$，故**每个面的次数都恰好为 $3$**。\n3. **判断是否为极大平面图**：**是极大平面图**。\n   理由：对于 $n \\ge 3$ 的简单平面图，它是极大平面图当且仅当每个面的次数均为 $3$（等价地，简单连通平面图的边数达到上界 $m = 3n - 6 = 3 \\times 6 - 6 = 12$，无法在不破坏平面性或简单性的前提下再添加任何新边）。",
      "note": "解题关键：先用边数 $12 > \\binom{5}{2}$ 证明图必连通，才能合法套用欧拉公式 $n-m+f=2$。"
    },
    {
      "id": "old_2021gt_09",
      "chapter": 9,
      "chapter_name": "第9章 平面图与图的着色",
      "source_type": "exam_old",
      "source_detail": "2021秋哈工大《集合论与图论》期末试卷（回忆版）大题第6题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "平面图",
        "最小度",
        "4-着色",
        "数学归纳法"
      ],
      "question": "已知连通简单平面图 $G$ 不含 $K_3$（三角形），求证：\n(1) $G$ 的最小度 $\\delta(G) \\le 3$；\n(2) $G$ 是可 $4$-着色的。（15分）",
      "answer": "【参考解答】\n(1) 设 $G$ 有 $n$ 个顶点、$m$ 条边。\n- 若 $n \\le 3$，因 $G$ 为简单图，任意顶点度数至多为 $n - 1 \\le 2$，显然有 $\\delta(G) \\le 2 \\le 3$。\n- 若 $n \\ge 4$，因 $G$ 是连通简单平面图且不含 $K_3$，故 $G$ 中最短圈长至少为 $4$，从而平面嵌入中每个面的次数均满足 $\\deg(R_i) \\ge 4$。设面数为 $f$，则：\n  $$2m = \\sum_{i=1}^{f} \\deg(R_i) \\ge 4f \\implies f \\le \\frac{m}{2}.$$\n  代入连通平面图欧拉公式 $n - m + f = 2$，得：\n  $$2 = n - m + f \\le n - m + \\frac{m}{2} = n - \\frac{m}{2} \\implies m \\le 2n - 4.$$\n  由握手定理，$\\sum_{v \\in V(G)} d(v) = 2m \\le 4n - 8 < 4n$。因此 $G$ 的平均度严格小于 $4$，必存在顶点度数 $\\le 3$，即 $\\delta(G) \\le 3$。\n\n(2) 对顶点数 $n = |V(G)|$ 施数学归纳法证明：*所有不含 $K_3$ 的简单平面图（无论是否连通）皆可 $4$-着色*。\n- **归纳基础**：当 $n \\le 4$ 时，图至多有 $4$ 个顶点，给每个顶点分配互不相同的颜色即可，显然可 $4$-着色。\n- **归纳假设**：设对所有顶点数小于 $n$（$n \\ge 5$）的不含 $K_3$ 的简单平面图，均是可 $4$-着色的。\n- **归纳步骤**：对于 $n$ 个顶点的不含 $K_3$ 的简单平面图 $G$，其任一连通分支均为不含 $K_3$ 的连通简单平面图，故由 (1) 知 $G$ 中必存在度数 $d(v) \\le 3$ 的顶点 $v$。令 $G' = G - v$，则 $G'$ 仍是不含 $K_3$ 的简单平面图且顶点数为 $n - 1$。由归纳假设，$G'$ 可用 $4$ 种颜色正常着色。在恢复顶点 $v$ 时，因为 $v$ 在 $G$ 中至多有 $3$ 个邻接点，这至多 $3$ 个邻接点在 $G'$ 中至多使用了 $3$ 种颜色，因此 $4$ 种颜色中至少还剩 $1$ 种颜色可以分配给 $v$ 而不会与其邻点同色。从而 $G$ 是可 $4$-着色的。",
      "note": "第 9 章压轴经典证明题！与“一般平面图 $\\delta(G) \\le 5$ 且可 5-着色”并列。"
    },
    {
      "id": "exam_2023a_f07",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》二、填空题第7题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "半群",
        "左理想"
      ],
      "question": "设 $(S, \\circ)$ 为半群，$A \\subseteq S$，$A \\ne \\varnothing$，如果________，则称 $A$ 为 $S$ 的左理想。",
      "answer": "$SA \\subseteq A$（即 $S \\circ A \\subseteq A$）。",
      "note": ""
    },
    {
      "id": "exam_2023a_f08",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》二、填空题第8题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "半群",
        "左单位元与右单位元"
      ],
      "question": "如果半群有两个不同的右单位元素，则它有________个左单位元素。",
      "answer": "$0$。若存在左单位元 $e_l$ 及右单位元 $e_r$，必有 $e_l = e_l \\circ e_r = e_r$，即左、右单位元若同时存在必唯一且相等，故有两个不同右单位元时不可能有左单位元。",
      "note": ""
    },
    {
      "id": "exam_2023a_p01",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》四、证明题第1题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "半群",
        "结合律",
        "反证法"
      ],
      "question": "设 $S = \\{a, b, c\\}$，$\\circ$ 是 $S$ 上的二元运算，且：$a \\circ a = b$，$b \\circ b = c$，$c \\circ c = a$。证明：$(S, \\circ)$ 不能构成一个半群。",
      "answer": "【证明】采用反证法。假设 $(S, \\circ)$ 能构成一个半群，则 $\\circ$ 运算在 $S$ 上封闭且满足结合律。于是，$a \\circ b = a$、$a \\circ b = b$ 和 $a \\circ b = c$ 必有一个成立。\n(1) 如果 $a \\circ b = a$ 成立，则左边同乘以 $a$ 得 $a \\circ (a \\circ b) = a \\circ a$。因为 $\\circ$ 满足结合律，所以 $(a \\circ a) \\circ b = b \\circ b = c = a \\circ a = b$，即 $b = c$，这是不可能的。\n(2) 如果 $a \\circ b = b$ 成立，则右边同乘以 $b$ 得 $(a \\circ b) \\circ b = b \\circ b$。因为 $\\circ$ 满足结合律，所以 $a \\circ (b \\circ b) = a \\circ c = b \\circ b = c$，即 $a \\circ c = c$。再在右边同乘以 $c$ 得 $(a \\circ c) \\circ c = c \\circ c$，从而有 $a \\circ (c \\circ c) = a \\circ a = b = c \\circ c = a$，即 $b = a$，这是不可能的。\n(3) 如果 $a \\circ b = c$ 成立，则左边同乘以 $a$ 得 $a \\circ (a \\circ b) = a \\circ c$。因为 $\\circ$ 满足结合律，所以 $(a \\circ a) \\circ b = b \\circ b = c = a \\circ c$，即 $a \\circ c = c$。再在右边同乘以 $c$ 得 $(a \\circ c) \\circ c = c \\circ c$，从而有 $a \\circ (c \\circ c) = a \\circ a = b = c \\circ c = a$，即 $b = a$，这是不可能的。\n综上可知，$\\circ$ 在 $S$ 上不封闭或者 $\\circ$ 不满足结合律，即 $(S, \\circ)$ 不能构成一个半群。",
      "note": ""
    },
    {
      "id": "exam_2023a_p03",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_main",
      "source_detail": "《离散数学（A）2023秋试题与答案》四、证明题第3题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "代数系统同构",
        "特征函数",
        "幂集代数"
      ],
      "question": "设 $K = \\{0, 1\\}$，在 $K$ 上定义加法 $+$（模 $2$ 加法：$0+0=0, 0+1=1, 1+0=1, 1+1=0$）和乘法 $\\circ$（普通乘法：$0\\circ 0=0, 0\\circ 1=0, 1\\circ 0=0, 1\\circ 1=1$），如图 5 所示。令 $Ch(X) = \\{\\chi \\mid \\chi: X \\to \\{0, 1\\}\\}$，$Ch(X)$ 中的元素 $\\chi$ 的值域包含在 $K$ 中，因此可以借助 $K$ 中的加法 $+$ 和乘法 $\\circ$ 定义 $Ch(X)$ 中的加法 $\\lor$：对于 $\\forall \\chi, \\chi' \\in Ch(X)$，$\\forall x \\in X$，令\n$$(\\chi \\lor \\chi')(x) \\equiv \\chi(x) + \\chi'(x) - \\chi(x) \\circ \\chi'(x),$$\n其中的 $-$ 号是 $K$ 中加法 $+$ 的逆运算（此处 $0-0=0, 0-1=1, 1-0=1, 1-1=0$），于是 $(Ch(X), \\lor)$ 就是一个代数系统，试证明 $(2^X, \\cup) \\cong (Ch(X), \\lor)$。",
      "answer": "【证明】令 $\\varphi: 2^X \\to Ch(X)$，$\\forall A \\in 2^X$（亦即 $A \\subseteq X$），定义 $\\varphi(A) = \\chi_A$，其中 $\\chi_A(x) = \\begin{cases} 1, & x \\in A, \\\\ 0, & x \\notin A. \\end{cases}$ 今证 $\\varphi$ 是双射：\n$1^\\circ$ 设 $A, B \\in 2^X$，如果 $A \\ne B$，不妨设存在 $x_0 \\in A \\setminus B$（或 $B \\setminus A$），则 $\\chi_A(x_0) \\ne \\chi_B(x_0)$，故 $\\chi_A \\ne \\chi_B$，即 $\\varphi(A) \\ne \\varphi(B)$，所以 $\\varphi$ 是单射；\n$2^\\circ$ 采用构造法证明 $\\varphi$ 是满射。对于 $\\forall \\chi \\in Ch(X)$，$\\chi: X \\to \\{0,1\\}$，令 $A = \\{x \\mid x \\in X, \\chi(x) = 1\\} \\subseteq X$，易见 $\\chi_A = \\chi$，所以 $\\varphi(A) = \\chi$，亦即 $\\varphi$ 是满射。综上，$\\varphi$ 是双射。\n\n再证 $\\varphi$ 保持运算：$\\forall A, B \\in 2^X$，往证 $\\varphi(A \\cup B) = \\varphi(A) \\lor \\varphi(B)$，亦即证明 $\\chi_{A \\cup B} = \\chi_A \\lor \\chi_B$ 成立。为此，任取 $x \\in X$：\n(1) 如果 $x \\notin A \\cup B$，则 $x \\notin A$ 且 $x \\notin B$，因而 $\\chi_A(x) = \\chi_B(x) = 0$，于是\n$$(\\chi_A \\lor \\chi_B)(x) = \\chi_A(x) + \\chi_B(x) - \\chi_A(x)\\circ\\chi_B(x) = 0 + 0 - 0 = 0 = \\chi_{A \\cup B}(x).$$\n(2) 如果 $x \\in A \\cup B$，则存在以下三种情况：\n① $x \\in A \\setminus B$，此时 $\\chi_A(x) = 1, \\chi_B(x) = 0$，于是 $(\\chi_A \\lor \\chi_B)(x) = 1 + 0 - 0 = 1 = \\chi_{A \\cup B}(x)$；\n② $x \\in B \\setminus A$，此时 $\\chi_A(x) = 0, \\chi_B(x) = 1$，于是 $(\\chi_A \\lor \\chi_B)(x) = 0 + 1 - 0 = 1 = \\chi_{A \\cup B}(x)$；\n③ $x \\in A \\cap B$，此时 $\\chi_A(x) = 1, \\chi_B(x) = 1$，于是 $(\\chi_A \\lor \\chi_B)(x) = 1 + 1 - 1 = 0 - 1 = 1 = \\chi_{A \\cup B}(x)$。\n综合上述 (1)–(2) 可知，$\\chi_{A \\cup B} = \\chi_A \\lor \\chi_B$ 成立，即 $\\varphi(A \\cup B) = \\varphi(A) \\lor \\varphi(B)$。\n因此，$(2^X, \\cup) \\cong (Ch(X), \\lor)$。",
      "note": ""
    },
    {
      "id": "exam_2024sim_f06",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》二、填空题第6题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "置换",
        "循环置换分解"
      ],
      "question": "将置换 $\\begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 \\\\ 3 & 6 & 5 & 4 & 8 & 2 & 7 & 1 \\end{pmatrix}$ 分解为循环置换的乘积________。",
      "answer": "$(1\\,3\\,5\\,8)(2\\,6)$（若写出 $1$-循环则为 $(1\\,3\\,5\\,8)(2\\,6)(4)(7)$）。",
      "note": ""
    },
    {
      "id": "exam_2024sim_f08",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》二、填空题第8题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "幺半群",
        "左逆元"
      ],
      "question": "设 $(S, \\circ, e)$ 为幺半群，元素 $a \\in S$，如果存在 $a_l \\in S$ 使得________，则称 $a_l$ 为 $a$ 的左逆元素。",
      "answer": "$a_l \\circ a = e$。",
      "note": ""
    },
    {
      "id": "exam_2024sim_f09",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》二、填空题第9题",
      "q_type": "填空题",
      "importance": 3,
      "tags": [
        "幺半群",
        "生成理想"
      ],
      "question": "设 $A$ 是幺半群 $(S, \\circ, e)$ 的一个子集，则由 $A$ 生成的 $S$ 的理想是________。",
      "answer": "$SAS$（即 $S \\circ A \\circ S$，因为幺半群含单位元 $e$，故 $A, SA, AS$ 均包含于 $SAS$）。",
      "note": ""
    },
    {
      "id": "exam_2024sim_p03",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_main",
      "source_detail": "《离散数学2024秋期末模拟试题与参考答案》四、证明题第3题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "幺半群",
        "可逆元",
        "结合律"
      ],
      "question": "设 $e$ 是幺半群 $(S, \\circ, e)$ 的单位元，又 $a, b \\in S$。证明：$a$ 是以 $b$ 为逆元的可逆元当且仅当\n$$aba = a, \\qquad ab^2a = e.$$",
      "answer": "【证明】\n必要性（$\\Rightarrow$）：设 $a$ 是可逆元且 $b$ 是它的逆元，即 $ab = ba = e$，则\n$$aba = a(ba) = ae = a, \\qquad ab^2a = (ab)(ba) = ee = e.$$\n\n充分性（$\\Leftarrow$）：设 $aba = a$ 且 $ab^2a = e$，则可得\n$$ab = (aba)b = abab = (ab)^2 \\tag{1}$$\n$$ba = b(aba) = baba = (ba)^2 \\tag{2}$$\n由 (1) 得\n$$(ab)(ba) = (ab)^2 ba = (abab)(ba) = ab(ab^2a) = abe = ab, \\tag{3}$$\n而 $(ab)(ba) = ab^2a = e$，故由 (3) 得 $ab = e$。\n再由 (2) 得\n$$(ab)(ba) = (ab)(ba)^2 = (abba)(ba) = (ab^2a)(ba) = eba = ba,$$\n但是 $(ab)(ba) = e$，故由上式又得 $ba = e$。从而 $ab = ba = e$。\n因此，$a$ 是以 $b$ 为逆元的可逆元。",
      "note": ""
    },
    {
      "id": "exam_2025a_02",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_main",
      "source_detail": "《2025秋离散数学A卷回忆题》第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "对称群Sn",
        "奇置换与偶置换",
        "双射证明"
      ],
      "question": "在 $n$ 次对称群 $S_n$（$n \\ge 2$）中，证明奇置换与偶置换各有 $n!/2$ 个。",
      "answer": "【证明】由于 $n \\ge 2$，可固定对换 $\\tau = (1\\ 2) \\in S_n$。构造映射 $f: S_n \\to S_n$，定义为 $f(\\sigma) = \\tau \\sigma$。\n对任意 $\\sigma \\in S_n$，左乘一次对换 $\\tau$ 使置换分解为对换乘积的奇偶性发生改变：若 $\\sigma$ 是偶置换，则 $\\tau \\sigma$ 是奇置换；若 $\\sigma$ 是奇置换，则 $\\tau \\sigma$ 是偶置换。\n又因为 $\\tau^2 = e$（恒等置换），所以 $f(f(\\sigma)) = \\tau(\\tau \\sigma) = \\sigma$，即 $f$ 是 $S_n$ 到自身的可逆双射，且它将全体偶置换集 $A_n$ 双射地映到全体奇置换集 $S_n \\setminus A_n$。\n因此奇置换与偶置换的个数相等；又 $|S_n| = n!$，故奇、偶置换各有 $n!/2$ 个。",
      "note": ""
    },
    {
      "id": "exam_2025a_10",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_main",
      "source_detail": "《2025秋离散数学A卷回忆题》第10题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "群的定义",
        "新运算构造群",
        "群同构"
      ],
      "question": "设 $(G, \\circ)$ 为群，固定元素 $u \\in G$，在 $G$ 上定义新运算 $*$：$a * b = a \\circ u^{-1} \\circ b$。证明 $(G, *)$ 也构成一个群。",
      "answer": "【证明】\n1. **封闭性**：$\\forall a, b \\in G$，由 $u \\in G$ 知 $u^{-1} \\in G$，再由原群运算 $\\circ$ 的封闭性得 $a * b = a \\circ u^{-1} \\circ b \\in G$。\n2. **结合律**：$\\forall a, b, c \\in G$，由原群运算 $\\circ$ 的结合律，有\n$$(a * b) * c = (a \\circ u^{-1} \\circ b) \\circ u^{-1} \\circ c = a \\circ u^{-1} \\circ (b \\circ u^{-1} \\circ c) = a * (b * c).$$\n3. **单位元**：验证 $u$ 为 $(G, *)$ 的单位元。$\\forall a \\in G$，\n$$a * u = a \\circ u^{-1} \\circ u = a \\circ e = a, \\qquad u * a = u \\circ u^{-1} \\circ a = e \\circ a = a,$$\n其中 $e$ 为 $(G, \\circ)$ 的单位元。故 $u$ 是 $(G, *)$ 的单位元。\n4. **逆元**：$\\forall a \\in G$，取 $b = u \\circ a^{-1} \\circ u \\in G$，则\n$$a * b = a \\circ u^{-1} \\circ (u \\circ a^{-1} \\circ u) = a \\circ a^{-1} \\circ u = u,$$\n$$b * a = (u \\circ a^{-1} \\circ u) \\circ u^{-1} \\circ a = u \\circ a^{-1} \\circ a = u.$$\n故每个元素 $a \\in G$ 在运算 $*$ 下均有逆元 $u \\circ a^{-1} \\circ u$。\n综上，$(G, *)$ 为一个群。（亦可构造双射 $\\varphi: (G, *) \\to (G, \\circ), \\varphi(a) = u^{-1} \\circ a$，证明 $\\varphi(a*b) = \\varphi(a) \\circ \\varphi(b)$ 直接导出同构与群性质。）",
      "note": ""
    },
    {
      "id": "exam_2025wt_04",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_main",
      "source_detail": "《2025秋问天讲师团模拟试题》一、解答题第4题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "逆置换",
        "循环置换分解",
        "奇置换与偶置换"
      ],
      "question": "I. $\\sigma = \\begin{pmatrix} 1 & 2 & 3 & 4 & 5 \\\\ 5 & 2 & 1 & 4 & 3 \\end{pmatrix}$，写出 $\\sigma^{-1}$；\nII. $\\sigma = \\begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 \\\\ 4 & 3 & 5 & 2 & 1 & 7 & 6 & 8 \\end{pmatrix}$，把 $\\sigma$ 写成循环置换的形式，并且说明这是奇置换还是偶置换；\nIII. 证明：在 $n$ 次置换 $S_n$ 中，奇置换的个数与偶置换的个数相等。",
      "answer": "【参考解答】\nI. 交换两行并按首行递增排列：\n$$\\sigma^{-1} = \\begin{pmatrix} 1 & 2 & 3 & 4 & 5 \\\\ 3 & 2 & 5 & 4 & 1 \\end{pmatrix}.$$\n\nII. 将 $\\sigma$ 分解为不相交循环置换的乘积：\n$$\\sigma = (1\\,4\\,2\\,3\\,5)(6\\,7)\\quad (\\text{或写上 }1\\text{-循环 }(1\\,4\\,2\\,3\\,5)(6\\,7)(8)).$$\n进一步分解为对换的乘积：\n$$\\sigma = (1\\,5)(1\\,3)(1\\,2)(1\\,4)(6\\,7),$$\n共包含 $5$ 个对换（或由 $5$-循环奇偶性为偶，$2$-循环奇偶性为奇，总逆序/对换数为 $(5-1)+(2-1) = 5$ 为奇数），因此 $\\sigma$ 是**奇置换**。\n\nIII. 【证明】（注：该命题默认 $n \\ge 2$，当 $n = 1$ 时 $S_1$ 仅有恒等偶置换而无奇置换。）\n对于 $n \\ge 2$，固定一个对换 $\\tau = (1\\,2) \\in S_n$，定义映射 $\\varphi: S_n \\to S_n$ 为 $\\varphi(\\sigma) = \\tau \\sigma$。\n由于 $\\tau$ 是对换，左乘 $\\tau$ 会使置换分解为对换乘积的个数增加 $1$（改变奇偶性），从而将偶置换映为奇置换，将奇置换映为偶置换。\n又因为 $\\varphi(\\varphi(\\sigma)) = \\tau(\\tau\\sigma) = \\sigma$，故 $\\varphi$ 是双射，因此限制在偶置换集 $A_n$ 上给出了 $A_n$ 到奇置换集 $S_n \\setminus A_n$ 之间的双射。所以 $S_n$ 中奇置换的个数与偶置换的个数相等，均为 $n!/2$。",
      "note": ""
    },
    {
      "id": "exam_2025wt_10",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_main",
      "source_detail": "《2025秋问天讲师团模拟试题》二、证明题第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "半群",
        "结合律",
        "反证法"
      ],
      "question": "设 $S = \\{a, b, c\\}$，$\\circ$ 是 $S$ 上的二元运算，且：$a \\circ a = b$，$b \\circ b = c$，$c \\circ c = a$，证明：$(S, \\circ)$ 不构成半群。",
      "answer": "【参考解答】【证明】采用反证法。假设 $(S, \\circ)$ 构成半群，则 $\\circ$ 在 $S$ 上封闭且满足结合律。因此 $a \\circ b \\in S$，必为 $a, b, c$ 之一：\n1. 若 $a \\circ b = a$：两边左乘 $a$ 得 $a \\circ (a \\circ b) = a \\circ a = b$；由结合律，左边等于 $(a \\circ a) \\circ b = b \\circ b = c$，故 $c = b$，与 $a, b, c$ 互异矛盾。\n2. 若 $a \\circ b = b$：两边右乘 $b$ 得 $(a \\circ b) \\circ b = b \\circ b = c$；由结合律，左边等于 $a \\circ (b \\circ b) = a \\circ c$，故 $a \\circ c = c$。再两边右乘 $c$ 得 $(a \\circ c) \\circ c = c \\circ c = a$，而左边等于 $a \\circ (c \\circ c) = a \\circ a = b$，故 $b = a$，矛盾。\n3. 若 $a \\circ b = c$：两边左乘 $a$ 得 $a \\circ (a \\circ b) = a \\circ c$；由结合律，左边等于 $(a \\circ a) \\circ b = b \\circ b = c$，故 $a \\circ c = c$。同上再右乘 $c$ 得 $a \\circ (c \\circ c) = c \\circ c$，即 $b = a$，矛盾。\n综上，$\\circ$ 在 $S$ 上不可能既封闭又满足结合律，故 $(S, \\circ)$ 不构成半群。",
      "note": ""
    },
    {
      "id": "exam_2025wt_12",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_main",
      "source_detail": "《2025秋问天讲师团模拟试题》二、证明题第6题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "半群",
        "生成左理想",
        "生成理想"
      ],
      "question": "设 $(S, \\circ)$ 为半群，$A \\subseteq S$ 且 $A \\ne \\varnothing$，证明：\nI. 由 $A$ 生成的左理想为 $A \\cup S \\circ A$；\nII. 由 $A$ 生成的理想为 $A \\cup S \\circ A \\cup A \\circ S \\cup S \\circ A \\circ S$。",
      "answer": "【参考解答】\nI. 【证明】设 $L = A \\cup S \\circ A$（此处 $S \\circ A = \\{s \\circ a \\mid s \\in S, a \\in A\\}$）。由生成左理想的定义，只需证明 $L$ 是包含 $A$ 的最小左理想：\n1. **包含 $A$ 且非空**：显然 $A \\subseteq L$，且因 $A \\ne \\varnothing$ 故 $L \\ne \\varnothing$。\n2. **$L$ 是左理想**：任取 $s \\in S$，$x \\in L$。\n   - 若 $x \\in A$，则 $s \\circ x \\in S \\circ A \\subseteq L$；\n   - 若 $x \\in S \\circ A$，则存在 $s' \\in S, a \\in A$ 使 $x = s' \\circ a$，由结合律 $s \\circ x = s \\circ (s' \\circ a) = (s \\circ s') \\circ a \\in S \\circ A \\subseteq L$。\n   故 $S \\circ L \\subseteq L$，$L$ 是 $S$ 的左理想。\n3. **最小性**：设 $L'$ 是 $S$ 中任意包含 $A$ 的左理想，则 $A \\subseteq L'$ 且 $S \\circ L' \\subseteq L'$。于是 $S \\circ A \\subseteq S \\circ L' \\subseteq L'$，故 $L = A \\cup S \\circ A \\subseteq L'$。\n综上，$A \\cup S \\circ A$ 是由 $A$ 生成的左理想。\n\nII. 【证明】设 $I = A \\cup S \\circ A \\cup A \\circ S \\cup S \\circ A \\circ S$。同样只需证明 $I$ 是包含 $A$ 的最小（双边）理想：\n1. **包含 $A$ 且非空**：显然 $A \\subseteq I$ 且 $I \\ne \\varnothing$。\n2. **$I$ 是双边理想**：利用半群的结合律及 $S \\circ S \\subseteq S$，有\n   $$S \\circ I = S \\circ A \\cup (S \\circ S) \\circ A \\cup S \\circ A \\circ S \\cup (S \\circ S) \\circ A \\circ S \\subseteq S \\circ A \\cup S \\circ A \\circ S \\subseteq I,$$\n   $$I \\circ S = A \\circ S \\cup S \\circ A \\circ S \\cup A \\circ (S \\circ S) \\cup S \\circ A \\circ (S \\circ S) \\subseteq A \\circ S \\cup S \\circ A \\circ S \\subseteq I.$$\n   故 $I$ 既是左理想又是右理想，即 $I$ 是 $S$ 的理想。\n3. **最小性**：设 $I'$ 是任意包含 $A$ 的理想，则 $A \\subseteq I'$，$S \\circ I' \\subseteq I'$ 且 $I' \\circ S \\subseteq I'$。因此：\n   - $S \\circ A \\subseteq S \\circ I' \\subseteq I'$；\n   - $A \\circ S \\subseteq I' \\circ S \\subseteq I'$；\n   - $S \\circ A \\circ S \\subseteq S \\circ I' \\subseteq I'$（因 $A \\circ S \\subseteq I'$）。\n   从而 $I = A \\cup S \\circ A \\cup A \\circ S \\cup S \\circ A \\circ S \\subseteq I'$。\n综上，$A \\cup S \\circ A \\cup A \\circ S \\cup S \\circ A \\circ S$ 是由 $A$ 生成的理想。",
      "note": ""
    },
    {
      "id": "exam_2025wt_14",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_main",
      "source_detail": "《2025秋问天讲师团模拟试题》二、证明题第8题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "子群",
        "陪集"
      ],
      "question": "证明：若 $H \\le G$，$a \\in G$，则 $aH = H \\iff a \\in H$。",
      "answer": "【参考解答】【证明】\n$(\\Rightarrow)$ 假设 $aH = H$。因为 $H$ 是群 $G$ 的子群（$H \\le G$），所以 $G$ 的单位元 $e \\in H$。因此\n$$a = a e \\in aH = H,$$\n即 $a \\in H$。\n\n$(\\Leftarrow)$ 假设 $a \\in H$。\n1. 先证 $aH \\subseteq H$：任取 $x \\in aH$，则存在 $h \\in H$ 使得 $x = a h$。因为 $a \\in H$ 且 $h \\in H$，由子群 $H$ 对运算的封闭性得 $x = ah \\in H$，故 $aH \\subseteq H$。\n2. 再证 $H \\subseteq aH$：任取 $h \\in H$。因为 $a \\in H$ 且 $H \\le G$，所以 $a^{-1} \\in H$，进而由封闭性得 $a^{-1} h \\in H$。于是\n   $$h = e h = (a a^{-1}) h = a (a^{-1} h) \\in aH,$$\n   故 $H \\subseteq aH$。\n综上，$aH = H$。",
      "note": ""
    },
    {
      "id": "hw_ch10_01",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "hw_26fall",
      "source_detail": "26秋第10章作业第1题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "半群",
        "结合律",
        "幂等律",
        "矩形带"
      ],
      "question": "设 $(S, \\circ)$ 是一个半群，$\\forall a, b \\in S$，如果 $a \\neq b$，则 $a \\circ b \\neq b \\circ a$。试证明：\n(1) $\\forall a \\in S$，$a \\circ a = a$；\n(2) $\\forall a, b \\in S$，$a \\circ b \\circ a = a$；\n(3) $\\forall a, b, c \\in S$，$a \\circ b \\circ c = a \\circ c$。",
      "answer": "【参考解答】首先注意到题设条件的逆否命题为：$\\forall x, y \\in S$，若 $x \\circ y = y \\circ x$，则 $x = y$。\n\n(1) 对任意 $a \\in S$，由结合律有\n$$(a \\circ a) \\circ a = a \\circ (a \\circ a).$$\n令 $x = a \\circ a$，$y = a$，则 $x \\circ y = y \\circ x$。由题设的逆否命题得 $x = y$，即 $a \\circ a = a$。\n\n(2) 对任意 $a, b \\in S$，由 (1) 知 $a \\circ a = a$，结合半群的结合律有\n$$(a \\circ b \\circ a) \\circ a = a \\circ b \\circ (a \\circ a) = a \\circ b \\circ a,$$\n$$a \\circ (a \\circ b \\circ a) = (a \\circ a) \\circ b \\circ a = a \\circ b \\circ a.$$\n从而 $(a \\circ b \\circ a) \\circ a = a \\circ (a \\circ b \\circ a)$。由题设的逆否命题得 $a \\circ b \\circ a = a$。\n\n(3) 对任意 $a, b, c \\in S$，利用结合律及 (2) 中的结论（$c \\circ a \\circ c = c$ 与 $a \\circ c \\circ a = a$），有\n$$(a \\circ b \\circ c) \\circ (a \\circ c) = a \\circ b \\circ (c \\circ a \\circ c) = a \\circ b \\circ c,$$\n$$(a \\circ c) \\circ (a \\circ b \\circ c) = (a \\circ c \\circ a) \\circ b \\circ c = a \\circ b \\circ c.$$\n从而 $(a \\circ b \\circ c) \\circ (a \\circ c) = (a \\circ c) \\circ (a \\circ b \\circ c)$。再由题设的逆否命题，必有 $a \\circ b \\circ c = a \\circ c$。",
      "note": "26秋新增题，解题关键在于反复运用原命题的逆否命题（“可交换则相等”）与半群结合律。"
    },
    {
      "id": "hw_ch10_02",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "hw_26fall",
      "source_detail": "26秋第10章作业第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "有限半群",
        "幂等元",
        "抽屉原理"
      ],
      "question": "设 $(S, \\circ)$ 是一个有限半群，试证明：$\\exists a \\in S$ 使得 $a \\circ a = a$。",
      "answer": "【证明】因为 $(S, \\circ)$ 是一个有限半群，任取元素 $b \\in S$，考察无穷幂序列 $b, b^2, b^3, \\dots, b^n, \\dots$（其中 $b^n$ 表示 $n$ 个 $b$ 连续作 $\\circ$ 运算，由结合律有明确定义）。\n\n由于 $S$ 是有限集，上述序列中必然存在两个不同的正整数指标 $j > i \\ge 1$，使得 $b^i = b^j$。设 $j = i + k$（$k \\ge 1$），则 $b^i = b^{i+k}$。由归纳法容易验证，对任意整数 $r \\ge 0$，均有 $b^i = b^{i + rk}$。\n\n取正整数 $r$ 使得 $rk \\ge i$，分两种情况讨论：\n(1) 若 $rk = i$，则 $b^{rk} \\circ b^{rk} = b^{i + rk} = b^i = b^{rk}$；\n(2) 若 $rk > i$，则 $b^{rk} \\circ b^{rk} = b^{rk - i} \\circ b^i \\circ b^{rk} = b^{rk - i} \\circ b^{i + rk} = b^{2rk}$，同时 $b^{rk} = b^{rk - i} \\circ b^i = b^{rk - i} \\circ b^{i + rk} = b^{2rk}$，故 $b^{rk} \\circ b^{rk} = b^{rk}$。\n\n令 $a = b^{rk} \\in S$，则必有 $a \\circ a = a$。",
      "note": "对应23级第10章作业解答第2题，期末高频证明题（有限半群必含幂等元）。"
    },
    {
      "id": "hw_ch10_03",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "hw_26fall",
      "source_detail": "26秋第10章作业第3题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "幺半群",
        "幂等元",
        "可交换",
        "子幺半群"
      ],
      "question": "设 $(M, \\circ, e)$ 是一个幺半群，$a \\in M$，如果 $a \\circ a = a$，则称 $a$ 为幂等元。证明：如果 $M$ 是可交换的幺半群，则 $M$ 的所有幂等元之集是 $M$ 的一个子幺半群。",
      "answer": "【证明】设 $M$ 中所有幂等元构成的集合为 $P = \\{a \\in M \\mid a \\circ a = a\\}$。\n\n(1) **包含单位元**：因为 $e$ 是幺半群 $M$ 的单位元，故 $e \\circ e = e$，所以 $e \\in P$（从而 $P$ 非空且含有 $M$ 的单位元）。\n(2) **封闭性**：任取 $a, b \\in P$，则 $a \\circ a = a$ 且 $b \\circ b = b$。因为 $(M, \\circ, e)$ 满足结合律且可交换，所以\n$$(a \\circ b) \\circ (a \\circ b) = a \\circ (b \\circ a) \\circ b = a \\circ (a \\circ b) \\circ b = (a \\circ a) \\circ (b \\circ b) = a \\circ b.$$\n因此 $a \\circ b \\in P$，说明运算 $\\circ$ 在 $P$ 上封闭。\n(3) **结合律**：由 $\\circ$ 在 $M$ 上满足结合律可知，其在子集 $P$ 上自然满足结合律。\n\n综上，$(P, \\circ, e)$ 是 $(M, \\circ, e)$ 的一个子幺半群。",
      "note": "对应23级第10章作业解答第4题。"
    },
    {
      "id": "hw_ch10_04",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "hw_26fall",
      "source_detail": "26秋第10章作业第4题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "半群同态",
        "映射合成",
        "同态保持"
      ],
      "question": "试证明：两个半群同态的合成还是半群同态。",
      "answer": "【证明】设 $(S_1, \\circ)$、$(S_2, *)$、$(S_3, \\bullet)$ 是三个半群，$\\varphi_1: S_1 \\to S_2$ 是半群同态，$\\varphi_2: S_2 \\to S_3$ 是半群同态。往证合成映射 $\\varphi_2 \\circ \\varphi_1: S_1 \\to S_3$ 是半群同态。\n\n任取 $a, b \\in S_1$，有：\n$$(\\varphi_2 \\circ \\varphi_1)(a \\circ b) = \\varphi_2(\\varphi_1(a \\circ b)) = \\varphi_2(\\varphi_1(a) * \\varphi_1(b)) = \\varphi_2(\\varphi_1(a)) \\bullet \\varphi_2(\\varphi_1(b)) = (\\varphi_2 \\circ \\varphi_1)(a) \\bullet (\\varphi_2 \\circ \\varphi_1)(b).$$\n因此，$\\varphi_2 \\circ \\varphi_1$ 是从 $(S_1, \\circ)$ 到 $(S_3, \\bullet)$ 的半群同态。",
      "note": "对应23级第10章作业解答第5题。"
    },
    {
      "id": "hw_ch10_05",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "hw_26fall",
      "source_detail": "26秋第10章作业第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "群的判定",
        "群的构造",
        "单位元",
        "逆元"
      ],
      "question": "设 $(G, \\circ)$ 是一个群，$u \\in G$。$\\forall a, b \\in G$，定义 $a * b = a \\circ u^{-1} \\circ b$。试证明：$(G, *)$ 也是一个群。",
      "answer": "【参考解答】设 $e$ 为 $(G, \\circ)$ 的单位元，$x^{-1}$ 表示元素 $x$ 在 $(G, \\circ)$ 中的逆元。逐条验证群公理：\n1. **封闭性**：$\\forall a, b \\in G$，由 $u \\in G$ 知 $u^{-1} \\in G$，再由 $\\circ$ 在 $G$ 上封闭得 $a * b = a \\circ u^{-1} \\circ b \\in G$。\n2. **结合律**：$\\forall a, b, c \\in G$，由 $\\circ$ 满足结合律得\n$$(a * b) * c = (a \\circ u^{-1} \\circ b) \\circ u^{-1} \\circ c = a \\circ u^{-1} \\circ (b \\circ u^{-1} \\circ c) = a * (b * c).$$\n3. **单位元**：取 $u \\in G$，对任意 $a \\in G$，有\n$$a * u = a \\circ u^{-1} \\circ u = a \\circ e = a, \\qquad u * a = u \\circ u^{-1} \\circ a = e \\circ a = a,$$\n故 $u$ 是 $(G, *)$ 的单位元。\n4. **逆元**：对任意 $a \\in G$，令 $a' = u \\circ a^{-1} \\circ u \\in G$，则\n$$a * a' = a \\circ u^{-1} \\circ (u \\circ a^{-1} \\circ u) = a \\circ e \\circ a^{-1} \\circ u = e \\circ u = u,$$\n$$a' * a = (u \\circ a^{-1} \\circ u) \\circ u^{-1} \\circ a = u \\circ a^{-1} \\circ e \\circ a = u \\circ e = u.$$\n故每个元素 $a \\in G$ 在 $(G, *)$ 中都有逆元 $u \\circ a^{-1} \\circ u$。\n\n综上，$(G, *)$ 也是一个群（实际上映射 $f(x) = u \\circ x$ 给出了 $(G, \\circ) \\cong (G, *)$ 的群同构）。",
      "note": "勘误提示：26秋第10章作业.docx 中嵌入公式图片 ch10_image17.wmf 误印为“$a * a = a \\circ u^{-1} \\circ b$”，按上下文应为“$a * b = a \\circ u^{-1} \\circ b$”。"
    },
    {
      "id": "tbex_ch10_01",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.1.1 例10.6（P265-266）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "半群",
        "左单位元",
        "右单位元",
        "矩阵乘法"
      ],
      "question": "设 $S$ 为一切形如 $\\begin{bmatrix} a & b \\\\ 0 & 0 \\end{bmatrix}$（其中 $a, b \\in \\mathbf{N}$）的矩阵之集。试说明 $S$ 对矩阵乘法是否构成半群，是否可交换，以及左、右单位元的存在情况。",
      "answer": "【参考解答】\n1. **封闭性与结合律**：对任意 $A = \\begin{bmatrix} a_1 & b_1 \\\\ 0 & 0 \\end{bmatrix}, B = \\begin{bmatrix} a_2 & b_2 \\\\ 0 & 0 \\end{bmatrix} \\in S$，有\n$$AB = \\begin{bmatrix} a_1 & b_1 \\\\ 0 & 0 \\end{bmatrix} \\begin{bmatrix} a_2 & b_2 \\\\ 0 & 0 \\end{bmatrix} = \\begin{bmatrix} a_1 a_2 & a_1 b_2 \\\\ 0 & 0 \\end{bmatrix} \\in S,$$\n故矩阵乘法在 $S$ 上封闭；又矩阵乘法满足结合律，因此 $(S, \\cdot)$ 是一个半群。\n2. **不可交换性**：例如取 $A = \\begin{bmatrix} 1 & 1 \\\\ 0 & 0 \\end{bmatrix}, B = \\begin{bmatrix} 1 & 2 \\\\ 0 & 0 \\end{bmatrix} \\in S$，则 $AB = \\begin{bmatrix} 1 & 2 \\\\ 0 & 0 \\end{bmatrix} \\neq \\begin{bmatrix} 1 & 1 \\\\ 0 & 0 \\end{bmatrix} = BA$，故 $(S, \\cdot)$ 是不可交换半群。\n3. **左、右单位元**：对任意 $d \\in \\mathbf{N}$ 及任意 $\\begin{bmatrix} a & b \\\\ 0 & 0 \\end{bmatrix} \\in S$，有\n$$\\begin{bmatrix} 1 & d \\\\ 0 & 0 \\end{bmatrix} \\begin{bmatrix} a & b \\\\ 0 & 0 \\end{bmatrix} = \\begin{bmatrix} a & b \\\\ 0 & 0 \\end{bmatrix},$$\n所以对所有 $d \\in \\mathbf{N}$，$\\begin{bmatrix} 1 & d \\\\ 0 & 0 \\end{bmatrix}$ 都是 $(S, \\cdot)$ 的左单位元，即 $(S, \\cdot)$ 有无穷多个左单位元。\n若存在右单位元 $E = \\begin{bmatrix} x & y \\\\ 0 & 0 \\end{bmatrix} \\in S$，则对 $\\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}$ 应有 $\\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix} \\begin{bmatrix} x & y \\\\ 0 & 0 \\end{bmatrix} = \\begin{bmatrix} x & y \\\\ 0 & 0 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}$，从而 $x=1, y=0$；但对 $\\begin{bmatrix} 1 & 1 \\\\ 0 & 0 \\end{bmatrix} \\in S$，有 $\\begin{bmatrix} 1 & 1 \\\\ 0 & 0 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix} \\neq \\begin{bmatrix} 1 & 1 \\\\ 0 & 0 \\end{bmatrix}$，矛盾。因此 $(S, \\cdot)$ 没有右单位元。",
      "note": "经典反例：左单位元不唯一时，不可能存在右单位元（若既有左单位元又有右单位元，则二者必相等且唯一）。"
    },
    {
      "id": "tbex_ch10_02",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.1.2 例10.10（P267）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "子半群",
        "子幺半群",
        "可逆元",
        "群"
      ],
      "question": "设 $(S, \\circ)$ 是一个半群，$a \\in S$，$B = \\{a^n \\mid n \\ge 1\\}$；设 $(M, \\circ, e)$ 是一个幺半群，$a \\in M$，$P = \\{a^n \\mid n \\ge 0\\}$，$Q$ 是 $(M, \\circ, e)$ 中所有可逆元素构成的集合。证明：\n(1) $B$ 是 $S$ 的子半群，$P$ 是 $M$ 的子幺半群；\n(2) $(Q, \\circ, e)$ 是 $M$ 的子幺半群，且 $(Q, \\circ)$ 构成一个群。",
      "answer": "【证明】\n(1) 显然 $B \\neq \\varnothing$，$P \\neq \\varnothing$ 且 $e = a^0 \\in P$。对任意 $a^m, a^k \\in B$（$m, k \\ge 1$），有 $a^m \\circ a^k = a^{m+k} \\in B$，故 $B$ 对 $\\circ$ 封闭，从而 $B$ 是 $S$ 的子半群。同理对任意 $a^m, a^k \\in P$（$m, k \\ge 0$），$a^m \\circ a^k = a^{m+k} \\in P$ 且 $e \\in P$，故 $P$ 是 $M$ 的子幺半群。\n(2) 因为 $e \\circ e = e$，所以 $e$ 可逆，即 $e \\in Q$，故 $Q \\neq \\varnothing$。\n设 $a, b \\in Q$，则存在 $a^{-1}, b^{-1} \\in M$。由于\n$$(a \\circ b) \\circ (b^{-1} \\circ a^{-1}) = a \\circ (b \\circ b^{-1}) \\circ a^{-1} = a \\circ e \\circ a^{-1} = e,$$\n$$(b^{-1} \\circ a^{-1}) \\circ (a \\circ b) = b^{-1} \\circ (a^{-1} \\circ a) \\circ b = b^{-1} \\circ e \\circ b = e,$$\n于是 $a \\circ b$ 可逆且 $(a \\circ b)^{-1} = b^{-1} \\circ a^{-1}$，从而 $a \\circ b \\in Q$。因此 $(Q, \\circ, e)$ 是 $M$ 的子幺半群。\n又对任意 $a \\in Q$，其逆元 $a^{-1}$ 满足 $(a^{-1})^{-1} = a$，故 $a^{-1} \\in Q$，所以 $(Q, \\circ)$ 中每个元素都有逆元，即 $Q$ 构成一个群。",
      "note": ""
    },
    {
      "id": "tbex_ch10_03",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.1.3 例10.12-例10.13（P268-269）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "循环幺半群",
        "置换",
        "模n加法",
        "同构"
      ],
      "question": "设 $X = \\{1, 2, 3, 4\\}$，$f: X \\to X$ 为轮换置换 $f = (1\\,2\\,3\\,4)$，令 $F = \\{f^0, f^1, f^2, f^3\\}$，$F$ 上定义映射合成运算 $\\cdot$（其中 $f^0$ 为恒等置换）。又设 $\\mathbf{Z}_4 = \\{[0], [1], [2], [3]\\}$ 为模 $4$ 同余等价类之集，其上运算 $\\oplus$ 定义为 $[i] \\oplus [j] = [i+j]$。试证明 $(F, \\cdot)$ 与 $(\\mathbf{Z}_4, \\oplus)$ 均是可交换幺半群且彼此同构。",
      "answer": "【参考解答】\n1. 依题意，对任意 $i, j \\in \\{0, 1, 2, 3\\}$，有 $f^i \\cdot f^j = f^{(i+j) \\bmod 4} \\in F$，单位元为 $f^0$；而 $[i] \\oplus [j] = [i+j] = [(i+j)\\bmod 4] \\in \\mathbf{Z}_4$，单位元为 $[0]$。由于整数加法满足结合律与交换律，$(F, \\cdot)$ 与 $(\\mathbf{Z}_4, \\oplus)$ 均是 $4$ 阶可交换幺半群（且均是由 $1$ 个生成元生成的循环幺半群）。\n2. 定义映射 $\\varphi: F \\to \\mathbf{Z}_4$ 为 $\\varphi(f^i) = [i]$（$i = 0, 1, 2, 3$）。显然 $\\varphi$ 是双射，且对任意 $f^i, f^j \\in F$，有\n$$\\varphi(f^i \\cdot f^j) = \\varphi\\left(f^{(i+j)\\bmod 4}\\right) = [(i+j)\\bmod 4] = [i] \\oplus [j] = \\varphi(f^i) \\oplus \\varphi(f^j),$$\n同时 $\\varphi(f^0) = [0]$。故 $\\varphi$ 是 $(F, \\cdot)$ 到 $(\\mathbf{Z}_4, \\oplus)$ 的同构，即 $(F, \\cdot) \\cong (\\mathbf{Z}_4, \\oplus)$。",
      "note": "原书例10.12与例10.13分别给出了两者的运算表（见原书图10.1和图10.2）并指出二者同构。"
    },
    {
      "id": "tbex_ch10_04",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.1.4 例10.14（P270-271）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "半群",
        "同态",
        "变换半群"
      ],
      "question": "设 $S$ 是一个非空集合，$S^S = \\{f \\mid f: S \\to S\\}$ 对映射的合成构成半群 $(S^S, \\circ)$。证明：如果 $(S, \\circ)$ 是一个半群，则 $(S, \\circ)$ 同态于 $(S^S, \\circ)$，但一般不是满同态。",
      "answer": "【参考解答】\n对每个 $a \\in S$，定义 $S$ 上的左平移变换 $\\rho_a: S \\to S$ 为 $\\rho_a(x) = a \\circ x$（$\\forall x \\in S$），于是 $\\rho_a \\in S^S$。构造映射 $\\varphi: S \\to S^S$，令 $\\varphi(a) = \\rho_a$。\n对任意 $a, b \\in S$ 及任意 $x \\in S$，由半群的结合律有\n$$\\varphi(a \\circ b)(x) = \\rho_{a \\circ b}(x) = (a \\circ b) \\circ x = a \\circ (b \\circ x) = \\rho_a(\\rho_b(x)) = (\\rho_a \\circ \\rho_b)(x) = (\\varphi(a) \\circ \\varphi(b))(x),$$\n因此 $\\varphi(a \\circ b) = \\varphi(a) \\circ \\varphi(b)$，故 $\\varphi$ 是从 $(S, \\circ)$ 到 $(S^S, \\circ)$ 的同态。\n当 $|S| \\ge 2$ 时，$|S^S| = |S|^{|S|} > |S|$（对无穷集亦有 $|S^S| = |S|^{|S|} > |S|$），因此不存在从 $S$ 到 $S^S$ 的满射，从而 $\\varphi$ 不是满同态。",
      "note": "对比Cayley定理：任意幺半群 $(M, *, e)$ 同构于变换幺半群 $(L(M), \\circ, I_M)$，而若目标取全变换半群 $(S^S, \\circ)$ 则仅是同态（非满同态，且若半群无单位元则 $\\varphi$ 未必单射）。"
    },
    {
      "id": "tbex_ch10_05",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.2.3 例10.19（P275）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "交换群",
        "自同构",
        "逆元"
      ],
      "question": "设 $(G, \\circ)$ 是一个交换群，令 $\\varphi: G \\to G$ 定义为 $\\forall a \\in G, \\varphi(a) = a^{-1}$。证明：$\\varphi$ 是 $G$ 的一个自同构。",
      "answer": "【参考解答】\n1. **双射性**：对任意 $a, b \\in G$，若 $\\varphi(a) = \\varphi(b)$，即 $a^{-1} = b^{-1}$，两边取逆得 $a = (a^{-1})^{-1} = (b^{-1})^{-1} = b$，故 $\\varphi$ 是单射。又对任意 $y \\in G$，取 $x = y^{-1} \\in G$，有 $\\varphi(x) = (y^{-1})^{-1} = y$，故 $\\varphi$ 是满射。因此 $\\varphi$ 是 $G$ 到 $G$ 的一一对应。\n2. **保持运算**：对任意 $a, b \\in G$，利用逆元性质与交换律，有\n$$\\varphi(a \\circ b) = (a \\circ b)^{-1} = b^{-1} \\circ a^{-1} = a^{-1} \\circ b^{-1} = \\varphi(a) \\circ \\varphi(b).$$\n综上，$\\varphi$ 是 $G$ 的一个自同构。",
      "note": "逆命题亦成立：若 $\\varphi(a) = a^{-1}$ 是群 $G$ 的自同构（或自同态），则 $G$ 必为交换群。"
    },
    {
      "id": "tbex_ch10_06",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.2.5 例10.20（P276-277）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "有限群",
        "元素的阶",
        "Lagrange定理",
        "交换群"
      ],
      "question": "证明：阶小于或等于 $5$ 的群是交换群。",
      "answer": "【证明】设 $G$ 是一个 $p$ 阶群，$p \\le 5$。\n- 若 $p = 1$，则 $G = \\{e\\}$，显然是一个交换群。\n- 当 $p = 2, 3, 5$ 时，$p$ 是素数，由推论 10.3（素数阶群必为循环群）可知，$G$ 是循环群，从而是交换群。\n- 当 $p = 4$ 时，由推论 10.2 可知，$G$ 中每个元素的阶整除 $4$，所以 $G$ 中每个元素的阶或为 $1$ 或为 $2$ 或为 $4$。\n  - 如果 $G$ 中有一个阶为 $4$ 的元素 $a$，则 $G = (a)$，从而 $G$ 是循环群，故为交换群。\n  - 若 $G$ 中每个元素的阶都不是 $4$，则 $G$ 中每个非单位元素的阶均为 $2$。于是，对任意 $x, y \\in G$，都有 $x^2 = e, y^2 = e$（且 $(y \\circ x)^2 = e$），因此 $x = x^{-1}, y = y^{-1}$，从而\n    $$x \\circ y = x^{-1} \\circ y^{-1} = (y \\circ x)^{-1} = y \\circ x,$$\n    故 $G$ 是交换群。\n\n综上，阶小于或等于 $5$ 的群都是交换群（又因为 $3$ 次对称群 $S_3$ 是一个 $6$ 阶不可交换群，所以不可交换群的阶大于或等于 $6$）。",
      "note": "高频考点：常以“证明4阶群/5阶以下群是交换群”或“最小非交换群的阶为6（即 $S_3$）”形式考查。"
    },
    {
      "id": "tbex_ch10_07",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.2.6 例10.21（P278）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "换位子群",
        "正规子群"
      ],
      "question": "证明：群 $G$ 的换位子群 $H$ 是 $G$ 的正规子群。",
      "answer": "【证明】因为 $H$ 是群 $G$ 的换位子群（即由所有形如 $aba^{-1}b^{-1}$ 的换位子生成的子群），所以对任意 $h \\in H, g \\in G$，有 $ghg^{-1}h^{-1} \\in H$。于是\n$$ghg^{-1} = (ghg^{-1}h^{-1})h \\in H,$$\n亦即 $\\forall g \\in G, gHg^{-1} \\subseteq H$。由正规子群等价刻画（定理 10.41）可知，$H$ 是 $G$ 的正规子群。",
      "note": "商群 $G/H$ 是交换群（且任意使 $G/N$ 为交换群的正规子群 $N$ 均包含换位子群 $H$）。"
    },
    {
      "id": "tbex_ch10_08",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.2.8 例10.22（P281）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "群的直积",
        "群同构"
      ],
      "question": "设 $(\\mathbf{R}, +)$ 为实数加群。证明：$(\\mathbf{R}, +)$ 自身的直积 $(\\mathbf{R} \\times \\mathbf{R}, \\otimes)$ 同构于平面上向量的加法群 $(V, +)$。",
      "answer": "【参考解答】\n在直积群 $(\\mathbf{R} \\times \\mathbf{R}, \\otimes)$ 中，运算定义为 $(x_1, y_1) \\otimes (x_2, y_2) = (x_1 + x_2, y_1 + y_2)$。\n在平面上建立直角坐标系后，每个平面向量 $\\vec{v} \\in V$ 唯一对应其坐标 $(x, y) \\in \\mathbf{R} \\times \\mathbf{R}$。定义映射 $\\varphi: \\mathbf{R} \\times \\mathbf{R} \\to V$ 为 $\\varphi((x, y)) = x\\vec{i} + y\\vec{j}$（即坐标为 $(x, y)$ 的向量）。\n显然 $\\varphi$ 是双射，且对任意 $(x_1, y_1), (x_2, y_2) \\in \\mathbf{R} \\times \\mathbf{R}$，有\n$$\\varphi((x_1, y_1) \\otimes (x_2, y_2)) = \\varphi((x_1 + x_2, y_1 + y_2)) = (x_1 + x_2)\\vec{i} + (y_1 + y_2)\\vec{j} = \\varphi((x_1, y_1)) + \\varphi((x_2, y_2)).$$\n因此 $\\varphi$ 是群同构，即 $(\\mathbf{R} \\times \\mathbf{R}, \\otimes) \\cong (V, +)$。",
      "note": ""
    },
    {
      "id": "tbex_ch10_09",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.3.2 例10.29（P286）",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "模p同余类环",
        "无零因子环",
        "有限域"
      ],
      "question": "设 $p$ 是一个素数，证明：模 $p$ 同余类环 $(\\mathbf{Z}_p, +, \\cdot)$ 是一个有限域。",
      "answer": "【证明】由于 $(\\mathbf{Z}_p, +, \\cdot)$ 是有限交换环且至少含 $[0], [1]$ 两个元素，由定理 10.57（至少有一个非零元素的无零因子有限环是体），只需证明 $\\mathbf{Z}_p$ 是无零因子环即可。\n为此，设 $[i], [j] \\in \\mathbf{Z}_p$ 且 $[i] \\neq [0], [j] \\neq [0]$，则 $[i] \\cdot [j] = [ij] \\neq [0]$。否则若 $[ij] = [0]$，则 $p \\mid ij$；但 $p$ 为素数，必有 $p \\mid i$ 或 $p \\mid j$，即 $[i] = [0]$ 或 $[j] = [0]$，矛盾。\n故 $(\\mathbf{Z}_p, +, \\cdot)$ 是有限域。",
      "note": "若 $p$ 不是素数（合数），则 $\\mathbf{Z}_p$ 中存在零因子，不是域。"
    },
    {
      "id": "tbex_ch10_10",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.4.1 例10.34（P287）",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "分配格",
        "格恒等式"
      ],
      "question": "设 $(L, \\land, \\lor)$ 是一个分配格，试证：$\\forall x, y, z \\in L$ 有 $x \\lor (y \\land (x \\lor z)) = (x \\lor y) \\land (x \\lor z)$。",
      "answer": "【证明】在分配格 $(L, \\land, \\lor)$ 中，利用分配律、结合律与幂等律可得：\n$$\\begin{aligned}\nx \\lor (y \\land (x \\lor z)) &= (x \\lor y) \\land (x \\lor (x \\lor z)) \\\\\n&= (x \\lor y) \\land ((x \\lor x) \\lor z) \\\\\n&= (x \\lor y) \\land (x \\lor z).\n\\end{aligned}$$\n（注：若按原书先展开内层再化简，即 $x \\lor (y \\land (x \\lor z)) = x \\lor ((x \\land y) \\lor (y \\land z)) = (x \\lor (x \\land y)) \\lor (y \\land z) = x \\lor (y \\land z) = (x \\lor y) \\land (x \\lor z)$，结论相同。）",
      "note": "原书 P287 证明第一行等号右侧把 $(x \\land y) \\lor (y \\land z)$ 误印为 $(x \\lor y) \\land (y \\land z)$，但下一步写回 $(x \\lor (x \\land y)) \\lor (y \\land z)$，此处已修正为无误推导。"
    },
    {
      "id": "tbex_ch10_11",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.5 习题选解 例10.38（P290-291）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "幺半群",
        "消去律",
        "交换律",
        "结合律"
      ],
      "question": "设 $\\mathbf{Z}$ 为整数集合，$M = \\mathbf{Z} \\times \\mathbf{Z}$。在 $M$ 上定义二元运算 $\\circ$ 如下：\n$$\\forall (x_1, x_2), (y_1, y_2) \\in M, \\quad (x_1, x_2) \\circ (y_1, y_2) = (x_1 y_1 + 2x_2 y_2, \\; x_1 y_2 + x_2 y_1).$$\n试证：\n(1) $M$ 对上述定义的代数运算构成一个幺半群；\n(2) 如果 $(x_1, x_2) \\neq (0, 0)$，则 $(x_1, x_2)$ 是左消去元；\n(3) 运算 $\\circ$ 满足交换律。",
      "answer": "【证明】\n(1) 显然 $\\circ$ 在 $M$ 上封闭。对任意 $(x_1, x_2), (y_1, y_2), (z_1, z_2) \\in M$，\n$$\\begin{aligned}\n((x_1, x_2) \\circ (y_1, y_2)) \\circ (z_1, z_2) &= (x_1 y_1 + 2x_2 y_2, \\, x_1 y_2 + x_2 y_1) \\circ (z_1, z_2) \\\\\n&= (x_1 y_1 z_1 + 2x_2 y_2 z_1 + 2x_1 y_2 z_2 + 2x_2 y_1 z_2, \\, x_1 y_1 z_2 + 2x_2 y_2 z_2 + x_1 y_2 z_1 + x_2 y_1 z_1), \\\\\n(x_1, x_2) \\circ ((y_1, y_2) \\circ (z_1, z_2)) &= (x_1, x_2) \\circ (y_1 z_1 + 2y_2 z_2, \\, y_1 z_2 + y_2 z_1) \\\\\n&= (x_1 y_1 z_1 + 2x_1 y_2 z_2 + 2x_2 y_1 z_2 + 2x_2 y_2 z_1, \\, x_1 y_1 z_2 + x_1 y_2 z_1 + x_2 y_1 z_1 + 2x_2 y_2 z_2).\n\\end{aligned}$$\n所以 $((x_1, x_2) \\circ (y_1, y_2)) \\circ (z_1, z_2) = (x_1, x_2) \\circ ((y_1, y_2) \\circ (z_1, z_2))$，即 $\\circ$ 满足结合律。\n又对任意 $(a_1, a_2) \\in M$，$(1, 0) \\circ (a_1, a_2) = (a_1, a_2) \\circ (1, 0) = (a_1, a_2)$，故 $(1, 0)$ 是单位元。因此 $(M, \\circ)$ 是幺半群。\n\n(2) 对任意 $(a_1, a_2), (b_1, b_2) \\in M$，若 $(x_1, x_2) \\circ (a_1, a_2) = (x_1, x_2) \\circ (b_1, b_2)$，则\n$$(x_1 a_1 + 2x_2 a_2, \\, x_1 a_2 + x_2 a_1) = (x_1 b_1 + 2x_2 b_2, \\, x_1 b_2 + x_2 b_1),$$\n于是 $x_1(a_1 - b_1) = 2x_2(b_2 - a_2)$，$x_1(a_2 - b_2) = x_2(b_1 - a_1)$。\n第一式两边同乘以 $x_1$ 得 $x_1^2(a_1 - b_1) = 2x_1 x_2(b_2 - a_2)$；第二式两边同乘以 $2x_2$ 得 $2x_1 x_2(a_2 - b_2) = 2x_2^2(b_1 - a_1)$，即 $2x_1 x_2(b_2 - a_2) = 2x_2^2(a_1 - b_1)$。代入上式得\n$$(x_1^2 - 2x_2^2)(a_1 - b_1) = 0.$$\n因为 $x_1, x_2 \\in \\mathbf{Z}$ 且 $(x_1, x_2) \\neq (0, 0)$，由 $\\sqrt{2}$ 为无理数可知 $x_1^2 - 2x_2^2 \\neq 0$，因此 $a_1 = b_1$。同理（或代入 $x_1(a_2-b_2)=x_2(b_1-a_1)$ 及 $2x_2(b_2-a_2)=0$）可得 $a_2 = b_2$。故 $(x_1, x_2)$ 是左消去元。\n\n(3) 对任意 $(x_1, x_2), (y_1, y_2) \\in M$，\n$$(x_1, x_2) \\circ (y_1, y_2) = (x_1 y_1 + 2x_2 y_2, \\, x_1 y_2 + x_2 y_1) = (y_1 x_1 + 2y_2 x_2, \\, y_1 x_2 + y_2 x_1) = (y_1, y_2) \\circ (x_1, x_2),$$\n因此 $\\circ$ 满足交换律。",
      "note": "原书 P291 第(2)问推导中因符号笔误误写为 $(x_1^2 + 2x_2^2)(a_1 - b_1) = 0$，实际应为 $(x_1^2 - 2x_2^2)(a_1 - b_1) = 0$；因 $x_1, x_2 \\in \\mathbf{Z}$ 且不同时为 $0$，$x_1^2 - 2x_2^2 \\neq 0$ 依然成立（本质上该运算即实数域子环 $\\mathbf{Z}[\\sqrt{2}]$ 的乘法）。"
    },
    {
      "id": "tbex_ch10_12",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.5 习题选解 例10.39（P291）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "子半群",
        "生成子半群"
      ],
      "question": "设 $A$ 是半群 $(S, \\circ)$ 的非空子集，$G(A)$ 是由 $A$ 生成的子半群。证明：$G(A) = \\{x \\mid \\exists a_1, a_2, \\cdots, a_n \\in A \\text{ 使 } x = a_1 a_2 \\cdots a_n, \\; n \\ge 1\\}$。",
      "answer": "【证明】设 $T = \\{x \\mid \\exists a_1, a_2, \\cdots, a_n \\in A \\text{ 使 } x = a_1 a_2 \\cdots a_n, \\; n \\ge 1\\}$，显然 $A \\subseteq T$。\n对任意 $a, b \\in T$，设 $a = a_1 a_2 \\cdots a_m, \\; b = b_1 b_2 \\cdots b_n$，其中 $a_1, \\cdots, a_m, b_1, \\cdots, b_n \\in A$，故 $ab = a_1 a_2 \\cdots a_m b_1 b_2 \\cdots b_n \\in T$。所以 $T$ 对运算封闭，即 $T$ 是 $S$ 的子半群，从而由 $G(A)$ 是包含 $A$ 的最小子半群得 $G(A) \\subseteq T$。\n另一方面，对任意满足 $A \\subseteq P$ 的 $S$ 的子半群 $P$，设 $a \\in T$，则存在 $a_1, a_2, \\cdots, a_n \\in A \\subseteq P$ 使得 $a = a_1 a_2 \\cdots a_n \\in P$（因 $P$ 对乘法封闭），所以 $T \\subseteq P$，特别取 $P = G(A)$ 即有 $T \\subseteq G(A)$。\n因此，$G(A) = T = \\{x \\mid \\exists a_1, a_2, \\cdots, a_n \\in A \\text{ 使 } x = a_1 a_2 \\cdots a_n, \\; n \\ge 1\\}$。",
      "note": "原书 P291 第3行“所以 $T$ 是 $S$ 的子群”应为“子半群”。"
    },
    {
      "id": "tbex_ch10_13",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.5 习题选解 例10.40（P291）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "半群",
        "理想",
        "等价关系",
        "商半群",
        "Rees商"
      ],
      "question": "设 $(S, \\circ)$ 是半群，$I$ 是 $S$ 的一个理想，在 $S$ 上定义二元关系 $R$ 如下：$\\forall a, b \\in S, \\; aRb$ 当且仅当 $a = b$ 或 $a, b \\in I$。\n(1) 试证：$R$ 是一个等价关系；\n(2) 把 $S/R$ 记为 $S/I$。如果 $[a], [b] \\in S/I$，则定义 $[a] \\cdot [b] = [a \\circ b]$。$S/I$ 对 $\\cdot$ 构成一个半群吗？",
      "answer": "【证明】\n(1) 显然，对任意 $a \\in S$ 有 $a = a$，故 $aRa$，所以 $R$ 是自反的。\n对任意 $a, b \\in S$，假设 $aRb$，则 $a = b$ 或 $a, b \\in I$，从而 $b = a$ 或 $b, a \\in I$，即 $bRa$，所以 $R$ 是对称的。\n对任意 $a, b, c \\in S$，假设 $aRb$ 且 $bRc$，则（$a = b$ 或 $a, b \\in I$）且（$b = c$ 或 $b, c \\in I$），分情况均可得 $a = c$ 或 $a, c \\in I$，即 $aRc$，所以 $R$ 是传递的。\n因此，$R$ 是 $S$ 上的等价关系。\n\n(2) $S/I$ 对 $\\cdot$ 构成一个半群（称为 Rees 商半群）。证明如下：\n首先证明 $\\cdot$ 是良定义的二元代数运算，即证明对任意 $a' \\in [a], b' \\in [b]$，总有 $[a' \\circ b'] = [a \\circ b]$。\n设 $a' \\in [a], b' \\in [b]$。\n- 如果 $a' = a$ 且 $b' = b$，显然 $[a' \\circ b'] = [a \\circ b]$；\n- 如果 $a' = a$ 且 $b' \\neq b$，则 $b, b' \\in I$，因为 $I$ 是 $S$ 的理想，所以 $a \\circ b' \\in I$ 且 $a \\circ b \\in I$，故 $[a' \\circ b'] = [a \\circ b'] = I = [a \\circ b]$；\n- 同理，如果 $a' \\neq a$ 且 $b' = b$，则 $a, a' \\in I$，从而 $a' \\circ b, a \\circ b \\in I$，故 $[a' \\circ b'] = [a \\circ b]$；\n- 如果 $a' \\neq a$ 且 $b' \\neq b$，则 $a' \\in I, a \\in I, b' \\in I, b \\in I$，从而 $a' \\circ b' \\in I$ 且 $a \\circ b \\in I$，故 $[a' \\circ b'] = [a \\circ b]$。\n\n其次，对任意 $[a], [b], [c] \\in S/I$，\n$$([a] \\cdot [b]) \\cdot [c] = [a \\circ b] \\cdot [c] = [(a \\circ b) \\circ c] = [a \\circ (b \\circ c)] = [a] \\cdot [b \\circ c] = [a] \\cdot ([b] \\cdot [c]),$$\n所以 $\\cdot$ 满足结合律。因此，$(S/I, \\cdot)$ 是一个半群。",
      "note": "半群理想构造同余关系与商半群的高频典型题。"
    },
    {
      "id": "tbex_ch10_14",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.5 习题选解 例10.41（P291-292）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "群的判定",
        "左单位元",
        "左逆元"
      ],
      "question": "设 $\\mathbf{R}$ 是实数的集合，$S = \\{(a, b) \\mid a \\neq 0, \\; a, b \\in \\mathbf{R}\\}$。在 $S$ 上利用通常的加法和乘法定义二元运算 $\\circ$ 如下：\n$$\\forall (a, b), (c, d) \\in S, \\quad (a, b) \\circ (c, d) = (ac, \\; ad + b).$$\n试证：$(S, \\circ)$ 是一个群。",
      "answer": "【证明】\n1. **封闭性**：因 $a \\neq 0$ 且 $c \\neq 0$，故 $ac \\neq 0$，从而 $(ac, ad + b) \\in S$，即 $\\circ$ 在 $S$ 上封闭。\n2. **结合律**：对任意 $(a, b), (c, d), (e, f) \\in S$，有\n$$\\begin{aligned}\n((a, b) \\circ (c, d)) \\circ (e, f) &= (ac, ad + b) \\circ (e, f) = (ace, \\; acf + ad + b), \\\\\n(a, b) \\circ ((c, d) \\circ (e, f)) &= (a, b) \\circ (ce, cf + d) = (ace, \\; a(cf + d) + b) = (ace, \\; acf + ad + b).\n\\end{aligned}$$\n因此 $((a, b) \\circ (c, d)) \\circ (e, f) = (a, b) \\circ ((c, d) \\circ (e, f))$，满足结合律。\n3. **左单位元与左逆元**：对任意 $(a, b) \\in S$，有\n$$(1, 0) \\circ (a, b) = (1 \\cdot a, \\, 1 \\cdot b + 0) = (a, b),$$\n所以 $(1, 0)$ 是 $\\circ$ 的左单位元。\n又对任意 $(a, b) \\in S$，因 $a \\neq 0$，有 $\\left(\\frac{1}{a}, -\\frac{b}{a}\\right) \\in S$，且\n$$\\left(\\frac{1}{a}, -\\frac{b}{a}\\right) \\circ (a, b) = \\left(\\frac{1}{a} \\cdot a, \\, \\frac{1}{a} \\cdot b + \\left(-\\frac{b}{a}\\right)\\right) = (1, 0),$$\n所以 $\\left(\\frac{1}{a}, -\\frac{b}{a}\\right)$ 是 $(a, b)$ 的左逆元。\n\n综上（满足结合律、有左单位元且每个元素有左逆元），$(S, \\circ)$ 是一个群。",
      "note": "勘误提示：原书 P292 在计算左逆元时漏写负号，误印为 $(\\frac{1}{a}, \\frac{b}{a})$，正确左逆元（同时也是逆元）为 $(\\frac{1}{a}, -\\frac{b}{a})$。"
    },
    {
      "id": "tbex_ch10_15",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.5 习题选解 例10.42（P292）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "4阶群",
        "交换群",
        "消去律"
      ],
      "question": "试证：$4$ 阶群是交换群。",
      "answer": "【证明】设群 $G = \\{e, a, b, c\\}$，其中 $e$ 为单位元，且 $e, a, b, c$ 互不相同。\n由群的消去律，必有 $a \\circ b \\neq a$ 且 $a \\circ b \\neq b$（否则分别推出 $b = e$ 或 $a = e$，矛盾）。因此 $a \\circ b$ 只能等于 $e$ 或 $c$：\n- 如果 $a \\circ b = e$，则 $a$ 与 $b$ 互为逆元，即 $a = b^{-1}$，从而 $b \\circ a = e = a \\circ b$。\n- 若 $a \\circ b = c$，此时 $b \\circ a$ 也不能等于 $a$ 或 $b$；若 $b \\circ a = e$，则 $a \\circ b = e$，与 $a \\circ b = c$ 矛盾，故只能 $b \\circ a = c$，因此 $a \\circ b = b \\circ a$。\n\n同理可证 $b \\circ c = c \\circ b$，$a \\circ c = c \\circ a$。因此，$G$ 是交换群。",
      "note": "也可利用元素的阶（必有4阶元即为循环群，或所有非单位元阶为2）证明，见例10.20。"
    },
    {
      "id": "tbex_ch10_16",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.5 习题选解 例10.43（P292）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "子群",
        "子群的并",
        "充要条件"
      ],
      "question": "设 $G_1$ 和 $G_2$ 是群 $G$ 的两个真子群。证明：$G_1 \\cup G_2$ 是 $G$ 的子群的充分必要条件是 $G_1 \\subseteq G_2$ 或 $G_2 \\subseteq G_1$。",
      "answer": "【证明】\n**充分性（$\\Leftarrow$）**：若 $G_1 \\subseteq G_2$，则 $G_1 \\cup G_2 = G_2$；若 $G_2 \\subseteq G_1$，则 $G_1 \\cup G_2 = G_1$。由于 $G_1, G_2$ 均为 $G$ 的子群，故 $G_1 \\cup G_2$ 是 $G$ 的子群。\n\n**必要性（$\\Rightarrow$）**：使用反证法。假设结论不成立，即 $G_1 \\not\\subseteq G_2$ 且 $G_2 \\not\\subseteq G_1$，则存在 $a \\in G_1 \\setminus G_2$ 且存在 $b \\in G_2 \\setminus G_1$。显然 $a, b \\in G_1 \\cup G_2$。\n因为 $G_1 \\cup G_2$ 是 $G$ 的子群，所以 $a \\circ b \\in G_1 \\cup G_2$，从而 $a \\circ b \\in G_1$ 或者 $a \\circ b \\in G_2$：\n- 如果 $a \\circ b \\in G_1$，则因为 $a \\in G_1 \\implies a^{-1} \\in G_1$，所以 $b = a^{-1} \\circ (a \\circ b) \\in G_1$，与 $b \\notin G_1$ 矛盾；\n- 如果 $a \\circ b \\in G_2$，则因为 $b \\in G_2 \\implies b^{-1} \\in G_2$，所以 $a = (a \\circ b) \\circ b^{-1} \\in G_2$，与 $a \\notin G_2$ 矛盾。\n\n因此，必有 $G_1 \\subseteq G_2$ 或 $G_2 \\subseteq G_1$。",
      "note": "高频必考真题原型（常等价表述为：任何群不能是它的两个真子群的并）。"
    },
    {
      "id": "tbex_ch10_17",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.5 习题选解 例10.44（P292）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "变换群",
        "仿射变换",
        "映射合成"
      ],
      "question": "设 $\\mathbf{R}$ 是全体实数之集，$G = \\{f \\mid f: \\mathbf{R} \\to \\mathbf{R}, \\; \\forall x \\in \\mathbf{R}, \\; f(x) = ax + b, \\; a \\neq 0, \\; b \\in \\mathbf{R}\\}$。试证：$G$ 对映射的合成构成一个变换群。",
      "answer": "【证明】\n1. **封闭性与结合律**：设 $f_1(x) = ax + b, \\; f_2(x) = cx + d \\in G$（$a \\neq 0, c \\neq 0$），则对任意 $x \\in \\mathbf{R}$，\n$$(f_2 \\circ f_1)(x) = f_2(f_1(x)) = c(ax + b) + d = (ca)x + (cb + d).$$\n因 $ca \\neq 0$ 且 $cb + d \\in \\mathbf{R}$，故 $f_2 \\circ f_1 \\in G$。映射的合成 $\\circ$ 显然满足结合律。\n2. **单位元**：令 $f_e(x) = x$（对应 $a = 1, b = 0$），则 $f_e \\in G$ 是 $\\circ$ 的单位元。\n3. **逆元与双射性**：对任意 $g \\in G$，设 $g(x) = ax + b$（$a \\neq 0$），构造 $g^{-1}: \\mathbf{R} \\to \\mathbf{R}$ 为 $g^{-1}(x) = \\frac{1}{a}x - \\frac{b}{a} = \\frac{x-b}{a}$。因 $\\frac{1}{a} \\neq 0$，故 $g^{-1} \\in G$，且对任意 $x \\in \\mathbf{R}$，\n$$(g^{-1} \\circ g)(x) = g^{-1}(ax + b) = \\frac{(ax + b) - b}{a} = x = f_e(x), \\quad (g \\circ g^{-1})(x) = a\\left(\\frac{x-b}{a}\\right) + b = x = f_e(x),$$\n故 $g$ 是 $\\mathbf{R}$ 上的双射（一一变换），且 $g^{-1}$ 是 $g$ 在 $G$ 中的逆元。\n\n综上，$G$ 是一个变换群。",
      "note": "与例10.41同构（$f(x)=ax+b$ 与 $(a,b)$ 对应）。"
    },
    {
      "id": "tbex_ch10_18",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.5 习题选解 例10.45（P292）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "群同构",
        "对数映射"
      ],
      "question": "设 $\\mathbf{R}_+$ 是全体正实数之集，$\\mathbf{R}$ 是全体实数之集，$(\\mathbf{R}_+, \\times)$ 与 $(\\mathbf{R}, +)$ 均是群。令 $\\varphi: \\mathbf{R}_+ \\to \\mathbf{R}$ 为 $\\forall x \\in \\mathbf{R}_+, \\; \\varphi(x) = \\log_p x$，其中 $p > 0$ 且 $p \\neq 1$（原书简写为 $p$ 是正数）。试证：$\\varphi$ 是同构。",
      "answer": "【证明】\n1. **单射**：设 $x, y \\in \\mathbf{R}_+$，如果 $x \\neq y$，由对数函数的严格单调性知 $\\log_p x \\neq \\log_p y$，即 $\\varphi(x) \\neq \\varphi(y)$，所以 $\\varphi$ 是单射。\n2. **满射**：对任意 $y \\in \\mathbf{R}$，存在 $p^y \\in \\mathbf{R}_+$ 使得 $\\varphi(p^y) = \\log_p(p^y) = y$，所以 $\\varphi$ 是满射，从而 $\\varphi$ 是双射。\n3. **保持运算**：对任意 $x, y \\in \\mathbf{R}_+$，有\n$$\\varphi(x \\times y) = \\log_p(xy) = \\log_p x + \\log_p y = \\varphi(x) + \\varphi(y).$$\n所以 $\\varphi$ 是 $(\\mathbf{R}_+, \\times)$ 到 $(\\mathbf{R}, +)$ 的同构。",
      "note": "注：对数底数 $p$ 需满足 $p > 0$ 且 $p \\neq 1$。"
    },
    {
      "id": "tbex_ch10_19",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.5 习题选解 例10.46（P292-293）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "6阶群",
        "元素的阶",
        "子群",
        "Lagrange定理"
      ],
      "question": "证明：$6$ 阶群里必有一个 $3$ 阶子群。",
      "answer": "【证明】设 $G$ 是一个 $6$ 阶群，单位元为 $e$。\n首先证明 $G$ 中除单位元 $e$ 以外的元素的阶不能全都是 $2$。否则，对任意 $a, b \\in G$，都有 $a = a^{-1}, \\; b = b^{-1}$，从而 $ab = (ab)^{-1} = b^{-1}a^{-1} = ba$，于是 $G$ 就是交换群。此时任取 $a \\neq b$（且 $a, b \\neq e$），存在 $K = \\{e, a, b, ab\\}$（因 $a^2 = b^2 = e$ 且 $ab = ba$，易验证 $K$ 对乘法与逆元封闭且含 $4$ 个互异元素），故 $K$ 是 $G$ 的 $4$ 阶子群。由 Lagrange 定理应有 $|K| \\mid |G|$，即 $4 \\mid 6$，矛盾。\n所以，$G$ 中存在阶不是 $2$ 的非单位元素 $a$。由推论 10.2，$a$ 的阶整除 $6$，故 $G$ 中必有 $3$ 阶或 $6$ 阶元素：\n- 如果 $a$ 的阶为 $3$，则 $(a) = \\{e, a, a^2\\}$ 即为 $G$ 的 $3$ 阶子群；\n- 如果 $a$ 的阶为 $6$，则 $G = (a)$，此时 $(a^2) = \\{e, a^2, a^4\\}$ 即为 $G$ 的 $3$ 阶子群。\n\n因此，$6$ 阶群里必有一个 $3$ 阶子群。",
      "note": "高频考点！还可进一步推知 $6$ 阶群中的 $3$ 阶子群指标为 $2$，必是正规子群（$6$ 阶群必同构于 $\\mathbf{Z}_6$ 或 $S_3$）。"
    },
    {
      "id": "tbex_ch10_20",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.5 习题选解 例10.47（P293）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "共轭子群",
        "子群乘积",
        "陪集",
        "群的阶"
      ],
      "question": "设 $G$ 是一个 $n^2$ 阶的群（$n > 1$），$H$ 是 $G$ 的一个 $n$ 阶子群。证明：$\\forall x \\in G, \\; x^{-1}Hx \\cap H \\neq \\{e\\}$。",
      "answer": "【证明】先证对任意 $x \\in G$，$N = x^{-1}Hx$ 是 $G$ 的一个 $n$ 阶子群：\n- 对任意 $x^{-1}hx \\in x^{-1}Hx$，$(x^{-1}hx)^{-1} = x^{-1}h^{-1}x \\in x^{-1}Hx$；\n- 对任意 $x^{-1}h_1 x, x^{-1}h_2 x \\in x^{-1}Hx$，$(x^{-1}h_1 x)(x^{-1}h_2 x) = x^{-1}(h_1 h_2)x \\in x^{-1}Hx$；\n故 $x^{-1}Hx$ 是 $G$ 的子群，且映射 $h \\mapsto x^{-1}hx$ 是 $H$ 到 $x^{-1}Hx$ 的双射，故 $|N| = |x^{-1}Hx| = |H| = n$。\n\n下面分两种情况讨论：\n1. 当 $x \\in H$ 时，$x^{-1}Hx = H$，故 $x^{-1}Hx \\cap H = H \\neq \\{e\\}$（因 $|H| = n > 1$）。\n2. 当 $x \\notin H$ 时，用反证法。假设 $x^{-1}Hx \\cap H = \\{e\\}$，即 $H \\cap N = \\{e\\}$。\n   定义映射 $\\varphi: H \\times N \\to HN$ 为 $\\varphi(a, b) = ab$（$\\forall a \\in H, b \\in N$）。\n   - 显然对任意 $ab \\in HN$（$a \\in H, b \\in N$）有 $\\varphi(a, b) = ab$，故 $\\varphi$ 为满射；\n   - 设 $\\varphi(a, b) = \\varphi(c, d)$，即 $ab = cd$，则 $c^{-1}a = db^{-1} \\in H \\cap N = \\{e\\}$，从而 $c^{-1}a = db^{-1} = e$，即 $c = a, d = b$，故 $(a, b) = (c, d)$，所以 $\\varphi$ 为单射。\n   于是 $\\varphi$ 是双射，因此 $|HN| = |H \\times N| = |H| \\times |N| = n^2$。又 $HN \\subseteq G$ 且 $|G| = n^2$，所以 $G = HN$。\n   因为 $x \\in G = HN$，存在 $h_1, h_2 \\in H$ 使得 $x = h_1 (x^{-1} h_2 x)$，两边右乘 $x^{-1}$ 得 $e = h_1 x^{-1} h_2$，从而 $x^{-1} = h_1^{-1} h_2^{-1} \\in H$，即 $x = h_2 h_1 \\in H$，这与 $x \\notin H$ 矛盾！\n\n因此，$\\forall x \\in G, \\; x^{-1}Hx \\cap H \\neq \\{e\\}$。",
      "note": "注：题目隐含 $n > 1$（若 $n=1$ 则 $G = H = \\{e\\}$，结论不成立）。原书 P293 在 $x \\in H$ 情形仅以 $x=e$ 举例并表述略简，这里已补全 $x \\in H \\implies x^{-1}Hx = H \\neq \\{e\\}$。"
    },
    {
      "id": "tbex_ch10_21",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.5 习题选解 例10.48（P293）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "正规子群",
        "左陪集",
        "群子集的乘法"
      ],
      "question": "设 $H$ 是群 $G$ 的子群。证明：$H$ 是 $G$ 的正规子群的充分必要条件是 $H$ 的任意两个左陪集的乘积还是 $H$ 的一个左陪集。",
      "answer": "【证明】\n**必要性（$\\Rightarrow$）**：若 $H$ 是 $G$ 的正规子群，则对任意 $aH, bH$（$a, b \\in G$），有 $Hb = bH$，于是\n$$(aH)(bH) = a(Hb)H = a(bH)H = (ab)(HH) = (ab)H,$$\n仍是 $H$ 的一个左陪集。\n\n**充分性（$\\Leftarrow$）**：设对任意 $aH, bH$，存在 $c \\in G$ 使得 $(aH)(bH) = cH$。由于 $e \\in H$，有 $ab = (ae)(be) \\in (aH)(bH) = cH$，从而由左陪集相等的性质知 $cH = abH$，即对任意 $a, b \\in G$ 恒有 $(aH)(bH) = (ab)H$。\n特别取 $b = a^{-1}$，对任意 $a \\in G$ 及任意 $h \\in H$，有\n$$aha^{-1} = (a \\cdot h)(a^{-1} \\cdot e) \\in (aH)(a^{-1}H) = (aa^{-1})H = eH = H,$$\n于是 $aha^{-1} \\in H$，即 $\\forall a \\in G, \\; aHa^{-1} \\subseteq H$。由定理 10.41 可知，$H$ 是 $G$ 的正规子群。",
      "note": "这是商群定义得以成立的关键充要条件，也是常考证明题。"
    },
    {
      "id": "tbex_ch10_22",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.5 习题选解 例10.49（P293）",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "含单位元环",
        "逆元",
        "华氏恒等式"
      ],
      "question": "设 $(R, +, \\cdot)$ 是一个有单位元 $1$ 的环。如果 $R$ 中的元素 $a, b$ 以及 $ab - 1$ 都是有逆元的元素，试证：$a - b^{-1}$ 及 $(a - b^{-1})^{-1} - a^{-1}$ 也有逆元，并且 $((a - b^{-1})^{-1} - a^{-1})^{-1} = aba - a$。",
      "answer": "【证明】\n1. 证明 $a - b^{-1}$ 可逆且 $(a - b^{-1})^{-1} = b(ab - 1)^{-1}$：因为 $b$ 与 $ab - 1$ 均可逆，故 $a - b^{-1} = (ab - 1)b^{-1}$ 是两个可逆元之积，从而可逆，且\n$$(a - b^{-1})^{-1} = ((ab - 1)b^{-1})^{-1} = (b^{-1})^{-1}(ab - 1)^{-1} = b(ab - 1)^{-1}.$$\n（亦可直接验证：$b(ab - 1)^{-1}(a - b^{-1}) = ((ab - 1)b^{-1})^{-1}(a - b^{-1}) = (a - b^{-1})^{-1}(a - b^{-1}) = 1$，且 $(a - b^{-1})b(ab - 1)^{-1} = (ab - 1)(ab - 1)^{-1} = 1$。）\n\n2. 验证 $((a - b^{-1})^{-1} - a^{-1})(aba - a) = 1$ 与 $(aba - a)((a - b^{-1})^{-1} - a^{-1}) = 1$：\n注意 $aba - a = (ab - 1)a = a(ba - 1)$，利用 $(a - b^{-1})^{-1} = b(ab - 1)^{-1}$ 计算：\n$$\\begin{aligned}\n((a - b^{-1})^{-1} - a^{-1})(aba - a) &= \\big(b(ab - 1)^{-1} - a^{-1}\\big) a(ba - 1) \\\\\n&= b(ab - 1)^{-1}(ab - 1)a - (ba - 1) \\\\\n&= ba - ba + 1 = 1; \\\\[4pt]\n(aba - a)((a - b^{-1})^{-1} - a^{-1}) &= (ab - 1)a\\big(b(ab - 1)^{-1} - a^{-1}\\big) \\\\\n&= (ab - 1)\\big(ab(ab - 1)^{-1} - 1\\big) \\\\\n&= (ab - 1)\\big(((ab - 1) + 1)(ab - 1)^{-1} - 1\\big) \\\\\n&= (ab - 1)\\big(1 + (ab - 1)^{-1} - 1\\big) \\\\\n&= (ab - 1)(ab - 1)^{-1} = 1.\n\\end{aligned}$$\n因此 $(a - b^{-1})^{-1} - a^{-1}$ 可逆，且 $((a - b^{-1})^{-1} - a^{-1})^{-1} = aba - a$。",
      "note": "注：此即环论中的华罗庚恒等式（Hua's identity），证明时注意一般环乘法不满足交换律。"
    },
    {
      "id": "tbex_ch10_23",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.5 习题选解 例10.50（P294）",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "布尔环",
        "交换环",
        "幂等元"
      ],
      "question": "环 $R$ 称为布尔环，如果 $R$ 中任一元素都是幂等的，即 $\\forall a \\in R, \\; a^2 = a$。试证：\n(1) $\\forall a \\in R, \\; a + a = 0$；\n(2) 布尔环是交换环；\n(3) 找出一个布尔环的例子。",
      "answer": "【证明】\n(1) 对任意 $a \\in R$，因为 $a + a \\in R$，由幂等性及分配律有\n$$a + a = (a + a)^2 = a^2 + a^2 + a^2 + a^2 = a + a + a + a,$$\n由环的加法消去律，两边消去 $a + a$ 即得 $a + a = 0$（从而 $-a = a$）。\n\n(2) 对任意 $a, b \\in R$，由幂等性有\n$$a + b = (a + b)^2 = a^2 + ab + ba + b^2 = a + ab + ba + b,$$\n两边消去 $a + b$ 得 $ab + ba = 0$。结合 (1) 知 $ab + ab = 0$，即 $ba = -ab = ab$。因此布尔环 $R$ 是交换环。\n\n(3) 设 $A$ 是一个集合，$2^A$ 是其幂集。在 $2^A$ 中以对称差 $\\triangle$ 为加法运算，集合交运算 $\\cap$ 为乘法运算，则 $(2^A, \\triangle, \\cap)$ 满足 $\\forall X \\in 2^A, \\; X \\cap X = X$，是一个布尔环。",
      "note": ""
    },
    {
      "id": "tbex_ch10_24",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.5 习题选解 例10.51（P294）",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "格",
        "偏序关系",
        "下确界"
      ],
      "question": "设 $(L, \\le)$ 是一个格，$a$ 和 $b$ 是 $L$ 中的两个不同元素。试证：$a \\land b < a$ 且 $a \\land b < b$ 的充分必要条件是 $a \\le b$ 且 $b \\le a$ 均不成立。",
      "answer": "【证明】\n**必要性（$\\Rightarrow$）**：若 $a \\le b$ 成立，则 $a \\land b = a$，与 $a \\land b < a$ 矛盾；若 $b \\le a$ 成立，则 $a \\land b = b$，与 $a \\land b < b$ 矛盾。因此 $a \\le b$ 且 $b \\le a$ 均不成立。\n\n**充分性（$\\Leftarrow$）**：设 $a \\le b$ 且 $b \\le a$ 均不成立。\n因为 $a \\land b \\le a$ 且 $a \\land b \\le b$，若 $a \\land b = a$ 则有 $a \\le b$，矛盾，故 $a \\land b \\neq a$，从而 $a \\land b < a$；同理若 $a \\land b = b$ 则有 $b \\le a$，矛盾，故 $a \\land b \\neq b$，从而 $a \\land b < b$。",
      "note": ""
    },
    {
      "id": "tbex_ch10_25",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.5 习题选解 例10.52（P294）",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "格",
        "最小元素",
        "无穷递减链"
      ],
      "question": "假设格 $(L, \\le)$ 中不存在最小元素 $0$。试证：$L$ 中存在严格递减的无穷序列 $x_0 > x_1 > x_2 > \\cdots > x_n > \\cdots$。",
      "answer": "【证明】采用反证法。假设 $L$ 中不存在严格递减的无穷序列。因为 $L$ 无最小元，故 $L \\neq \\varnothing$（若要严谨，空集无最小元，这里默认格 $L$ 非空），任取 $x_0 \\in L$，则以 $x_0$ 开头的严格递减序列必是有穷序列。\n设以 $x_0$ 开头的某个极大有穷严格递减序列是 $x_0 > x_1 > x_2 > \\cdots > x_n$，即不存在 $a \\in L$ 使得 $a < x_n$。\n于是对任意 $b \\in L$，考虑 $b \\land x_n \\in L$：必有 $b \\land x_n \\le x_n$，而由假设不存在比 $x_n$ 严格小的元素，故 $b \\land x_n \\not< x_n$，所以 $b \\land x_n = x_n$，从而 $x_n \\le b$。\n这说明 $x_n$ 是 $L$ 的最小元素，与 $L$ 中不存在最小元素 $0$ 矛盾！故 $L$ 中必存在严格递减的无穷序列 $x_0 > x_1 > x_2 > \\cdots > x_n > \\cdots$。",
      "note": "推论：任意有限格必定是有界格（既有最小元 $0$ 也有最大元 $1$）。"
    },
    {
      "id": "tbex_ch10_26",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_example",
      "source_detail": "《离散数学基础教程》第10章 10.5 习题选解 例10.53（P294-295）",
      "q_type": "证明题",
      "importance": 1,
      "tags": [
        "分配格",
        "中位数恒等式"
      ],
      "question": "证明：格 $(L, \\land, \\lor)$ 是分配格的充分必要条件是 $\\forall a, b, c \\in L$，有 $(a \\land b) \\lor (b \\land c) \\lor (c \\land a) = (a \\lor b) \\land (b \\lor c) \\land (c \\lor a)$。",
      "answer": "【证明】\n**必要性（$\\Rightarrow$）**：设 $(L, \\land, \\lor)$ 是分配格，利用分配律与吸收律计算右边：\n$$\\begin{aligned}\n(a \\land b) \\lor (b \\land c) \\lor (c \\land a) &= (a \\land b) \\lor (c \\land (b \\lor a)) \\\\\n&= ((a \\land b) \\lor c) \\land ((a \\land b) \\lor (b \\lor a)) \\\\\n&= ((a \\lor c) \\land (b \\lor c)) \\land (b \\lor a) \\\\\n&= (a \\lor b) \\land (b \\lor c) \\land (c \\lor a).\n\\end{aligned}$$\n\n**充分性（$\\Leftarrow$）**：设对任意 $a, b, c \\in L$ 均有 $(a \\land b) \\lor (b \\land c) \\lor (c \\land a) = (a \\lor b) \\land (b \\lor c) \\land (c \\lor a)$。由格的分配律对称性，只需证明 $a \\lor (b \\land c) = (a \\lor b) \\land (a \\lor c)$（或证 $a \\land (b \\lor c) = (a \\land b) \\lor (a \\land c)$）。\n首先利用已知条件及吸收律：令 $a' = (a \\lor b) \\land (a \\lor c), \\; b' = b \\lor c, \\; c' = a$，注意到 $a \\le a'$ 且 $a' \\le a \\lor b$，由已知条件有\n$$\\begin{aligned}\n(a' \\land b') \\lor (b' \\land c') \\lor (c' \\land a') &= (((a \\lor b) \\land (a \\lor c)) \\land (b \\lor c)) \\lor ((b \\lor c) \\land a) \\lor (a \\land ((a \\lor b) \\land (a \\lor c))) \\\\\n&= ((a \\lor b) \\land (a \\lor c) \\land (b \\lor c)) \\lor ((b \\lor c) \\land a) \\lor a \\\\\n&= ((a \\lor b) \\land (a \\lor c) \\land (b \\lor c)) \\lor a \\\\\n&= ((a \\land b) \\lor (b \\land c) \\lor (c \\land a)) \\lor a \\\\\n&= (a \\lor (a \\land b) \\lor (a \\land c)) \\lor (b \\land c) \\\\\n&= a \\lor (b \\land c).\n\\end{aligned}$$\n另一方面，由已知恒等式，上式左端亦等于\n$$\\begin{aligned}\n(a' \\lor b') \\land (b' \\lor c') \\land (c' \\lor a') &= (((a \\lor b) \\land (a \\lor c)) \\lor (b \\lor c)) \\land ((b \\lor c) \\lor a) \\land (a \\lor ((a \\lor b) \\land (a \\lor c))) \\\\\n&= (((a \\lor b) \\land (a \\lor c)) \\lor (b \\lor c)) \\land (a \\lor b \\lor c) \\land ((a \\lor b) \\land (a \\lor c)) \\\\\n&= (a \\lor b) \\land (a \\lor c),\n\\end{aligned}$$\n（最后一步因 $(a \\lor b) \\land (a \\lor c) \\le ((a \\lor b) \\land (a \\lor c)) \\lor (b \\lor c)$ 且 $(a \\lor b) \\land (a \\lor c) \\le a \\lor b \\lor c$，故三者之交即为 $(a \\lor b) \\land (a \\lor c)$）。\n因此 $\\forall a, b, c \\in L$，有 $a \\lor (b \\land c) = (a \\lor b) \\land (a \\lor c)$，故 $(L, \\land, \\lor)$ 是分配格。",
      "note": "原书 P294 末尾充分性推导的最后两行跨至 P295（超出切片范围），此处已按原书同一换元思路补全最后两步吸收化简。"
    },
    {
      "id": "tb_ch10_01",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第10章习题第1题",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "半群",
        "左单位元",
        "构造"
      ],
      "question": "构造一个恰有 $n$ 个左单位元的半群。",
      "answer": "对 $n \\ge 1$，取一个 $n$ 元集 $S$，定义 $x \\circ y = y$（右零半群）。两种加括号方式都得到最右的元素：$(x \\circ y) \\circ z = y \\circ z = z = x \\circ (y \\circ z)$，故运算结合。每个元素 $e \\in S$ 都满足 $e \\circ y = y$，所以全体 $n$ 个元素都是左单位元。\n\n如果也允许 $n = 0$，取至少两元素的集合并定义 $x \\circ y = x$（左零半群），此时运算仍结合，但对任意 $e$ 取 $y \\ne e$ 有 $e \\circ y = e \\ne y$，没有左单位元。",
      "note": ""
    },
    {
      "id": "tb_ch10_02",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第10章习题第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "有限半群",
        "幂等元",
        "抽屉原理"
      ],
      "question": "证明有限半群中存在幂等元，即存在 $a$ 使 $a \\circ a = a$。",
      "answer": "固定一个元素 $x$。因半群有限，正整数次幂必有重复 $x^i = x^j$（$i < j$）。设 $d = j - i$，则从指数 $i$ 开始，每增加 $d$ 次幂值不变。取一个至少为 $i$ 的 $d$ 的正倍数 $m$，有 $x^{2m} = x^m$。因此 $a = x^m$ 是幂等元。",
      "note": "该结论是判定有限结构能否构成半群的重要工具（见第6题）。"
    },
    {
      "id": "tb_ch10_03",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第10章习题第3题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "半群",
        "左消去元",
        "结合律"
      ],
      "question": "在半群 $(S, \\circ)$ 中，若 $a \\circ x = a \\circ y$ 总能推出 $x = y$，称 $a$ 是左消去元。证明两个左消去元 $a, b$ 的积也是左消去元。",
      "answer": "若 $(a \\circ b) \\circ x = (a \\circ b) \\circ y$，先用结合律改写成 $a \\circ (b \\circ x) = a \\circ (b \\circ y)$，消去 $a$ 得 $b \\circ x = b \\circ y$，再消去 $b$ 得 $x = y$。因此 $a \\circ b$ 是左消去元。",
      "note": ""
    },
    {
      "id": "tb_ch10_04",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第10章习题第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "交换幺半群",
        "幂等元",
        "子幺半群"
      ],
      "question": "证明交换幺半群 $(M, \\circ, e)$ 的所有幂等元组成一个子幺半群。",
      "answer": "单位元 $e$ 满足 $e \\circ e = e$，故幂等元集非空且含单位元。若 $a, b$ 均幂等，由交换律和结合律得 $(a \\circ b)^2 = a^2 \\circ b^2 = a \\circ b$，故对运算封闭。结合律和单位元由原来的幺半群继承。即使按“半群”理解，只要把结论改为幂等元集在非空时构成子半群，封闭性的证明也一样。",
      "note": ""
    },
    {
      "id": "tb_ch10_05",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第10章习题第5题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "同态",
        "映射合成",
        "代数系统"
      ],
      "question": "证明两个可合成的同态的合成仍是同态。",
      "answer": "设 $f: S \\to T$、$g: T \\to U$ 都保持对应的运算。则对任意 $x, y \\in S$，$(g \\circ f)(xy) = g(f(xy)) = g(f(x)f(y)) = g(f(x))g(f(y)) = ((g \\circ f)(x))((g \\circ f)(y))$。若同态的定义还要求保持单位元，合成也把单位元经两步送到单位元。",
      "note": ""
    },
    {
      "id": "tb_ch10_06",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "textbook_exercise",
      "source_detail": "《离散数学基础教程》第10章习题第6题",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "半群",
        "幂等元",
        "反证法"
      ],
      "question": "设 $S = \\{a, b, c\\}$，要求二元运算满足 $a \\circ a = b$，$b \\circ b = c$，$c \\circ c = a$。能否补全运算使 $S$ 成为半群？",
      "answer": "不能。三条规定使每个元素的平方都不同于自身，所以运算表无论怎样补全都没有幂等元。若运算结合，有限半群必有幂等元（第 2 题），矛盾。",
      "note": ""
    },
    {
      "id": "ppt_ch10_01",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第10章PPT 例10.4-10.6（第15页）",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "半群",
        "左单位元",
        "矩阵乘法",
        "模n加法"
      ],
      "question": "说明下列代数系统分别具有何种半群及单位元性质：\n1)（例10.4）$(Z_n,\\oplus)$，其中 $n$ 为正整数，$Z_n=\\{[0],[1],\\dots,[n-1]\\}$ 为整数集上模 $n$ 同余关系的等价类之集，$[i]\\oplus[j]=[i+j]$；\n2)（例10.5）全体偶数之集 $E$ 与通常的乘法 $\\times$ 构成的代数系 $(E,\\times)$；\n3)（例10.6）$S=\\left\\{\\begin{bmatrix} a & b \\\\ 0 & 0 \\end{bmatrix} \\,\\middle|\\, a,b\\in N\\right\\}$（$N$ 含 $1$）对矩阵乘法构成的代数系。",
      "answer": "1) $(Z_n,\\oplus)$ 构成一个 $n$ 阶有限可交换半群（且是含单位元 $[0]$ 的有限可交换幺半群，实际上也是阿贝尔群），因为模 $n$ 加法满足封闭性、结合律和交换律。\n2) 两个偶数的乘积仍为偶数，且乘法满足结合律与交换律，故 $(E,\\times)$ 是一个可交换半群；由于整数乘法单位元 $1\\notin E$，该半群无单位元。\n3) 对任意 $\\begin{bmatrix} a_1 & b_1 \\\\ 0 & 0 \\end{bmatrix}, \\begin{bmatrix} a_2 & b_2 \\\\ 0 & 0 \\end{bmatrix}\\in S$，其乘积为 $\\begin{bmatrix} a_1a_2 & a_1b_2 \\\\ 0 & 0 \\end{bmatrix}\\in S$，且矩阵乘法满足结合律但不满足交换律，故 $S$ 构成一个不可交换半群。对任意 $d\\in N$，矩阵 $\\begin{bmatrix} 1 & d \\\\ 0 & 0 \\end{bmatrix}$ 满足 $\\begin{bmatrix} 1 & d \\\\ 0 & 0 \\end{bmatrix}\\begin{bmatrix} a & b \\\\ 0 & 0 \\end{bmatrix}=\\begin{bmatrix} a & b \\\\ 0 & 0 \\end{bmatrix}$，故 $S$ 有无穷多个左单位元；因为半群中若既有左单位元又有右单位元则单位元必唯一，故 $S$ 没有右单位元。",
      "note": ""
    },
    {
      "id": "ppt_ch10_02",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第10章完整PPT 10.1.1思考题（第16页）",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "半群",
        "左单位元",
        "右单位元"
      ],
      "question": "如果半群 $(S,\\circ)$ 有两个不同的右单位元，问：该半群有多少个左单位元？请证明你的结论。",
      "answer": "【参考解答】该半群有 $0$ 个左单位元（即没有左单位元）。\n证明：设 $e_{r1}, e_{r2}\\in S$ 是 $(S,\\circ)$ 的两个不同的右单位元（$e_{r1}\\neq e_{r2}$）。若存在左单位元 $e_l\\in S$，则由左、右单位元的定义有\n$$e_l = e_l \\circ e_{r1} = e_{r1}, \\qquad e_l = e_l \\circ e_{r2} = e_{r2},$$\n从而 $e_{r1} = e_l = e_{r2}$，与 $e_{r1}\\neq e_{r2}$ 矛盾。故该半群不存在左单位元。",
      "note": ""
    },
    {
      "id": "ppt_ch10_03",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第10章完整PPT 10.1.1思考题（第21页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "半群",
        "结合律",
        "反证法"
      ],
      "question": "设 $S=\\{a,b,c\\}$（$a,b,c$ 互不相同），$\\circ$ 是 $S$ 上的二元运算，且满足 $a\\circ a=b$，$b\\circ b=c$，$c\\circ c=a$。问：$(S,\\circ)$ 能否构成一个半群？请证明。",
      "answer": "【参考解答】不能构成半群。\n反证法。假设 $(S,\\circ)$ 是一个半群，则运算 $\\circ$ 满足结合律。\n首先注意到：\n$$b\\circ a = (a\\circ a)\\circ a = a\\circ (a\\circ a) = a\\circ b,$$\n同理可得 $c\\circ b = b\\circ c$，$a\\circ c = c\\circ a$。\n考察 $a\\circ b \\in S$ 的可能取值：\n1) 若 $a\\circ b = a$：则 $b\\circ a = a\\circ b = a$，于是\n$$c = b\\circ b = b\\circ (a\\circ a) = (b\\circ a)\\circ a = a\\circ a = b,$$\n与 $b\\neq c$ 矛盾。\n2) 若 $a\\circ b = b$：则 $c = b\\circ b = (a\\circ b)\\circ b = a\\circ (b\\circ b) = a\\circ c$，从而 $a\\circ c = c$，进而\n$$a = c\\circ c = (a\\circ c)\\circ c = a\\circ (c\\circ c) = a\\circ a = b,$$\n与 $a\\neq b$ 矛盾。\n3) 若 $a\\circ b = c$：则 $a\\circ c = a\\circ (a\\circ b) = (a\\circ a)\\circ b = b\\circ b = c$，故 $c\\circ a = a\\circ c = c$，进而\n$$b = a\\circ a = (c\\circ c)\\circ a = c\\circ (c\\circ a) = c\\circ c = a,$$\n与 $a\\neq b$ 矛盾。\n三种情况均导出矛盾，故 $(S,\\circ)$ 不能构成半群。",
      "note": "经典结合律反证题，关键在于先由结合律推出 $a\\circ b=b\\circ a$、$a\\circ c=c\\circ a$ 等局部交换性。"
    },
    {
      "id": "ppt_ch10_04",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第10章PPT 例10.11及10.1.2思考题（第31-32页）",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "循环半群",
        "循环幺半群",
        "生成元"
      ],
      "question": "1) 举例说明循环半群（例10.11）：分析 $(N,+)$ 与 $(Z_n,\\oplus)$ 的生成元及单位元情况；\n2) 循环（幺）半群中的生成元是否唯一？请结合例子 $M=(a)=\\{e,a,a^2,a^3,a^4\\}$（其中 $a^5=e$）加以说明。",
      "answer": "【参考解答】\n1) 在正整数加法半群 $(N^+,+)$（部分教材自然数集 $N$ 不含 $0$）中，任意元素 $k$ 均可由 $1$ 连续相加得到，故 $(N^+,+)$ 是由 $1$ 生成的循环半群，且无单位元；在模 $n$ 加法群 $(Z_n,\\oplus)$ 中，任意元素 $[k]$ 均可由 $[1]$ 连续相加得到，故其为由 $[1]$ 生成的循环幺半群（也是 $n$ 阶循环群）。\n2) 循环（幺）半群的生成元不一定唯一。\n- 反例：在 $M=(a)=\\{e,a,a^2,a^3,a^4\\}$（$a^5=e$）中，除 $a$ 外，$a^2, a^3, a^4$ 也均为 $M$ 的生成元。例如 $(a^2)=\\{(a^2)^1=a^2, (a^2)^2=a^4, (a^2)^3=a, (a^2)^4=a^3, (a^2)^5=e\\}=M$。一般地，在 $n$ 阶循环群（幺半群）$(a)$ 中，所有与 $n$ 互素的正整数幂 $a^k$（$\\gcd(k,n)=1$）均为生成元。\n- 特例：而在无限循环半群 $(N^+,+)$ 中，由于 $1$ 不能表示为其他大于 $1$ 的自然数之和，其生成元是唯一的（只有 $1$）。",
      "note": ""
    },
    {
      "id": "ppt_ch10_05",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第10章PPT 例10.12、例10.13（第36-37页）",
      "q_type": "计算题",
      "importance": 2,
      "tags": [
        "幺半群",
        "置换",
        "模4加法",
        "同构"
      ],
      "question": "设 $X=\\{1,2,3,4\\}$，置换 $f:X\\to X$ 为 $f=(1234)$，令 $F=\\{f^0,f^1,f^2,f^3\\}$；又设 $Z_4=\\{[0],[1],[2],[3]\\}$ 为模 $4$ 同余等价类之集，运算 $[i]\\oplus[j]=[i+j]$。试写出 $(F,\\circ)$ 与 $(Z_4,\\oplus)$ 的运算表，并判断它们是否同构。",
      "answer": "1) $(F,\\circ)$ 是可交换幺半群（且是 $4$ 阶循环群），单位元为 $f^0$，其运算表为：\n- $f^0\\circ f^k = f^k\\circ f^0 = f^k$（$k=0,1,2,3$）；\n- $f^i\\circ f^j = f^{(i+j)\\bmod 4}$（具体：$f^1\\circ f^1=f^2, f^1\\circ f^2=f^3, f^1\\circ f^3=f^0, f^2\\circ f^2=f^0, f^2\\circ f^3=f^1, f^3\\circ f^3=f^2$）。\n2) $(Z_4,\\oplus)$ 是可交换幺半群，单位元为 $[0]$，运算满足 $[i]\\oplus[j]=[(i+j)\\bmod 4]$。\n3) 两者同构：定义映射 $\\varphi: F\\to Z_4$ 为 $\\varphi(f^k)=[k]$（$k=0,1,2,3$）。显然 $\\varphi$ 是双射，且对任意 $f^i,f^j\\in F$，有\n$$\\varphi(f^i\\circ f^j)=\\varphi(f^{(i+j)\\bmod 4})=[(i+j)\\bmod 4]=[i]\\oplus[j]=\\varphi(f^i)\\oplus\\varphi(f^j),$$\n同时 $\\varphi(f^0)=[0]$。故 $(F,\\circ)\\cong (Z_4,\\oplus)$。",
      "note": ""
    },
    {
      "id": "ppt_ch10_06",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第10章PPT 定义10.12证明（第38页）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "变换半群",
        "封闭性",
        "映射合成"
      ],
      "question": "设 $(S,*)$ 为半群，对 $\\forall a\\in S$，定义 $S$ 上的左变换 $\\rho_a: S\\to S$ 为 $\\rho_a(x)=a*x$（$\\forall x\\in S$）。令 $L(S)=\\{\\rho_a \\mid a\\in S\\}$，试证明：$L(S)$ 对映射的合成运算 $\\circ$ 形成一个半群 $(L(S),\\circ)$。",
      "answer": "【参考解答】映射的合成运算 $\\circ$ 天然满足结合律，且 $L(S)$ 非空（因 $S$ 非空），故只需证明合成运算 $\\circ$ 在 $L(S)$ 上是封闭的。\n任取 $\\rho_a, \\rho_b \\in L(S)$（其中 $a,b\\in S$），对任意 $x\\in S$，由半群 $(S,*)$ 中运算 $*$ 的结合律，有\n$$(\\rho_a \\circ \\rho_b)(x) = \\rho_a(\\rho_b(x)) = a*(b*x) = (a*b)*x = \\rho_{a*b}(x).$$\n因为 $a*b\\in S$，所以 $\\rho_a \\circ \\rho_b = \\rho_{a*b} \\in L(S)$，满足封闭性。\n综上，$(L(S),\\circ)$ 是一个半群（称为 $S$ 的变换半群）。",
      "note": "这是证明半群与幺半群 Cayley 定理的第一步。"
    },
    {
      "id": "ppt_ch10_07",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第10章完整PPT 例10.19（第61页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "交换群",
        "自同构",
        "逆元"
      ],
      "question": "设 $(G,\\circ)$ 是一个交换群，令 $\\varphi: G\\to G$ 定义为 $\\forall a\\in G, \\varphi(a)=a^{-1}$，试证明：$\\varphi$ 是 $G$ 的一个自同构。",
      "answer": "【参考解答】验证 $\\varphi$ 是从 $G$ 到 $G$ 的双射且保持运算：\n1) 单射性：对任意 $a,b\\in G$，若 $\\varphi(a)=\\varphi(b)$，则 $a^{-1}=b^{-1}$，两边同取逆元得 $a=(a^{-1})^{-1}=(b^{-1})^{-1}=b$，故 $\\varphi$ 是单射。\n2) 满射性：对任意 $y\\in G$，取 $x=y^{-1}\\in G$，则 $\\varphi(x)=(y^{-1})^{-1}=y$，故 $\\varphi$ 是满射。从而 $\\varphi$ 是双射。\n3) 保持运算（同态性）：对任意 $a,b\\in G$，因为 $G$ 是交换群，所以\n$$\\varphi(a\\circ b) = (a\\circ b)^{-1} = b^{-1}\\circ a^{-1} = a^{-1}\\circ b^{-1} = \\varphi(a)\\circ \\varphi(b).$$\n综上，$\\varphi$ 是群 $G$ 的一个自同构。",
      "note": "真题高频变形：反过来，若群 $G$ 中映射 $\\varphi(a)=a^{-1}$ 是自同构（或同态），也能推出 $G$ 必是交换群。"
    },
    {
      "id": "ppt_ch10_08",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第10章完整PPT 例10.20（第67页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "Lagrange定理",
        "素数阶群",
        "交换群",
        "元素的阶"
      ],
      "question": "证明：阶小于或等于 $5$ 的群都是交换群。",
      "answer": "【参考解答】设群 $G$ 的阶 $|G|=n \\le 5$，按 $n$ 的取值分类讨论：\n1) $n=1$：$G=\\{e\\}$ 仅含单位元，显然是交换群。\n2) $n=2, 3, 5$：由于 $2,3,5$ 均为素数，由 Lagrange 定理的推论（素数阶群必是循环群）可知 $G$ 是循环群，而任何循环群都是交换群。\n3) $n=4$：\n- 若 $G$ 中存在 $4$ 阶元素，则 $G$ 是由该元素生成的 $4$ 阶循环群，从而是交换群。\n- 若 $G$ 中不含 $4$ 阶元素，由 Lagrange 定理（有限群中元素阶整除群的阶），$G$ 中每个非单位元的阶只能是 $2$，即对 $\\forall x\\in G$ 均有 $x^2=e$（亦即 $x=x^{-1}$）。于是对任意 $a,b\\in G$，有\n$$a\\circ b = (a\\circ b)^{-1} = b^{-1}\\circ a^{-1} = b\\circ a,$$\n故 $G$ 也是交换群（即 Klein 四元群 $K_4$）。\n综上所述，阶小于或等于 $5$ 的群均为交换群。",
      "note": "极高频真题原型。当群阶为 $6$ 时，对称群 $S_3$ 为最小非交换群。"
    },
    {
      "id": "ppt_ch10_09",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第10章完整PPT 例10.21（第70页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "换位子群",
        "正规子群",
        "共轭"
      ],
      "question": "设 $G$ 是一个群，$H$ 是 $G$ 的换位子群（即由 $G$ 中所有形如 $a\\circ b\\circ a^{-1}\\circ b^{-1}$ 的换位子构成的集合所生成的子群）。试证明：$H$ 是 $G$ 的正规子群。",
      "answer": "【参考解答】根据正规子群的等价判定定理，只需证明对任意 $g\\in G$ 与任意 $h\\in H$，均有 $ghg^{-1}\\in H$。\n首先，对任意换位子 $c = aba^{-1}b^{-1}$（$a,b\\in G$）及任意 $g\\in G$，直接计算可得\n$$gcg^{-1} = (gag^{-1})(gbg^{-1})(ga^{-1}g^{-1})(gb^{-1}g^{-1}) = (gag^{-1})(gbg^{-1})(gag^{-1})^{-1}(gbg^{-1})^{-1},$$\n这仍是 $G$ 中元素 $gag^{-1}$ 与 $gbg^{-1}$ 的换位子，因此 $gcg^{-1}\\in H$。\n其次，由于任一换位子的逆元 $(aba^{-1}b^{-1})^{-1} = bab^{-1}a^{-1}$ 仍是换位子，由换位子集合生成的子群 $H$ 中的任意元素 $h$ 均可表示为若干换位子的有限乘积，即 $h = c_1 c_2 \\cdots c_k$（每个 $c_i$ 为换位子）。于是\n$$ghg^{-1} = (gc_1g^{-1})(gc_2g^{-1})\\cdots(gc_kg^{-1}).$$\n因为每个因子 $gc_ig^{-1}\\in H$ 且 $H$ 是子群（对乘法封闭），故 $ghg^{-1}\\in H$。\n综上，$H$ 是 $G$ 的正规子群。",
      "note": ""
    },
    {
      "id": "ppt_ch10_10",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第10章完整PPT 例10.22（第78页）",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "群的直积",
        "群同构",
        "向量加法群"
      ],
      "question": "证明：实数加群 $(R,+)$ 的直积 $(R\\times R, \\otimes)$ 同构于平面上向量的加法群 $(V, +)$。",
      "answer": "【参考解答】在平面上取定一个直角坐标系（原点 $O$ 及正交基 $\\vec{i},\\vec{j}$），则平面上任意向量 $\\vec{v}\\in V$ 均可唯一表示为 $\\vec{v} = x\\vec{i} + y\\vec{j}$（$(x,y)\\in R\\times R$）。\n定义映射 $\\varphi: R\\times R \\to V$ 为 $\\varphi(x,y) = x\\vec{i} + y\\vec{j}$。\n1) 双射性：平面向量与有序实数对（坐标）一一对应，故 $\\varphi$ 是双射。\n2) 同态性：对任意 $(x_1,y_1),(x_2,y_2)\\in R\\times R$，有\n$$\\varphi\\bigl((x_1,y_1)\\otimes (x_2,y_2)\\bigr) = \\varphi(x_1+x_2, y_1+y_2) = (x_1+x_2)\\vec{i} + (y_1+y_2)\\vec{j} = (x_1\\vec{i}+y_1\\vec{j}) + (x_2\\vec{i}+y_2\\vec{j}) = \\varphi(x_1,y_1)+\\varphi(x_2,y_2).$$\n因此，$(R\\times R,\\otimes)\\cong (V,+)$。",
      "note": ""
    },
    {
      "id": "ppt_ch10_11",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第10章PPT 10.4习题选解第1题（P296第1题，第86页）",
      "q_type": "构造题",
      "importance": 3,
      "tags": [
        "半群",
        "左单位元",
        "模n剩余类",
        "矩阵构造"
      ],
      "question": "找一个半群，使得它恰有 $n$ 个左单位元。",
      "answer": "取模 $n$ 剩余类环 $Z_n=\\{[0],[1],\\dots,[n-1]\\}$，构造二阶矩阵集合\n$$S = \\left\\{ \\begin{pmatrix} a & b \\\\ 0 & 0 \\end{pmatrix} \\,\\middle|\\, a,b\\in Z_n \\right\\},$$\n运算为矩阵乘法（元素按模 $n$ 算术进行）。\n1) 半群验证：对任意 $A=\\begin{pmatrix} a_1 & b_1 \\\\ 0 & 0 \\end{pmatrix}, B=\\begin{pmatrix} a_2 & b_2 \\\\ 0 & 0 \\end{pmatrix}\\in S$，有 $AB=\\begin{pmatrix} a_1a_2 & a_1b_2 \\\\ 0 & 0 \\end{pmatrix}\\in S$，运算封闭且满足结合律，故 $(S,\\cdot)$ 是半群。\n2) 左单位元个数：矩阵 $E=\\begin{pmatrix} a & b \\\\ 0 & 0 \\end{pmatrix}$ 是左单位元当且仅当对所有 $\\begin{pmatrix} x & y \\\\ 0 & 0 \\end{pmatrix}\\in S$ 均有 $\\begin{pmatrix} ax & ay \\\\ 0 & 0 \\end{pmatrix}=\\begin{pmatrix} x & y \\\\ 0 & 0 \\end{pmatrix}$，取 $x=[1],y=[0]$ 即得 $a=[1]$；而当 $a=[1]$ 时，对任意 $b\\in Z_n$ 该等式均成立。由于 $b\\in Z_n$ 共有 $n$ 种取值，因此 $S$ 恰有 $n$ 个左单位元，即 $\\begin{pmatrix} [1] & b \\\\ 0 & 0 \\end{pmatrix}$（$b\\in Z_n$）。",
      "note": "也可直接构造集合 $S=\\{e_1,\\dots,e_n\\}$ 并定义左投影乘法 $x\\circ y = y$（每个元素都是左单位元），但在考试中写出教材与PPT所给的 $Z_n$ 上矩阵半群最为标准。"
    },
    {
      "id": "ppt_ch10_12",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第10章PPT 10.4习题选解第2题（P296第2题，第86页）",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "有限半群",
        "幂等元",
        "抽屉原理"
      ],
      "question": "证明：在任意有限半群 $(S,\\circ)$ 中，必有一个元素 $a\\in S$ 使得 $a\\circ a=a$。",
      "answer": "【参考解答】在有限半群 $(S,\\circ)$ 中任取一元素 $b\\in S$，考虑由 $b$ 的正整数次幂构成的序列 $b, b^2, b^3, \\dots$。\n由于 $S$ 为有限集，由抽屉原理，序列中必有重复元素，即存在正整数 $i$ 与 $k$（$k\\ge 1$）使得\n$$b^i = b^{i+k}.$$\n两边连续右乘 $b^k$，可知对任意正整数 $r\\ge 1$ 均有 $b^i = b^{i+rk}$；进而对任意整数 $m\\ge i$，将 $m=i+(m-i)$ 写作两侧同乘 $b^{m-i}$，可得\n$$b^m = b^{m+rk} \\quad (\\forall m\\ge i, \\forall r\\ge 1).$$\n取正整数 $r$ 充分大使得 $rk \\ge i$（例如直接取 $r=i$），并令 $a = b^{rk}\\in S$。此时 $m=rk\\ge i$，代入上式得\n$$a = b^{rk} = b^{rk+rk} = b^{rk}\\circ b^{rk} = a\\circ a.$$\n因此，有限半群 $S$ 中必存在幂等元 $a$ 满足 $a\\circ a=a$。",
      "note": "非常经典的离散数学真题，核心是利用 $b^i=b^{i+rk}$ 取 $rk\\ge i$ 来论证 $b^{rk}=b^{rk}b^{rk}$。"
    },
    {
      "id": "ppt_ch10_13",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "ppt_example",
      "source_detail": "26秋姜守旭第10章PPT 10.4习题选解第3题（第86页）",
      "q_type": "简答题",
      "importance": 3,
      "tags": [
        "商半群",
        "同余关系",
        "等价关系",
        "良定义"
      ],
      "question": "设 $(S,\\circ)$ 是一个半群，$\\cong$ 是 $S$ 上的一个等价关系。在商集 $S/\\cong$ 上定义 $[a]\\cdot[b]=[a\\circ b]$，$[a]\\cdot[b]\\in S/\\cong$。问：$\\cdot$ 是 $S/\\cong$ 上的二元代数运算吗？并说明理由。",
      "answer": "一般情况下**不是**；当且仅当等价关系 $\\cong$ 是 $(S,\\circ)$ 上的**同余关系**（即对乘法可乘的等价关系：若 $a\\cong a'$ 且 $b\\cong b'$，则 $a\\circ b \\cong a'\\circ b'$）时，$\\cdot$ 才是 $S/\\cong$ 上的二元代数运算。\n理由：对于商集上的运算定义 $[a]\\cdot[b]=[a\\circ b]$，必须检验运算结果的唯一性（即与等价类代表元的选取无关）：若 $[a]=[a']$ 且 $[b]=[b']$（即 $a\\cong a'$ 且 $b\\cong b'$），需保证 $[a\\circ b]=[a'\\circ b']$，这等价于要求 $a\\circ b \\cong a'\\circ b'$，即 $\\cong$ 为同余关系。若 $\\cong$ 只是一般等价关系而不满足同余性，则取不同代表元可能得到不同的等价类，从而不构成良定义的二元运算。",
      "note": ""
    },
    {
      "id": "old_2021alg_01",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2021秋哈工大《近世代数》期末试题 第2题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "幺半群",
        "左逆元",
        "右逆元",
        "唯一性"
      ],
      "question": "幺半群 $S$ 有一个元素 $a$，$a$ 同时有左逆元 $a_l$ 和右逆元 $a_r$，证明 $a_l = a_r$。",
      "answer": "【参考解答】\n设幺半群 $(S, \\circ)$ 的单位元为 $e$。由已知有 $a_l \\circ a = e$ 且 $a \\circ a_r = e$。利用半群的结合律与单位元性质，得：\n$$a_l = a_l \\circ e = a_l \\circ (a \\circ a_r) = (a_l \\circ a) \\circ a_r = e \\circ a_r = a_r.$$\n故 $a_l = a_r$。（由此亦可推知在幺半群中，若元素既有左逆元又有右逆元，则其逆元唯一。）",
      "note": ""
    },
    {
      "id": "old_2021alg_02",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2021秋哈工大《近世代数》期末试题 第3题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "半群",
        "幂指数律",
        "数学归纳法"
      ],
      "question": "半群 $(S, \\circ)$ 有一个元素 $a$，对正整数 $m, n \\in \\mathbb{Z}^+$，求证：$a^{m+n} = a^m \\circ a^n$。",
      "answer": "【参考解答】\n回顾半群中正整数次幂的递归定义：$a^1 = a$，$a^{k+1} = a^k \\circ a$（$k \\ge 1$）。固定 $m \\in \\mathbb{Z}^+$，对 $n \\in \\mathbb{Z}^+$ 施数学归纳法：\n1. **归纳基础**（$n = 1$）：由幂的递归定义直接有 $a^{m+1} = a^m \\circ a = a^m \\circ a^1$，命题成立。\n2. **归纳假设**：设当 $n = k$（$k \\ge 1$）时成立，即 $a^{m+k} = a^m \\circ a^k$。\n3. **归纳步骤**（$n = k + 1$）：由幂的递归定义及半群结合律，有\n   $$a^{m+(k+1)} = a^{(m+k)+1} = a^{m+k} \\circ a = (a^m \\circ a^k) \\circ a = a^m \\circ (a^k \\circ a) = a^m \\circ a^{k+1}.$$\n由数学归纳法，对一切 $m, n \\in \\mathbb{Z}^+$ 均有 $a^{m+n} = a^m \\circ a^n$。",
      "note": ""
    },
    {
      "id": "old_2021alg_03",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2021秋哈工大《近世代数》期末试题 第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "幺半群",
        "Cayley定理",
        "变换半群",
        "同构"
      ],
      "question": "叙述幺半群的 Cayley 定理，并证明之。",
      "answer": "【参考解答】\n**幺半群的 Cayley 定理**：任意一个幺半群 $(S, \\circ, e)$ 都同构于集合 $S$ 上某个由变换（映射）在映射合成运算下构成的幺半群（即变换幺半群 $T(S)$ 的某个子幺半群）。\n\n**证明**：\n对每个 $a \\in S$，定义 $S$ 上的左平移变换 $f_a: S \\to S$ 为 $f_a(x) = a \\circ x,\\ \\forall x \\in S$。令 $T = \\{f_a \\mid a \\in S\\}$，在 $T$ 上配备映射的复合运算 $*$（注意：$(f_a * f_b)(x) = f_a(f_b(x))$）。\n1. **封闭性与单位元**：对任意 $a, b, x \\in S$，\n   $$(f_a * f_b)(x) = f_a(f_b(x)) = a \\circ (b \\circ x) = (a \\circ b) \\circ x = f_{a \\circ b}(x),$$\n   故 $f_a * f_b = f_{a \\circ b} \\in T$，封闭且结合律天然成立。又 $f_e(x) = e \\circ x = x$ 为 $S$ 上的恒等变换 $I_S$，且 $f_e * f_a = f_{e \\circ a} = f_a = f_{a \\circ e} = f_a * f_e$，故 $(T, *, f_e)$ 是变换幺半群的子幺半群。\n2. **构造同构映射**：定义 $\\varphi: S \\to T$ 为 $\\varphi(a) = f_a$。\n   - **同态性**：$\\varphi(a \\circ b) = f_{a \\circ b} = f_a * f_b = \\varphi(a) * \\varphi(b)$。\n   - **满射性**：由 $T$ 的定义，对任意 $f_a \\in T$ 均有 $\\varphi(a) = f_a$，故为满射。\n   - **单射性**：若 $\\varphi(a) = \\varphi(b)$，即 $f_a = f_b$，则对单位元 $e \\in S$ 有 $f_a(e) = f_b(e)$，从而 $a = a \\circ e = b \\circ e = b$。\n综上，$\\varphi$ 是 $(S, \\circ, e)$ 到 $(T, *, f_e)$ 的同构映射，定理得证。",
      "note": "重点对比群的 Cayley 定理：群中 $f_a$ 不仅是变换而且是双射（置换），故群同构于置换群。"
    },
    {
      "id": "old_2021alg_04",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2021秋哈工大《近世代数》期末试题 第6题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "子群定义",
        "子群的交"
      ],
      "question": "叙述子群的定义，并证明两个子群的交仍然是子群。",
      "answer": "【参考解答】\n**子群的定义**：设 $(G, \\circ)$ 是一个群，$H$ 是 $G$ 的非空子集。如果 $H$ 关于 $G$ 中的运算 $\\circ$ 也构成一个群，则称 $(H, \\circ)$ 是 $(G, \\circ)$ 的子群，记作 $H \\le G$。\n\n**证明**：设 $H_1, H_2$ 均为群 $(G, \\circ)$ 的子群，令 $H = H_1 \\cap H_2$。\n1. **非空性**：因为 $H_1, H_2$ 是 $G$ 的子群，群的单位元 $e$ 必同时属于 $H_1$ 和 $H_2$（因为子群的单位元与原群单位元相同），故 $e \\in H_1 \\cap H_2 = H$，即 $H \\neq \\varnothing$。\n2. **对乘法与逆元封闭**（子群一步判定法）：任取 $a, b \\in H = H_1 \\cap H_2$，则 $a, b \\in H_1$ 且 $a, b \\in H_2$。\n   - 因为 $H_1$ 是子群，所以 $a \\circ b^{-1} \\in H_1$；\n   - 因为 $H_2$ 是子群，所以 $a \\circ b^{-1} \\in H_2$。\n   因此 $a \\circ b^{-1} \\in H_1 \\cap H_2 = H$。\n由子群判定定理，$H_1 \\cap H_2$ 仍然是 $G$ 的子群。（注：实际上任意多个子群的交仍是子群，但两个子群的并通常不是子群。）",
      "note": ""
    },
    {
      "id": "old_2021alg_05",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2021秋哈工大《近世代数》期末试题 第7题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "有限群",
        "元素的阶",
        "拉格朗日定理"
      ],
      "question": "证明：$6$ 阶群中必有 $3$ 阶元素。",
      "answer": "【参考解答】\n设 $G$ 是 $6$ 阶群，单位元为 $e$。由拉格朗日定理，任意 $x \\in G$ 的阶 $\\mathrm{ord}(x)$ 整除 $6$，故 $\\mathrm{ord}(x) \\in \\{1, 2, 3, 6\\}$。\n- **情况 1**：$G$ 中存在 $6$ 阶元素 $a$。则元素 $a^2$ 满足 $(a^2)^3 = a^6 = e$ 且 $a^2 \\neq e,\\ (a^2)^2 = a^4 \\neq e$，即 $\\mathrm{ord}(a^2) = 3$。\n- **情况 2**：$G$ 中不存在 $6$ 阶元素。假设 $G$ 中也不存在 $3$ 阶元素，则除单位元 $e$ 外，$G$ 中其余 $5$ 个元素阶数均为 $2$，即对 $\\forall x \\in G$ 都有 $x^2 = e$。\n  - 首先由 $\\forall x \\in G,\\ x^2 = e$ 可推知 $G$ 为交换群（对任意 $x, y \\in G$，$xy = (xy)^{-1} = y^{-1}x^{-1} = yx$）。\n  - 任取两个不同的非单位元 $a, b \\in G$（$a \\neq e, b \\neq e, a \\neq b$）。由于 $a^2 = b^2 = e$ 且 $a \\neq b$，必有 $ab \\notin \\{e, a, b\\}$，故 $H = \\{e, a, b, ab\\}$ 是 $G$ 的一个 $4$ 元子集。又因 $G$ 交换且各元素平方为 $e$，易验证 $H$ 对运算和逆元封闭，故 $H$ 是 $G$ 的 $4$ 阶子群。\n  - 由拉格朗日定理，子群的阶整除群的阶，即 $4 \\mid 6$，矛盾！\n故假设不成立，$6$ 阶群中必有 $3$ 阶元素。（注：也可直接由群论中的柯西定理：因素数 $3 \\mid 6$，故必存在 $3$ 阶元素。）",
      "note": ""
    },
    {
      "id": "old_2021alg_06",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2021秋哈工大《近世代数》期末试题 第8题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "群的性质",
        "阿贝尔群",
        "逆元"
      ],
      "question": "在群 $(G, \\circ)$ 中，若对 $\\forall a \\in G$ 都有 $a^2 = e$，证明 $G$ 是阿贝尔群（交换群）。",
      "answer": "【参考解答】\n由 $\\forall x \\in G,\\ x^2 = e$（即 $x \\circ x = e$），可知群中每个元素的逆元就是它本身：$\\forall x \\in G,\\ x^{-1} = x$。\n任取 $a, b \\in G$，则 $a \\circ b \\in G$，故 $a \\circ b = (a \\circ b)^{-1}$。\n另一方面，由群逆元的穿脱原则（$(a \\circ b)^{-1} = b^{-1} \\circ a^{-1}$），得：\n$$a \\circ b = (a \\circ b)^{-1} = b^{-1} \\circ a^{-1} = b \\circ a.$$\n由于 $a, b$ 的任意性，群 $(G, \\circ)$ 满足交换律，即 $G$ 是阿贝尔群。",
      "note": "最高频真题之一！也可由 $(ab)^2 = e \\implies abab = e$ 两边左乘 $a$、右乘 $b$ 直接得到 $ba = ab$。"
    },
    {
      "id": "old_2022alg_01",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2022春哈工大《近世代数》期末考试卷A 第1题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "半群",
        "消去律",
        "交换半群"
      ],
      "question": "设 $S$ 为半群，且左、右消去律成立，即对 $\\forall a,b,c \\in S$，若有 $ab = ac$ 或 $ba = ca$ 必有 $b = c$。证明：若对 $\\forall a,b \\in S$ 有 $(ab)^2 = a^2 b^2$，则 $S$ 为交换半群。（10分）",
      "answer": "【参考解答】\n对任意 $a, b \\in S$，由条件 $(ab)^2 = a^2 b^2$ 及半群的结合律，展开等式两端：\n$$a(ba)b = (ab)(ab) = (ab)^2 = a^2 b^2 = a(ab)b.$$\n首先对 $a(ba)b = a(ab)b$ 应用左消去律（消去左端的 $a$），得：\n$$(ba)b = (ab)b.$$\n再对上式应用右消去律（消去右端的 $b$），得：\n$$ba = ab.$$\n由于 $a, b \\in S$ 为任意元素，故 $S$ 满足交换律，即 $S$ 为交换半群。",
      "note": ""
    },
    {
      "id": "old_2022alg_02",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2022春哈工大《近世代数》期末考试卷A 第2题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "幺半群",
        "满同态",
        "单位元"
      ],
      "question": "设 $(S, \\circ, e)$ 为幺半群，$(T, *)$ 为一个具有二元代数运算“$*$”的代数系统，$\\varphi$ 为 $S$ 到 $T$ 的满射，且对 $\\forall x, y \\in S$ 有 $\\varphi(x \\circ y) = \\varphi(x) * \\varphi(y)$。试证：$(T, *)$ 为幺半群，且其单位元为 $\\varphi(e)$。（10分）",
      "answer": "【参考解答】\n1. **封闭性**：$*$ 是 $T$ 上的二元代数运算，因此 $T$ 关于 $*$ 天然封闭。\n2. **结合律**：任取 $t_1, t_2, t_3 \\in T$。因为 $\\varphi: S \\to T$ 是满射，故存在 $s_1, s_2, s_3 \\in S$ 使得 $\\varphi(s_1) = t_1,\\ \\varphi(s_2) = t_2,\\ \\varphi(s_3) = t_3$。利用同态性质及 $S$ 中的结合律，有：\n   $$(t_1 * t_2) * t_3 = (\\varphi(s_1) * \\varphi(s_2)) * \\varphi(s_3) = \\varphi(s_1 \\circ s_2) * \\varphi(s_3) = \\varphi((s_1 \\circ s_2) \\circ s_3)$$\n   $$= \\varphi(s_1 \\circ (s_2 \\circ s_3)) = \\varphi(s_1) * \\varphi(s_2 \\circ s_3) = \\varphi(s_1) * (\\varphi(s_2) * \\varphi(s_3)) = t_1 * (t_2 * t_3).$$\n   因此 $(T, *)$ 满足结合律，为半群。\n3. **单位元**：任取 $t \\in T$，由 $\\varphi$ 的满射性存在 $s \\in S$ 使 $\\varphi(s) = t$。因为 $e$ 是 $S$ 的单位元，所以：\n   $$\\varphi(e) * t = \\varphi(e) * \\varphi(s) = \\varphi(e \\circ s) = \\varphi(s) = t,$$\n   $$t * \\varphi(e) = \\varphi(s) * \\varphi(e) = \\varphi(s \\circ e) = \\varphi(s) = t.$$\n   故 $\\varphi(e)$ 是 $(T, *)$ 的单位元，从而 $(T, *)$ 为幺半群。",
      "note": "同态象保持代数性质的经典基础证明（同理满同态下群的像仍为群）。"
    },
    {
      "id": "old_2022alg_03",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2022春哈工大《近世代数》期末考试卷A 第3题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "群的判定",
        "有理数集",
        "二元运算"
      ],
      "question": "设 $G = \\{x \\mid x \\in \\mathbb{Q} \\text{ 且 } x \\neq 1\\}$，其中 $\\mathbb{Q}$ 为有理数集。定义二元运算“$\\circ$”如下：$x \\circ y = x + y - xy,\\ \\forall x, y \\in G$。证明 $(G, \\circ)$ 为群。（10分）",
      "answer": "【参考解答】\n1. **封闭性**：对任意 $x, y \\in G$，显然 $x + y - xy \\in \\mathbb{Q}$。又因为 $x \\neq 1, y \\neq 1$，有\n   $$1 - (x \\circ y) = 1 - x - y + xy = (1 - x)(1 - y) \\neq 0,$$\n   故 $x \\circ y \\neq 1$，即 $x \\circ y \\in G$。\n2. **结合律**：对任意 $x, y, z \\in G$，\n   $$(x \\circ y) \\circ z = (x + y - xy) + z - (x + y - xy)z = x + y + z - xy - xz - yz + xyz,$$\n   $$x \\circ (y \\circ z) = x + (y + z - yz) - x(y + z - yz) = x + y + z - xy - xz - yz + xyz,$$\n   故 $(x \\circ y) \\circ z = x \\circ (y \\circ z)$。\n3. **单位元**：取 $e = 0 \\in G$（$0 \\in \\mathbb{Q}$ 且 $0 \\neq 1$）。对任意 $x \\in G$，有 $x \\circ 0 = x + 0 - 0 = x$ 且 $0 \\circ x = 0 + x - 0 = x$，故 $0$ 是单位元。\n4. **逆元**：对任意 $x \\in G$，因 $x \\neq 1$，令 $y = \\frac{x}{x - 1} \\in \\mathbb{Q}$。若 $\\frac{x}{x - 1} = 1$，则 $x = x - 1$，矛盾，故 $y \\neq 1$ 即 $y \\in G$。计算得：\n   $$x \\circ y = x + \\frac{x}{x - 1} - \\frac{x^2}{x - 1} = \\frac{x^2 - x + x - x^2}{x - 1} = 0,$$\n   同理 $y \\circ x = 0$。故每个元素均有逆元 $x^{-1} = \\frac{x}{x - 1} \\in G$。\n综上，$(G, \\circ)$ 为群。",
      "note": "本题也可从同构角度直观理解：映射 $\\varphi(x)=1-x$ 建立了 $(G,\\circ)$ 到 $(\\mathbb{Q}\\setminus\\{0\\}, \\cdot)$ 的群同构。"
    },
    {
      "id": "old_2022alg_04",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2022春哈工大《近世代数》期末考试卷A 第4题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "群同构",
        "内自同构",
        "双射"
      ],
      "question": "设 $a$ 为群 $(G, \\circ)$ 中一个固定元素，对 $\\forall x \\in G$，定义 $\\varphi: G \\to G$ 且有 $\\varphi(x) = a \\circ x \\circ a^{-1}$，试证 $\\varphi$ 为 $G$ 到 $G$ 上的同构。（10分）",
      "answer": "【参考解答】\n1. **保持运算（同态性）**：对任意 $x, y \\in G$，\n   $$\\varphi(x \\circ y) = a \\circ (x \\circ y) \\circ a^{-1} = a \\circ x \\circ (a^{-1} \\circ a) \\circ y \\circ a^{-1} = (a \\circ x \\circ a^{-1}) \\circ (a \\circ y \\circ a^{-1}) = \\varphi(x) \\circ \\varphi(y).$$\n2. **单射性**：若 $\\varphi(x) = \\varphi(y)$，即 $a \\circ x \\circ a^{-1} = a \\circ y \\circ a^{-1}$，两边分别左乘 $a^{-1}$、右乘 $a$，得 $x = y$，故 $\\varphi$ 为单射。\n3. **满射性**：对任意 $y \\in G$，取 $x = a^{-1} \\circ y \\circ a \\in G$，则\n   $$\\varphi(x) = a \\circ (a^{-1} \\circ y \\circ a) \\circ a^{-1} = (a \\circ a^{-1}) \\circ y \\circ (a \\circ a^{-1}) = y,$$\n   故 $\\varphi$ 为满射。\n综上，$\\varphi$ 是 $G$ 到自身的双射同态，即 $\\varphi$ 为 $G$ 到 $G$ 上的同构（内自同构）。",
      "note": ""
    },
    {
      "id": "old_2022alg_05",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2022春哈工大《近世代数》期末考试卷A 第5题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "子群",
        "左陪集",
        "等价条件"
      ],
      "question": "设 $H$ 是群 $G$ 的子群，$a, b \\in G$，证明：$aH = bH$ 的充要条件是 $a^{-1}b \\in H$。（10分）",
      "answer": "【参考解答】\n**必要性**（$\\Rightarrow$）：\n设 $aH = bH$。因为 $H$ 是子群，单位元 $e \\in H$，所以 $b = be \\in bH = aH$。因此存在 $h \\in H$ 使得 $b = ah$，两边左乘 $a^{-1}$ 得 $a^{-1}b = h \\in H$。\n\n**充分性**（$\\Leftarrow$）：\n设 $a^{-1}b \\in H$，记 $h_0 = a^{-1}b \\in H$，则 $b = ah_0$，且 $h_0^{-1} = b^{-1}a \\in H$（因为 $H$ 是子群，对逆元封闭），即 $a = bh_0^{-1}$。\n- 任取 $x \\in bH$，则 $x = bh_1$（$h_1 \\in H$），故 $x = (ah_0)h_1 = a(h_0h_1) \\in aH$（因 $h_0h_1 \\in H$），从而 $bH \\subseteq aH$；\n- 任取 $y \\in aH$，则 $y = ah_2$（$h_2 \\in H$），故 $y = (bh_0^{-1})h_2 = b(h_0^{-1}h_2) \\in bH$（因 $h_0^{-1}h_2 \\in H$），从而 $aH \\subseteq bH$。\n综上，$aH = bH$。",
      "note": "拉格朗日定理证明的核心引理，注意与右陪集条件 $Ha = Hb \\iff ab^{-1} \\in H$ 区分方向。"
    },
    {
      "id": "old_2022alg_06",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2022春哈工大《近世代数》期末考试卷A 第6题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "满同态",
        "同态核",
        "群同态基本定理",
        "模n加法群"
      ],
      "question": "在整数加法群 $(\\mathbb{Z}, +)$ 和模 $n$ 同余类加法群 $(\\mathbb{Z}_n, \\oplus)$ 之间定义映射 $\\varphi: \\mathbb{Z} \\to \\mathbb{Z}_n,\\ \\varphi(a) = [a],\\ \\forall a \\in \\mathbb{Z}$，其中 $\\mathbb{Z}_n$ 上的加法 $\\oplus$ 定义为 $[i] \\oplus [j] = [i+j]$。\n(1) 证明 $\\varphi$ 为 $\\mathbb{Z} \\to \\mathbb{Z}_n$ 上的满同态；\n(2) 给出同态 $\\varphi$ 的同态核 $\\ker\\varphi$，并简述其在群的同态基本定理中的作用。（10分）",
      "answer": "【参考解答】\n(1) **同态性**：对任意 $a, b \\in \\mathbb{Z}$，\n$$\\varphi(a + b) = [a + b] = [a] \\oplus [b] = \\varphi(a) \\oplus \\varphi(b).$$\n**满射性**：对任意 $[k] \\in \\mathbb{Z}_n$（其中 $k \\in \\mathbb{Z}$），存在 $k \\in \\mathbb{Z}$ 使得 $\\varphi(k) = [k]$，故 $\\varphi$ 为满射。因此 $\\varphi$ 是 $(\\mathbb{Z}, +)$ 到 $(\\mathbb{Z}_n, \\oplus)$ 上的满同态。\n\n(2) **同态核**：$\\mathbb{Z}_n$ 的单位元为 $[0]$，故\n$$\\ker\\varphi = \\{a \\in \\mathbb{Z} \\mid \\varphi(a) = [0]\\} = \\{a \\in \\mathbb{Z} \\mid n \\mid a\\} = n\\mathbb{Z} = \\{kn \\mid k \\in \\mathbb{Z}\\}.$$\n**在群的同态基本定理中的作用**：\n同态核 $\\ker\\varphi$ 必为原群 $G$（此处为 $\\mathbb{Z}$）的**正规子群**。群的同态基本定理指出：若 $\\varphi: G \\to G'$ 是群同态，则商群 $G / \\ker\\varphi$ 与同态像 $\\mathrm{Im}\\,\\varphi$ 同构，即 $G / \\ker\\varphi \\cong \\varphi(G)$。在本题中，$\\varphi$ 为满同态，故 $\\mathbb{Z} / n\\mathbb{Z} \\cong \\mathbb{Z}_n$，同态核精确刻画了由同态诱导的等价关系（同一陪集中的整数被映到同一个同余类）并决定了商群的结构。",
      "note": ""
    },
    {
      "id": "old_2022alg_07",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2022春哈工大《近世代数》期末考试卷A 第7题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "交换群",
        "2阶元素",
        "正规子群",
        "商群"
      ],
      "question": "设 $G$ 是一个阶为 $2n$ 的交换群，试证 $G$ 必有一个 $n$ 阶商群。（10分）",
      "answer": "【参考解答】\n首先证明 $G$ 中必存在 $2$ 阶元素（也可直接引用柯西定理：因素数 $2 \\mid 2n$，故存在 $2$ 阶元；下面给出初等配对证明）：\n考虑集合 $M = \\{x \\in G \\mid x \\neq x^{-1}\\}$。若 $x \\in M$，则 $x^{-1} \\neq (x^{-1})^{-1} = x$，故 $x^{-1} \\in M$，且 $x$ 与 $x^{-1}$ 两两配对，从而 $|M|$ 为偶数。\n因为 $|G| = 2n$ 为偶数，所以补集 $G \\setminus M = \\{x \\in G \\mid x = x^{-1}\\} = \\{x \\in G \\mid x^2 = e\\}$ 的元素个数也为偶数。\n又由于单位元 $e \\in G \\setminus M$，故 $G \\setminus M$ 中至少还存在另一个元素 $a \\neq e$ 满足 $a^2 = e$，即 $\\mathrm{ord}(a) = 2$。\n\n令 $H = \\langle a \\rangle = \\{e, a\\}$，则 $H$ 是 $G$ 的 $2$ 阶子群。因为 $G$ 是交换群，所以 $G$ 的任一子群都是正规子群，即 $H \\trianglelefteq G$。\n于是商群 $G / H$ 存在，且由拉格朗日定理，其阶为：\n$$|G / H| = \\frac{|G|}{|H|} = \\frac{2n}{2} = n.$$\n故 $G$ 必有一个 $n$ 阶商群。",
      "note": ""
    },
    {
      "id": "old_2022alg_08",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2022春哈工大《近世代数》期末考试卷A 第9题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "交换群",
        "正规子群",
        "元素的阶"
      ],
      "question": "设 $G$ 是交换群，证明 $G$ 的所有阶数为有限的元素构成的集合 $H$ 是 $G$ 的正规子群。（10分）",
      "answer": "【参考解答】\n记 $H = \\{x \\in G \\mid \\mathrm{ord}(x) < \\infty\\}$。\n1. **非空性**：单位元 $e$ 的阶 $\\mathrm{ord}(e) = 1 < \\infty$，故 $e \\in H$，$H \\neq \\varnothing$。\n2. **子群判定**（一步判定法）：任取 $a, b \\in H$，设 $\\mathrm{ord}(a) = m,\\ \\mathrm{ord}(b) = k$（$m, k \\in \\mathbb{Z}^+$），则 $a^m = e,\\ b^k = e$。由于 $G$ 是交换群，有：\n   $$(ab^{-1})^{mk} = a^{mk} (b^{-1})^{mk} = (a^m)^k ((b^k)^{-1})^m = e^k \\cdot (e^{-1})^m = e.$$\n   因此 $ab^{-1}$ 的阶不超过 $mk$，即 $\\mathrm{ord}(ab^{-1}) < \\infty$，从而 $ab^{-1} \\in H$。故 $H$ 是 $G$ 的子群。\n3. **正规性**：因为 $G$ 是交换群，对任意 $g \\in G$ 和 $h \\in H$，均有 $ghg^{-1} = gg^{-1}h = h \\in H$（即 $gH = Hg$）。\n综上，$H$ 是 $G$ 的正规子群（称为交换群 $G$ 的挠子群）。",
      "note": "易错点：若 $G$ 不是交换群，有限阶元素之集未必封闭（如二面体群或 $SL_2(\\mathbb{Z})$ 中两个有限阶元之积可为无限阶）。"
    },
    {
      "id": "old_2023_01",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2023秋哈工大《数理逻辑与近世代数》期末试题（回忆版）第1题",
      "q_type": "简答题",
      "importance": 2,
      "tags": [
        "映射合成",
        "半群",
        "幺半群"
      ],
      "question": "设 $X=\\{1,2\\}$，$f:X\\to X$ 满足 $f(1)=1, f(2)=1$；$g:X\\to X$ 满足 $g(1)=2, g(2)=2$；$S=\\{f,g\\}$。判断：$S$ 关于映射的合成运算 $\\circ$ 是否构成幺半群？（6分）",
      "answer": "【参考解答】\n$S$ 关于映射合成运算 $\\circ$ 构成半群，但**不构成幺半群**。理由如下：\n1. **封闭性**：对任意 $x \\in X=\\{1,2\\}$，\n   - $(f \\circ f)(x) = f(f(x)) = 1 \\implies f \\circ f = f \\in S$；\n   - $(f \\circ g)(x) = f(g(x)) = 1 \\implies f \\circ g = f \\in S$；\n   - $(g \\circ f)(x) = g(f(x)) = 2 \\implies g \\circ f = g \\in S$；\n   - $(g \\circ g)(x) = g(g(x)) = 2 \\implies g \\circ g = g \\in S$。\n   故 $S$ 对映射合成封闭。\n2. **结合律**：映射合成运算天然满足结合律，因此 $(S, \\circ)$ 为半群。\n3. **单位元检验**：若存在单位元 $e \\in S$：\n   - 若 $e=f$，则应有 $f \\circ g = g$，但 $(f \\circ g)(1) = 1 \\neq 2 = g(1)$，故 $f$ 不是单位元；\n   - 若 $e=g$，则应有 $g \\circ f = f$，但 $(g \\circ f)(1) = 2 \\neq 1 = f(1)$，故 $g$ 不是单位元。\n   （实际上由运算表可知 $f, g$ 均为左零元，但无单位元；只有左单位元而非双边单位元，注意 $(f\\circ g)(x)=f(x)$ 与 $(g\\circ f)(x)=g(x)$ 中右乘才是恒等、左乘不是，准确地说 $f,g$ 都是左零元、右单位元，故不存在双边单位元。）\n因此，$(S, \\circ)$ 不构成幺半群。",
      "note": "易错点：本题中 $f \\circ f=f, g \\circ f=g$（$f$ 是右单位元），$f \\circ g=f, g \\circ g=g$（$g$ 也是右单位元），但两者都不是双边单位元，故不是幺半群。"
    },
    {
      "id": "old_2023_02",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2023秋哈工大《数理逻辑与近世代数》期末试题（回忆版）第2题",
      "q_type": "证明题",
      "importance": 2,
      "tags": [
        "群的判定",
        "二元运算",
        "逆元"
      ],
      "question": "在非零实数集 $\\mathbb{R}^*$ 上定义运算 $*$：$a * b = \\frac{ab}{2}$。试证：$*$ 对非零实数集 $\\mathbb{R}^*$ 构成群。（7分）",
      "answer": "【参考解答】\n逐一验证群的四条公理：\n1. **封闭性**：对任意 $a,b \\in \\mathbb{R}^*$，由于 $a \\neq 0, b \\neq 0$，故 $a*b = \\frac{ab}{2} \\in \\mathbb{R}$ 且 $\\frac{ab}{2} \\neq 0$，即 $a*b \\in \\mathbb{R}^*$。\n2. **结合律**：对任意 $a,b,c \\in \\mathbb{R}^*$，\n   $$(a*b)*c = \\left(\\frac{ab}{2}\\right)*c = \\frac{\\frac{ab}{2}\\cdot c}{2} = \\frac{abc}{4},$$\n   $$a*(b*c) = a*\\left(\\frac{bc}{2}\\right) = \\frac{a \\cdot \\frac{bc}{2}}{2} = \\frac{abc}{4},$$\n   故 $(a*b)*c = a*(b*c)$。\n3. **单位元**：取 $e = 2 \\in \\mathbb{R}^*$，对任意 $a \\in \\mathbb{R}^*$，有 $a*2 = \\frac{2a}{2} = a$ 且 $2*a = \\frac{2a}{2} = a$，故 $2$ 为 $(\\mathbb{R}^*, *)$ 的单位元。\n4. **逆元**：对任意 $a \\in \\mathbb{R}^*$，取 $a^{-1} = \\frac{4}{a} \\in \\mathbb{R}^*$，则 $a * \\frac{4}{a} = \\frac{a \\cdot \\frac{4}{a}}{2} = 2 = e$ 且 $\\frac{4}{a} * a = 2 = e$，故每个元素均有逆元。\n综上，$(\\mathbb{R}^*, *)$ 构成群。",
      "note": ""
    },
    {
      "id": "old_2023_03",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2023秋哈工大《数理逻辑与近世代数》期末试题（回忆版）第3题",
      "q_type": "证明题",
      "importance": 3,
      "tags": [
        "有限群",
        "交换群",
        "元素阶",
        "拉格朗日定理"
      ],
      "question": "证明：4 阶群必定是交换群。（10分）",
      "answer": "【参考解答】\n设 $G$ 是 4 阶群，单位元为 $e$。由拉格朗日定理，任意元素 $a \\in G$ 的阶 $\\mathrm{ord}(a)$ 必整除 $|G|=4$，故 $\\mathrm{ord}(a) \\in \\{1, 2, 4\\}$。\n- **情况 1**：$G$ 中存在 4 阶元素 $a$。则 $G = \\langle a \\rangle = \\{e, a, a^2, a^3\\}$ 为循环群，而循环群必为交换群（$a^i a^j = a^{i+j} = a^j a^i$）。\n- **情况 2**：$G$ 中不存在 4 阶元素。则除单位元 $e$（阶为 $1$）外，其余 3 个元素的阶均为 $2$，即对任意 $x \\in G$ 均有 $x^2 = e$（即 $x = x^{-1}$）。于是对任意 $a, b \\in G$，有 $ab \\in G$，从而 $(ab)^2 = e$，即 $abab = e$。两边分别左乘 $a^{-1}=a$、右乘 $b^{-1}=b$，得 $ba = ab$，故 $G$ 为交换群。\n综上所述，4 阶群必定是交换群。（注：实际上任意 $p$ 阶与 $p^2$ 阶群均由素数幂结论可证必为交换群。）",
      "note": "高频必考证明！注意同构意义下 4 阶群只有两种：$\\mathbb{Z}_4$ 和 Klein 四元群 $K_4 \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$。"
    },
    {
      "id": "old_2023_04",
      "chapter": 10,
      "chapter_name": "第10章 代数系统",
      "source_type": "exam_old",
      "source_detail": "2023秋哈工大《数理逻辑与近世代数》期末试题（回忆版）第4题",
      "q_type": "计算题",
      "importance": 3,
      "tags": [
        "模n同余类群",
        "循环子群",
        "置换群同构",
        "商群"
      ],
      "question": "模 $6$ 同余类 $\\mathbb{Z}_6 = \\{[0],[1],[2],[3],[4],[5]\\}$，定义 $[i]+[j]=[i+j]$。\n(1) 写出 $\\langle [2] \\rangle$；\n(2) 写出与 $\\langle [2] \\rangle$ 同构的一个置换群；\n(3) 写出 $\\mathbb{Z}_6 / \\langle [2] \\rangle$；\n(4) 写出 $\\mathbb{Z}_6 / \\langle [2] \\rangle$ 上的单位元。（$3\\times 4 = 12$分）",
      "answer": "【参考解答】\n(1) $[2]$ 生成的循环子群为：\n$$\\langle [2] \\rangle = \\{[0], [2], [4]\\}.$$\n(2) $\\langle [2] \\rangle$ 是 3 阶循环群，与 3 次对称群 $S_3$ 中的 3 阶循环置换子群（即 3 次交错群 $A_3$）同构：\n$$H = \\{(1), (1\\,2\\,3), (1\\,3\\,2)\\},$$\n同构映射可取 $\\varphi([0]) = (1), \\varphi([2]) = (1\\,2\\,3), \\varphi([4]) = (1\\,3\\,2)$。\n(3) 设 $K = \\langle [2] \\rangle = \\{[0], [2], [4]\\}$。由于 $(\\mathbb{Z}_6, +)$ 是交换群，$K$ 为正规子群，其左（右）陪集共 $|\\mathbb{Z}_6| / |K| = 6/3 = 2$ 个：\n$$[0] + K = \\{[0], [2], [4]\\} = K, \\qquad [1] + K = \\{[1], [3], [5]\\}.$$\n故商群为：\n$$\\mathbb{Z}_6 / \\langle [2] \\rangle = \\{ \\{[0],[2],[4]\\},\\ \\{[1],[3],[5]\\} \\} = \\{[0]+K,\\ [1]+K\\}.$$\n(4) 商群 $\\mathbb{Z}_6 / \\langle [2] \\rangle$ 上的单位元为其正规子群本身，即：\n$$[0] + \\langle [2] \\rangle = \\langle [2] \\rangle = \\{[0], [2], [4]\\}.$$",
      "note": ""
    }
  ]
};
