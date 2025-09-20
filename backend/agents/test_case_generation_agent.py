import os
import json
import uuid
import google.generativeai as genai

class TestCaseGenerationAgent:
    def __init__(self):
        self.model = genai.GenerativeModel('gemini-pro')

    def generate_test_cases(self, enriched_requirements: dict) -> list[dict]:
        """
        Generates test cases for the given enriched requirements using a generative AI model.
        """
        try:
            requirements_text = "\n".join(enriched_requirements.keys())

            prompt = f"""
            As a senior QA engineer in the healthcare software domain, analyze the following list of requirements and generate a comprehensive set of test cases. For each requirement, create one primary test case.

            Requirements List:
            ---
            {requirements_text}
            ---

            Your response MUST be a valid JSON object. The JSON object should contain a single key named "test_cases" which is a list.
            Each item in the list should be an object with the following keys: "id", "requirement", "test_case", "steps", "expected_result", "regulation".
            The "requirement" field in each output object MUST correspond exactly to one of the input requirements.
            The "id" for each test case should be a unique identifier starting with 'TC-'.
            The "regulation" field can be left as an empty string for now.

            Example Response Format:
            {{
              "test_cases": [
                {{
                  "id": "TC-001",
                  "requirement": "The system shall allow users to log in with a valid username and password.",
                  "test_case": "Verify successful login with valid credentials.",
                  "steps": "1. Enter valid username.\n2. Enter valid password.\n3. Click login.",
                  "expected_result": "User is redirected to the dashboard.",
                  "regulation": ""
                }}
              ]
            }}
            """

            response = self.model.generate_content(prompt)
            cleaned_response = response.text.strip().replace('```json', '').replace('```', '')
            result = json.loads(cleaned_response)
            return result.get("test_cases", [])

        except Exception as e:
            print(f"Error in TestCaseGenerationAgent: {e}")
            return []

