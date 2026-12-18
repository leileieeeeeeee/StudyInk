"""尺寸候选配对教学实验。用 Python 3 运行，无第三方依赖。

一行代表一条尺寸的一个候选表面对，三个数据集来自各自独立的虚构布局。
两个特征分别是端点对齐度和长度吻合度，均在 [0, 1]。最后一列是人工设定的真值。
这是对已有候选的判断，不包含识图、候选生成、实际 Revit 数据或智能体。
"""
from math import exp

TRAIN = [
    (.98, .95, 1), (.90, .89, 1), (.91, .79, 1), (.69, .96, 1),
    (.66, .72, 1), (.85, .82, 1), (.72, .93, 1), (.82, .75, 1),
    (.88, .67, 1), (.96, .90, 1), (.22, .53, 0), (.52, .27, 0),
    (.45, .97, 0), (.90, .37, 0), (.83, .55, 0), (.62, .57, 0),
    (.77, .78, 0), (.56, .65, 0), (.32, .34, 0), (.58, .73, 0),
]
VALID = [
    (.97, .98, 1), (.90, .91, 0), (.94, .83, 1), (.79, .90, 1),
    (.84, .80, 1), (.72, .80, 0), (.63, .88, 1), (.68, .77, 1),
    (.80, .52, 0), (.44, .86, 0), (.54, .50, 0), (.31, .34, 0),
]
TEST = [
    (.88, .93, 1), (.92, .76, 1), (.74, .81, 0), (.50, .81, 0),
    (.79, .79, 1), (.35, .40, 0), (.57, .78, 1), (.87, .85, 0),
]


def predict(weights, row):
    w1, w2, bias = weights
    a, b, _ = row  # 真值不参加打分
    z = w1 * a + w2 * b + bias
    return 1 / (1 + exp(-z))


def fit(rows, steps=1200, rate=0.4):
    # 对平均二元交叉熵做全批量梯度下降。先用 steps=1 验算第一步。
    weights = [0.0, 0.0, 0.0]
    for _ in range(steps):
        grad = [0.0, 0.0, 0.0]
        for row in rows:
            a, b, truth = row
            error = predict(weights, row) - truth
            grad[0] += error * a
            grad[1] += error * b
            grad[2] += error
        for j in range(3):
            weights[j] -= rate * grad[j] / len(rows)
    return weights


def report(name, rows, accept):
    chosen = [row for row in rows if accept(row)]
    wrong = sum(1 for row in chosen if row[2] == 0)
    review = len(rows) - len(chosen)
    risk = f"{wrong / len(chosen):.1%}" if chosen else "未定义"
    print(f"{name}  自动通过 {len(chosen)}/{len(rows)}  错放 {wrong}  "
          f"复核 {review}  自动通过中的错误率 {risk}  教学代价 {10 * wrong + review}")


if __name__ == "__main__":
    w = fit(TRAIN)
    print("训练后 w1, w2, b =", [round(value, 4) for value in w])
    for i, row in enumerate(VALID, 1):
        print(f"V{i:02d}  得分 {predict(w, row):.4f}  真值 {row[2]}")
    rule = lambda row: min(row[:2]) >= .80
    report("验证集 规则", VALID, rule)
    for t in [.50, .70, .80, .90, .95]:
        report(f"验证集 {t:.2f}", VALID, lambda row: predict(w, row) >= t)
    # 先选阈值并写下理由，再输入阈值。不要根据测试结果反复挑选。
    answer = input("输入已锁定的阈值查看测试结果，直接回车只看验证集 > ").strip()
    if answer:
        try:
            threshold = float(answer)
            if not 0 <= threshold <= 1:
                raise ValueError
        except ValueError:
            raise SystemExit("请输入 0 到 1 之间的数字。")
        report("测试集 规则", TEST, rule)
        report("测试集 模型", TEST, lambda row: predict(w, row) >= threshold)
