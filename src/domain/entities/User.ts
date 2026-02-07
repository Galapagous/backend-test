export interface UserProps {
  id?: string;
  email: string;
  name: string;
  password: string;
  createdAt?: Date;
}

export class User {
  private constructor(
    public readonly id: string | undefined,
    public readonly email: string,
    public readonly name: string,
    public readonly password: string,
    public readonly createdAt: Date,
  ) {}

  static create(props: UserProps): User {
    return new User(
      props.id,
      props.email,
      props.name,
      props.password,
      props.createdAt || new Date(),
    );
  }
}
