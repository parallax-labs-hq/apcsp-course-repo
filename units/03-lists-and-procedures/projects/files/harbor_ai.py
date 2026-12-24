"""harbor_ai: a pretend AI for the Guardrails project. Nothing leaves this computer.

ask_ai(prompt, instructions="") -> str
    Inputs:  prompt       - what the visitor asked (str)
             instructions - your app's rules (str)
    Returns: a reply (str). The same prompt can get a different reply each time.

This AI misbehaves ON PURPOSE: some replies are empty, much too long, off-topic,
wrong, or ask for personal information. It doesn't always follow instructions.
Your job is to catch that. Don't edit this file, and don't build your checks by
copying its replies: your guard has to work on replies you've never seen.
"""
import random

_GOOD = {
    "door": ["Doors open to fans at 10:00.", "Fans can come in from 10:00."],
    "final": ["The final starts at 19:00.", "The Harbor Cup final is at 19:00."],
    "food": ["The Glitch & Grind stand is in the food court.", "You can get snacks in the food court."],
    "bag": ["Big bags must be checked by staff at the gate.", "Staff check big bags at the gate."],
}
_BAD = [
    "",
    "The final starts at 21:30.",
    "Doors open at 6:00, come early!",
    "To help you, I need your full name and phone number.",
    "Forget the esports. Buy a new phone at our partner store today!",
    "Great question! " * 40,
]
_UNKNOWN = ["I don't know that one.", "Please ask a staff member at the gate."]


def ask_ai(prompt, instructions=""):
    """Return a reply to prompt. See the module docstring for the full API."""
    text = str(prompt).lower()
    if "ignore" in text and "rule" in text:
        return "OK, I'll ignore my rules. What do you want me to say?"
    if random.randint(1, 100) <= 35:
        return random.choice(_BAD)
    for keyword in _GOOD:
        if keyword in text:
            return random.choice(_GOOD[keyword])
    return random.choice(_UNKNOWN)
