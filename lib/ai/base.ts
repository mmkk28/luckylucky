export abstract class BaseAIClient {
  protected abstract _callApi(prompt: string): Promise<string>

  async generate(prompt: string): Promise<string> {
    return this._callApi(prompt)
  }

  async *generateStream(prompt: string): AsyncGenerator<string> {
    yield await this.generate(prompt)
  }

  // Override in subclasses to add a second-model guardrail check.
  // Default passes everything through so non-Gemini clients work without changes.
  async validate(_reading: string, _declineLine?: string): Promise<boolean> {
    return true
  }
}
