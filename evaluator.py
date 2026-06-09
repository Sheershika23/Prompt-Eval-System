import re
from openai_service import get_llm_response

def normalize(text):
    # Lowercase
    text = text.lower()

    # Remove spaces
    text = text.replace(" ", "")

    # Extract numbers if present
    numbers = re.findall(r"\d+", text)

    return text, numbers


def simple_score(expected, predicted):
    expected_text, expected_nums = normalize(expected)
    predicted_text, predicted_nums = normalize(predicted)

    # ✅ Case 1: Direct text match
    if expected_text in predicted_text:
        return 1.0

    # ✅ Case 2: Number match (IMPORTANT FIX)
    if expected_nums and predicted_nums:
        if expected_nums[0] == predicted_nums[-1]:
            return 1.0

    return 0.0


def evaluate(dataset):
    results = []
    total_score = 0

    for item in dataset:
        question = item["question"]
        expected = item["expected"]

        predicted = get_llm_response(question)

        score = simple_score(expected, predicted)
        total_score += score

        results.append({
            "question": question,
            "expected": expected,
            "predicted": predicted,
            "score": score
        })

    avg_score = total_score / len(dataset) if dataset else 0

    return {
        "average_score": round(avg_score, 2),
        "results": results
    }