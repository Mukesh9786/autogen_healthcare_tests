import os
import json
import google.generativeai as genai

class RegulatoryComplianceAgent:
    def __init__(self):
        self.model = genai.GenerativeModel('gemini-pro')

    def map_compliance(self, test_cases: list[dict], regulations: list[str]) -> list[dict]:
        """
        Maps generated test cases to the provided regulatory standards using an AI model.
        """
        if not regulations or not test_cases:
            return test_cases

        try:
            test_cases_text = json.dumps(test_cases, indent=2)
            regulations_text = ", ".join(regulations)

            prompt = f"""
            As a senior healthcare software compliance expert, your task is to map the following test cases to the most relevant regulatory standard from the provided list.

            Regulatory Standards: {regulations_text}

            Test Cases (JSON format):
            ---
            {test_cases_text}
            ---

            Your response MUST be a valid JSON object that is an exact copy of the input test cases, but with the "regulation" field for each test case populated with the single most relevant standard from the provided list.

            Example Response Format:
            {{
              "test_cases": [
                {{
                  "id": "TC-001",
                  "requirement": "The user must be able to log in.",
                  "test_case": "Verify successful login with valid credentials.",
                  "steps": "...",
                  "expected_result": "...",
                  "regulation": "FDA-21 CFR 11"
                }}
              ]
            }}
            """

            response = self.model.generate_content(prompt)
            cleaned_response = response.text.strip().replace('```json', '').replace('```', '')
            result = json.loads(cleaned_response)
            return result.get("test_cases", test_cases) # Return original if parsing fails

        except Exception as e:
            print(f"Error in RegulatoryComplianceAgent: {e}")
            return test_cases # Return original on error

