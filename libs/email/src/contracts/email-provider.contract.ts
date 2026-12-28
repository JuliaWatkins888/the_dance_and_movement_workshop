export interface EmailMessage {
  readonly to: string;
  readonly subject: string;
  readonly html: string;
  readonly text: string;
  readonly replyTo?: string;
}

export interface EmailProvider {
  readonly name: string;
  send: (message: EmailMessage) => Promise<{ id: string }>;
}

// What a template renders; the caller supplies the recipient.
export interface RenderedEmail {
  readonly subject: string;
  readonly html: string;
  readonly text: string;
}
