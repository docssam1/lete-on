"""Use the configured GFIELD Hermes provider and its Anthropic adapter, without tools."""
import contextlib
import json
import os
import sys

def run():
    sys.path.insert(0, os.environ["GFIELD_HERMES_RUNTIME"])
    import claude_api_native as provider
    key = provider.resolve_api_key()
    from agent.anthropic_adapter import build_anthropic_client
    if "--check" in sys.argv:
        return {"model": provider.MODEL}
    body = json.load(sys.stdin)
    if body["model"] != provider.MODEL:
        raise ValueError()
    client = build_anthropic_client(key, base_url="https://api.anthropic.com", timeout=35)
    response = client.with_options(max_retries=0).messages.create(
        model=provider.MODEL, max_tokens=1800,
        system=body["messages"][0]["content"], messages=body["messages"][1:])
    if response.model != provider.MODEL or response.stop_reason != "end_turn":
        raise ValueError()
    content = "".join(block.text for block in response.content if block.type == "text")
    return {"model": response.model, "choices": [{"message": {"content": content}}]}

try:
    with open(os.devnull, "w") as sink, contextlib.redirect_stdout(sink), contextlib.redirect_stderr(sink):
        result = run()
    print(json.dumps(result))
except Exception as exc:
    print(type(exc).__name__, getattr(exc, "status_code", ""), file=sys.stderr)
    sys.exit(1)
