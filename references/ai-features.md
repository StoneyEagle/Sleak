# AI-assisted features

Make the system's capabilities and limitations clear at the point of use.
People should be able to judge and control consequential outcomes.

- Explain what the feature can and cannot do, including relevant failure modes.
  When uncertainty matters, provide a meaningful verification cue; do not
  invent a confidence score or imply that an uncalibrated score is reliable.
- Make suggestions easy to inspect, edit, accept or dismiss. Make applied
  changes reversible where feasible and provide a recovery path otherwise.
- Match autonomy to the stakes and the user's expressed intent. When a
  consequential external action is uncertain, ask or offer choices rather
  than guessing. Explain what will happen before a commitment.
- Identify AI-generated output where people need to distinguish it from
  human-created material. Provide useful reasons or verifiable sources where
  available; do not fabricate explanations or citations.
- Provide appropriate controls over AI behavior and a way to give specific
  feedback. Tell affected users about material changes to behavior.

## Do / Don't

| Do | Don't |
|----|-------|
| Explain capabilities and meaningful limitations at the point of use | Present uncertain output as guaranteed fact |
| Let people inspect, correct and dismiss suggestions | Apply suggestions without a way to review or recover |
| Ask when an uncertain external action could have serious consequences | Guess and send, post or delete on the user's behalf |
| Provide verifiable sources where available | Invent citations or uncalibrated confidence scores |

## Audit

Try a wrong suggestion, an ambiguous request and a consequential action. Check
that a person can understand, correct or decline the result, and can recover
from an applied change. Verify explanations and cited sources independently.

## Source

- [Microsoft Research: Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/).
