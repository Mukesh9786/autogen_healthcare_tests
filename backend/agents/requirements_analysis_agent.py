import os
import json
import google.generativeai as genai

class RequirementsAnalysisAgent:
    def __init__(self):
        self.model = genai.GenerativeModel('gemini-pro')

    def analyze(self, text: str) -> list[str]:
        """
        Analyzes the text to extract requirements using a generative AI model.
        """
        try:
            prompt = f"""
            As a senior business analyst, please analyze the following text and extract all the distinct software requirements.

            Text: "{text}"

            Your response MUST be a valid JSON object. The JSON object should contain a single key named "requirements", which is a list of strings. Each string in the list should be a single, complete requirement.

            Example Response:
            {{
              "requirements": [
                "The system shall allow users to log in with a valid username and password.",
                "The system must provide an audit trail of all user actions."
              ]
            }}
            """

            response = self.model.generate_content(prompt)
            cleaned_response = response.text.strip().replace('```json', '').replace('```', '')
            result = json.loads(cleaned_response)
            return result.get("requirements", [])

        except Exception as e:
            print(f"Error in RequirementsAnalysisAgent: {e}")
            # Fallback to a simple split if AI fails
            return [line.strip() for line in text.split('\n') if line.strip()]

