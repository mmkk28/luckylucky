export abstract class BaseAIClient {
  protected abstract _callApi(prompt: string): Promise<string>

  async generate(prompt: string): Promise<string> {
    return this._callApi(prompt)
  }
}
