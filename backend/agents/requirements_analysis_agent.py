import re

class RequirementsAnalysisAgent:
    def analyze(self, text: str) -> list[str]:
        """
        Analyzes the text to extract requirements.
        This is a simple implementation that splits the text by newlines
        and filters out empty lines.
        A more advanced implementation would use NLP to identify requirements.
        """
        # Simple example: split by lines and look for patterns like "The system shall..."
        potential_requirements = re.split(r'\n+', text)
        
        requirements = [
            req.strip() for req in potential_requirements 
            if req.strip() and ("shall" in req.lower() or "must" in req.lower())
        ]
        
        # If no specific patterns found, return all non-empty lines
        if not requirements:
            requirements = [line.strip() for line in potential_requirements if line.strip()]
            
        return requirements
