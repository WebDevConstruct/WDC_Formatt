
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model AcademicSession
 * 
 */
export type AcademicSession = $Result.DefaultSelection<Prisma.$AcademicSessionPayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model GuardianConsent
 * 
 */
export type GuardianConsent = $Result.DefaultSelection<Prisma.$GuardianConsentPayload>
/**
 * Model ConsentRecord
 * 
 */
export type ConsentRecord = $Result.DefaultSelection<Prisma.$ConsentRecordPayload>
/**
 * Model Generation
 * 
 */
export type Generation = $Result.DefaultSelection<Prisma.$GenerationPayload>
/**
 * Model Source
 * 
 */
export type Source = $Result.DefaultSelection<Prisma.$SourcePayload>
/**
 * Model ResponseProvenance
 * 
 */
export type ResponseProvenance = $Result.DefaultSelection<Prisma.$ResponseProvenancePayload>
/**
 * Model DemandSignal
 * 
 */
export type DemandSignal = $Result.DefaultSelection<Prisma.$DemandSignalPayload>
/**
 * Model Waitlist
 * 
 */
export type Waitlist = $Result.DefaultSelection<Prisma.$WaitlistPayload>
/**
 * Model PDFTemplate
 * 
 */
export type PDFTemplate = $Result.DefaultSelection<Prisma.$PDFTemplatePayload>
/**
 * Model Conversation
 * 
 */
export type Conversation = $Result.DefaultSelection<Prisma.$ConversationPayload>
/**
 * Model Message
 * 
 */
export type Message = $Result.DefaultSelection<Prisma.$MessagePayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Status: {
  PROCESSING: 'PROCESSING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED'
};

export type Status = (typeof Status)[keyof typeof Status]


export const TypoGraphy: {
  BOLD: 'BOLD',
  UNDERLINE: 'UNDERLINE'
};

export type TypoGraphy = (typeof TypoGraphy)[keyof typeof TypoGraphy]


export const AcademicLevel: {
  L100: 'L100',
  L200: 'L200',
  L300: 'L300',
  L400: 'L400',
  L500: 'L500',
  L600: 'L600',
  POSTGRADUATE: 'POSTGRADUATE'
};

export type AcademicLevel = (typeof AcademicLevel)[keyof typeof AcademicLevel]


export const AgeCategory: {
  MINOR: 'MINOR',
  ADULT: 'ADULT'
};

export type AgeCategory = (typeof AgeCategory)[keyof typeof AgeCategory]


export const ConsentDocument: {
  TERMS: 'TERMS',
  PRIVACY: 'PRIVACY',
  COOKIES: 'COOKIES'
};

export type ConsentDocument = (typeof ConsentDocument)[keyof typeof ConsentDocument]


export const GuardianStatus: {
  PENDING: 'PENDING',
  GRANTED: 'GRANTED',
  DECLINED: 'DECLINED',
  EXPIRED: 'EXPIRED'
};

export type GuardianStatus = (typeof GuardianStatus)[keyof typeof GuardianStatus]


export const AuthorityClass: {
  COURSE_APPROVED: 'COURSE_APPROVED',
  INSTITUTIONALLY_APPROVED: 'INSTITUTIONALLY_APPROVED',
  GENERAL_ACADEMIC: 'GENERAL_ACADEMIC',
  USER_PROVIDED: 'USER_PROVIDED',
  MODEL_SYNTHESIS: 'MODEL_SYNTHESIS',
  USER_INSTRUCTION: 'USER_INSTRUCTION',
  UNSUPPORTED_INFERENCE: 'UNSUPPORTED_INFERENCE'
};

export type AuthorityClass = (typeof AuthorityClass)[keyof typeof AuthorityClass]


export const VerificationStatus: {
  PENDING: 'PENDING',
  VERIFIED: 'VERIFIED',
  PARTIAL: 'PARTIAL',
  UNVERIFIED: 'UNVERIFIED',
  REJECTED: 'REJECTED'
};

export type VerificationStatus = (typeof VerificationStatus)[keyof typeof VerificationStatus]


export const SourceOrigin: {
  STUDENT_UPLOAD: 'STUDENT_UPLOAD',
  INSTRUCTOR_UPLOAD: 'INSTRUCTOR_UPLOAD',
  INSTITUTIONAL_LIBRARY: 'INSTITUTIONAL_LIBRARY'
};

export type SourceOrigin = (typeof SourceOrigin)[keyof typeof SourceOrigin]


export const ReviewStatus: {
  PENDING_REVIEW: 'PENDING_REVIEW',
  APPROVED: 'APPROVED',
  RETIRED: 'RETIRED',
  REJECTED: 'REJECTED'
};

export type ReviewStatus = (typeof ReviewStatus)[keyof typeof ReviewStatus]

}

export type Status = $Enums.Status

export const Status: typeof $Enums.Status

export type TypoGraphy = $Enums.TypoGraphy

export const TypoGraphy: typeof $Enums.TypoGraphy

export type AcademicLevel = $Enums.AcademicLevel

export const AcademicLevel: typeof $Enums.AcademicLevel

export type AgeCategory = $Enums.AgeCategory

export const AgeCategory: typeof $Enums.AgeCategory

export type ConsentDocument = $Enums.ConsentDocument

export const ConsentDocument: typeof $Enums.ConsentDocument

export type GuardianStatus = $Enums.GuardianStatus

export const GuardianStatus: typeof $Enums.GuardianStatus

export type AuthorityClass = $Enums.AuthorityClass

export const AuthorityClass: typeof $Enums.AuthorityClass

export type VerificationStatus = $Enums.VerificationStatus

export const VerificationStatus: typeof $Enums.VerificationStatus

export type SourceOrigin = $Enums.SourceOrigin

export const SourceOrigin: typeof $Enums.SourceOrigin

export type ReviewStatus = $Enums.ReviewStatus

export const ReviewStatus: typeof $Enums.ReviewStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more AcademicSessions
 * const academicSessions = await prisma.academicSession.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more AcademicSessions
   * const academicSessions = await prisma.academicSession.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.academicSession`: Exposes CRUD operations for the **AcademicSession** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AcademicSessions
    * const academicSessions = await prisma.academicSession.findMany()
    * ```
    */
  get academicSession(): Prisma.AcademicSessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.guardianConsent`: Exposes CRUD operations for the **GuardianConsent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GuardianConsents
    * const guardianConsents = await prisma.guardianConsent.findMany()
    * ```
    */
  get guardianConsent(): Prisma.GuardianConsentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.consentRecord`: Exposes CRUD operations for the **ConsentRecord** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ConsentRecords
    * const consentRecords = await prisma.consentRecord.findMany()
    * ```
    */
  get consentRecord(): Prisma.ConsentRecordDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.generation`: Exposes CRUD operations for the **Generation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Generations
    * const generations = await prisma.generation.findMany()
    * ```
    */
  get generation(): Prisma.GenerationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.source`: Exposes CRUD operations for the **Source** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sources
    * const sources = await prisma.source.findMany()
    * ```
    */
  get source(): Prisma.SourceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.responseProvenance`: Exposes CRUD operations for the **ResponseProvenance** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ResponseProvenances
    * const responseProvenances = await prisma.responseProvenance.findMany()
    * ```
    */
  get responseProvenance(): Prisma.ResponseProvenanceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.demandSignal`: Exposes CRUD operations for the **DemandSignal** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DemandSignals
    * const demandSignals = await prisma.demandSignal.findMany()
    * ```
    */
  get demandSignal(): Prisma.DemandSignalDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.waitlist`: Exposes CRUD operations for the **Waitlist** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Waitlists
    * const waitlists = await prisma.waitlist.findMany()
    * ```
    */
  get waitlist(): Prisma.WaitlistDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pDFTemplate`: Exposes CRUD operations for the **PDFTemplate** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PDFTemplates
    * const pDFTemplates = await prisma.pDFTemplate.findMany()
    * ```
    */
  get pDFTemplate(): Prisma.PDFTemplateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.conversation`: Exposes CRUD operations for the **Conversation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Conversations
    * const conversations = await prisma.conversation.findMany()
    * ```
    */
  get conversation(): Prisma.ConversationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.message`: Exposes CRUD operations for the **Message** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Messages
    * const messages = await prisma.message.findMany()
    * ```
    */
  get message(): Prisma.MessageDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.7.0
   * Query Engine version: 75cbdc1eb7150937890ad5465d861175c6624711
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    AcademicSession: 'AcademicSession',
    User: 'User',
    GuardianConsent: 'GuardianConsent',
    ConsentRecord: 'ConsentRecord',
    Generation: 'Generation',
    Source: 'Source',
    ResponseProvenance: 'ResponseProvenance',
    DemandSignal: 'DemandSignal',
    Waitlist: 'Waitlist',
    PDFTemplate: 'PDFTemplate',
    Conversation: 'Conversation',
    Message: 'Message'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "academicSession" | "user" | "guardianConsent" | "consentRecord" | "generation" | "source" | "responseProvenance" | "demandSignal" | "waitlist" | "pDFTemplate" | "conversation" | "message"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      AcademicSession: {
        payload: Prisma.$AcademicSessionPayload<ExtArgs>
        fields: Prisma.AcademicSessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AcademicSessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicSessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AcademicSessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicSessionPayload>
          }
          findFirst: {
            args: Prisma.AcademicSessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicSessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AcademicSessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicSessionPayload>
          }
          findMany: {
            args: Prisma.AcademicSessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicSessionPayload>[]
          }
          create: {
            args: Prisma.AcademicSessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicSessionPayload>
          }
          createMany: {
            args: Prisma.AcademicSessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AcademicSessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicSessionPayload>[]
          }
          delete: {
            args: Prisma.AcademicSessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicSessionPayload>
          }
          update: {
            args: Prisma.AcademicSessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicSessionPayload>
          }
          deleteMany: {
            args: Prisma.AcademicSessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AcademicSessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AcademicSessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicSessionPayload>[]
          }
          upsert: {
            args: Prisma.AcademicSessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AcademicSessionPayload>
          }
          aggregate: {
            args: Prisma.AcademicSessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAcademicSession>
          }
          groupBy: {
            args: Prisma.AcademicSessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<AcademicSessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.AcademicSessionCountArgs<ExtArgs>
            result: $Utils.Optional<AcademicSessionCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      GuardianConsent: {
        payload: Prisma.$GuardianConsentPayload<ExtArgs>
        fields: Prisma.GuardianConsentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GuardianConsentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GuardianConsentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GuardianConsentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GuardianConsentPayload>
          }
          findFirst: {
            args: Prisma.GuardianConsentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GuardianConsentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GuardianConsentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GuardianConsentPayload>
          }
          findMany: {
            args: Prisma.GuardianConsentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GuardianConsentPayload>[]
          }
          create: {
            args: Prisma.GuardianConsentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GuardianConsentPayload>
          }
          createMany: {
            args: Prisma.GuardianConsentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GuardianConsentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GuardianConsentPayload>[]
          }
          delete: {
            args: Prisma.GuardianConsentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GuardianConsentPayload>
          }
          update: {
            args: Prisma.GuardianConsentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GuardianConsentPayload>
          }
          deleteMany: {
            args: Prisma.GuardianConsentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GuardianConsentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GuardianConsentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GuardianConsentPayload>[]
          }
          upsert: {
            args: Prisma.GuardianConsentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GuardianConsentPayload>
          }
          aggregate: {
            args: Prisma.GuardianConsentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGuardianConsent>
          }
          groupBy: {
            args: Prisma.GuardianConsentGroupByArgs<ExtArgs>
            result: $Utils.Optional<GuardianConsentGroupByOutputType>[]
          }
          count: {
            args: Prisma.GuardianConsentCountArgs<ExtArgs>
            result: $Utils.Optional<GuardianConsentCountAggregateOutputType> | number
          }
        }
      }
      ConsentRecord: {
        payload: Prisma.$ConsentRecordPayload<ExtArgs>
        fields: Prisma.ConsentRecordFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ConsentRecordFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentRecordPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ConsentRecordFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentRecordPayload>
          }
          findFirst: {
            args: Prisma.ConsentRecordFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentRecordPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ConsentRecordFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentRecordPayload>
          }
          findMany: {
            args: Prisma.ConsentRecordFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentRecordPayload>[]
          }
          create: {
            args: Prisma.ConsentRecordCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentRecordPayload>
          }
          createMany: {
            args: Prisma.ConsentRecordCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ConsentRecordCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentRecordPayload>[]
          }
          delete: {
            args: Prisma.ConsentRecordDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentRecordPayload>
          }
          update: {
            args: Prisma.ConsentRecordUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentRecordPayload>
          }
          deleteMany: {
            args: Prisma.ConsentRecordDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ConsentRecordUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ConsentRecordUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentRecordPayload>[]
          }
          upsert: {
            args: Prisma.ConsentRecordUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentRecordPayload>
          }
          aggregate: {
            args: Prisma.ConsentRecordAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateConsentRecord>
          }
          groupBy: {
            args: Prisma.ConsentRecordGroupByArgs<ExtArgs>
            result: $Utils.Optional<ConsentRecordGroupByOutputType>[]
          }
          count: {
            args: Prisma.ConsentRecordCountArgs<ExtArgs>
            result: $Utils.Optional<ConsentRecordCountAggregateOutputType> | number
          }
        }
      }
      Generation: {
        payload: Prisma.$GenerationPayload<ExtArgs>
        fields: Prisma.GenerationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GenerationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GenerationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GenerationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GenerationPayload>
          }
          findFirst: {
            args: Prisma.GenerationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GenerationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GenerationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GenerationPayload>
          }
          findMany: {
            args: Prisma.GenerationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GenerationPayload>[]
          }
          create: {
            args: Prisma.GenerationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GenerationPayload>
          }
          createMany: {
            args: Prisma.GenerationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GenerationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GenerationPayload>[]
          }
          delete: {
            args: Prisma.GenerationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GenerationPayload>
          }
          update: {
            args: Prisma.GenerationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GenerationPayload>
          }
          deleteMany: {
            args: Prisma.GenerationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GenerationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GenerationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GenerationPayload>[]
          }
          upsert: {
            args: Prisma.GenerationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GenerationPayload>
          }
          aggregate: {
            args: Prisma.GenerationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGeneration>
          }
          groupBy: {
            args: Prisma.GenerationGroupByArgs<ExtArgs>
            result: $Utils.Optional<GenerationGroupByOutputType>[]
          }
          count: {
            args: Prisma.GenerationCountArgs<ExtArgs>
            result: $Utils.Optional<GenerationCountAggregateOutputType> | number
          }
        }
      }
      Source: {
        payload: Prisma.$SourcePayload<ExtArgs>
        fields: Prisma.SourceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SourceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SourcePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SourceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SourcePayload>
          }
          findFirst: {
            args: Prisma.SourceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SourcePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SourceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SourcePayload>
          }
          findMany: {
            args: Prisma.SourceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SourcePayload>[]
          }
          create: {
            args: Prisma.SourceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SourcePayload>
          }
          createMany: {
            args: Prisma.SourceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SourceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SourcePayload>[]
          }
          delete: {
            args: Prisma.SourceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SourcePayload>
          }
          update: {
            args: Prisma.SourceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SourcePayload>
          }
          deleteMany: {
            args: Prisma.SourceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SourceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SourceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SourcePayload>[]
          }
          upsert: {
            args: Prisma.SourceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SourcePayload>
          }
          aggregate: {
            args: Prisma.SourceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSource>
          }
          groupBy: {
            args: Prisma.SourceGroupByArgs<ExtArgs>
            result: $Utils.Optional<SourceGroupByOutputType>[]
          }
          count: {
            args: Prisma.SourceCountArgs<ExtArgs>
            result: $Utils.Optional<SourceCountAggregateOutputType> | number
          }
        }
      }
      ResponseProvenance: {
        payload: Prisma.$ResponseProvenancePayload<ExtArgs>
        fields: Prisma.ResponseProvenanceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResponseProvenanceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResponseProvenancePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResponseProvenanceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResponseProvenancePayload>
          }
          findFirst: {
            args: Prisma.ResponseProvenanceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResponseProvenancePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResponseProvenanceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResponseProvenancePayload>
          }
          findMany: {
            args: Prisma.ResponseProvenanceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResponseProvenancePayload>[]
          }
          create: {
            args: Prisma.ResponseProvenanceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResponseProvenancePayload>
          }
          createMany: {
            args: Prisma.ResponseProvenanceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ResponseProvenanceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResponseProvenancePayload>[]
          }
          delete: {
            args: Prisma.ResponseProvenanceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResponseProvenancePayload>
          }
          update: {
            args: Prisma.ResponseProvenanceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResponseProvenancePayload>
          }
          deleteMany: {
            args: Prisma.ResponseProvenanceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResponseProvenanceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ResponseProvenanceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResponseProvenancePayload>[]
          }
          upsert: {
            args: Prisma.ResponseProvenanceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResponseProvenancePayload>
          }
          aggregate: {
            args: Prisma.ResponseProvenanceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResponseProvenance>
          }
          groupBy: {
            args: Prisma.ResponseProvenanceGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResponseProvenanceGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResponseProvenanceCountArgs<ExtArgs>
            result: $Utils.Optional<ResponseProvenanceCountAggregateOutputType> | number
          }
        }
      }
      DemandSignal: {
        payload: Prisma.$DemandSignalPayload<ExtArgs>
        fields: Prisma.DemandSignalFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DemandSignalFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandSignalPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DemandSignalFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandSignalPayload>
          }
          findFirst: {
            args: Prisma.DemandSignalFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandSignalPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DemandSignalFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandSignalPayload>
          }
          findMany: {
            args: Prisma.DemandSignalFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandSignalPayload>[]
          }
          create: {
            args: Prisma.DemandSignalCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandSignalPayload>
          }
          createMany: {
            args: Prisma.DemandSignalCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DemandSignalCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandSignalPayload>[]
          }
          delete: {
            args: Prisma.DemandSignalDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandSignalPayload>
          }
          update: {
            args: Prisma.DemandSignalUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandSignalPayload>
          }
          deleteMany: {
            args: Prisma.DemandSignalDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DemandSignalUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DemandSignalUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandSignalPayload>[]
          }
          upsert: {
            args: Prisma.DemandSignalUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandSignalPayload>
          }
          aggregate: {
            args: Prisma.DemandSignalAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDemandSignal>
          }
          groupBy: {
            args: Prisma.DemandSignalGroupByArgs<ExtArgs>
            result: $Utils.Optional<DemandSignalGroupByOutputType>[]
          }
          count: {
            args: Prisma.DemandSignalCountArgs<ExtArgs>
            result: $Utils.Optional<DemandSignalCountAggregateOutputType> | number
          }
        }
      }
      Waitlist: {
        payload: Prisma.$WaitlistPayload<ExtArgs>
        fields: Prisma.WaitlistFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WaitlistFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitlistPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WaitlistFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitlistPayload>
          }
          findFirst: {
            args: Prisma.WaitlistFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitlistPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WaitlistFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitlistPayload>
          }
          findMany: {
            args: Prisma.WaitlistFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitlistPayload>[]
          }
          create: {
            args: Prisma.WaitlistCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitlistPayload>
          }
          createMany: {
            args: Prisma.WaitlistCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WaitlistCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitlistPayload>[]
          }
          delete: {
            args: Prisma.WaitlistDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitlistPayload>
          }
          update: {
            args: Prisma.WaitlistUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitlistPayload>
          }
          deleteMany: {
            args: Prisma.WaitlistDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WaitlistUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WaitlistUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitlistPayload>[]
          }
          upsert: {
            args: Prisma.WaitlistUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaitlistPayload>
          }
          aggregate: {
            args: Prisma.WaitlistAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWaitlist>
          }
          groupBy: {
            args: Prisma.WaitlistGroupByArgs<ExtArgs>
            result: $Utils.Optional<WaitlistGroupByOutputType>[]
          }
          count: {
            args: Prisma.WaitlistCountArgs<ExtArgs>
            result: $Utils.Optional<WaitlistCountAggregateOutputType> | number
          }
        }
      }
      PDFTemplate: {
        payload: Prisma.$PDFTemplatePayload<ExtArgs>
        fields: Prisma.PDFTemplateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PDFTemplateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PDFTemplatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PDFTemplateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PDFTemplatePayload>
          }
          findFirst: {
            args: Prisma.PDFTemplateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PDFTemplatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PDFTemplateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PDFTemplatePayload>
          }
          findMany: {
            args: Prisma.PDFTemplateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PDFTemplatePayload>[]
          }
          create: {
            args: Prisma.PDFTemplateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PDFTemplatePayload>
          }
          createMany: {
            args: Prisma.PDFTemplateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PDFTemplateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PDFTemplatePayload>[]
          }
          delete: {
            args: Prisma.PDFTemplateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PDFTemplatePayload>
          }
          update: {
            args: Prisma.PDFTemplateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PDFTemplatePayload>
          }
          deleteMany: {
            args: Prisma.PDFTemplateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PDFTemplateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PDFTemplateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PDFTemplatePayload>[]
          }
          upsert: {
            args: Prisma.PDFTemplateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PDFTemplatePayload>
          }
          aggregate: {
            args: Prisma.PDFTemplateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePDFTemplate>
          }
          groupBy: {
            args: Prisma.PDFTemplateGroupByArgs<ExtArgs>
            result: $Utils.Optional<PDFTemplateGroupByOutputType>[]
          }
          count: {
            args: Prisma.PDFTemplateCountArgs<ExtArgs>
            result: $Utils.Optional<PDFTemplateCountAggregateOutputType> | number
          }
        }
      }
      Conversation: {
        payload: Prisma.$ConversationPayload<ExtArgs>
        fields: Prisma.ConversationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ConversationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConversationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ConversationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConversationPayload>
          }
          findFirst: {
            args: Prisma.ConversationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConversationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ConversationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConversationPayload>
          }
          findMany: {
            args: Prisma.ConversationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConversationPayload>[]
          }
          create: {
            args: Prisma.ConversationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConversationPayload>
          }
          createMany: {
            args: Prisma.ConversationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ConversationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConversationPayload>[]
          }
          delete: {
            args: Prisma.ConversationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConversationPayload>
          }
          update: {
            args: Prisma.ConversationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConversationPayload>
          }
          deleteMany: {
            args: Prisma.ConversationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ConversationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ConversationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConversationPayload>[]
          }
          upsert: {
            args: Prisma.ConversationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConversationPayload>
          }
          aggregate: {
            args: Prisma.ConversationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateConversation>
          }
          groupBy: {
            args: Prisma.ConversationGroupByArgs<ExtArgs>
            result: $Utils.Optional<ConversationGroupByOutputType>[]
          }
          count: {
            args: Prisma.ConversationCountArgs<ExtArgs>
            result: $Utils.Optional<ConversationCountAggregateOutputType> | number
          }
        }
      }
      Message: {
        payload: Prisma.$MessagePayload<ExtArgs>
        fields: Prisma.MessageFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MessageFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MessageFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload>
          }
          findFirst: {
            args: Prisma.MessageFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MessageFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload>
          }
          findMany: {
            args: Prisma.MessageFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload>[]
          }
          create: {
            args: Prisma.MessageCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload>
          }
          createMany: {
            args: Prisma.MessageCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MessageCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload>[]
          }
          delete: {
            args: Prisma.MessageDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload>
          }
          update: {
            args: Prisma.MessageUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload>
          }
          deleteMany: {
            args: Prisma.MessageDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MessageUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MessageUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload>[]
          }
          upsert: {
            args: Prisma.MessageUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessagePayload>
          }
          aggregate: {
            args: Prisma.MessageAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMessage>
          }
          groupBy: {
            args: Prisma.MessageGroupByArgs<ExtArgs>
            result: $Utils.Optional<MessageGroupByOutputType>[]
          }
          count: {
            args: Prisma.MessageCountArgs<ExtArgs>
            result: $Utils.Optional<MessageCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    academicSession?: AcademicSessionOmit
    user?: UserOmit
    guardianConsent?: GuardianConsentOmit
    consentRecord?: ConsentRecordOmit
    generation?: GenerationOmit
    source?: SourceOmit
    responseProvenance?: ResponseProvenanceOmit
    demandSignal?: DemandSignalOmit
    waitlist?: WaitlistOmit
    pDFTemplate?: PDFTemplateOmit
    conversation?: ConversationOmit
    message?: MessageOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type AcademicSessionCountOutputType
   */

  export type AcademicSessionCountOutputType = {
    users: number
  }

  export type AcademicSessionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | AcademicSessionCountOutputTypeCountUsersArgs
  }

  // Custom InputTypes
  /**
   * AcademicSessionCountOutputType without action
   */
  export type AcademicSessionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicSessionCountOutputType
     */
    select?: AcademicSessionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AcademicSessionCountOutputType without action
   */
  export type AcademicSessionCountOutputTypeCountUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    generations: number
    consents: number
    sources: number
    conversations: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    generations?: boolean | UserCountOutputTypeCountGenerationsArgs
    consents?: boolean | UserCountOutputTypeCountConsentsArgs
    sources?: boolean | UserCountOutputTypeCountSourcesArgs
    conversations?: boolean | UserCountOutputTypeCountConversationsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountGenerationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GenerationWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountConsentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ConsentRecordWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSourcesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SourceWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountConversationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ConversationWhereInput
  }


  /**
   * Count Type GenerationCountOutputType
   */

  export type GenerationCountOutputType = {
    provenance: number
  }

  export type GenerationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    provenance?: boolean | GenerationCountOutputTypeCountProvenanceArgs
  }

  // Custom InputTypes
  /**
   * GenerationCountOutputType without action
   */
  export type GenerationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GenerationCountOutputType
     */
    select?: GenerationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * GenerationCountOutputType without action
   */
  export type GenerationCountOutputTypeCountProvenanceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResponseProvenanceWhereInput
  }


  /**
   * Count Type SourceCountOutputType
   */

  export type SourceCountOutputType = {
    provenance: number
  }

  export type SourceCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    provenance?: boolean | SourceCountOutputTypeCountProvenanceArgs
  }

  // Custom InputTypes
  /**
   * SourceCountOutputType without action
   */
  export type SourceCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SourceCountOutputType
     */
    select?: SourceCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SourceCountOutputType without action
   */
  export type SourceCountOutputTypeCountProvenanceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResponseProvenanceWhereInput
  }


  /**
   * Count Type ConversationCountOutputType
   */

  export type ConversationCountOutputType = {
    messages: number
  }

  export type ConversationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    messages?: boolean | ConversationCountOutputTypeCountMessagesArgs
  }

  // Custom InputTypes
  /**
   * ConversationCountOutputType without action
   */
  export type ConversationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConversationCountOutputType
     */
    select?: ConversationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ConversationCountOutputType without action
   */
  export type ConversationCountOutputTypeCountMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MessageWhereInput
  }


  /**
   * Count Type MessageCountOutputType
   */

  export type MessageCountOutputType = {
    provenance: number
  }

  export type MessageCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    provenance?: boolean | MessageCountOutputTypeCountProvenanceArgs
  }

  // Custom InputTypes
  /**
   * MessageCountOutputType without action
   */
  export type MessageCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageCountOutputType
     */
    select?: MessageCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MessageCountOutputType without action
   */
  export type MessageCountOutputTypeCountProvenanceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResponseProvenanceWhereInput
  }


  /**
   * Models
   */

  /**
   * Model AcademicSession
   */

  export type AggregateAcademicSession = {
    _count: AcademicSessionCountAggregateOutputType | null
    _min: AcademicSessionMinAggregateOutputType | null
    _max: AcademicSessionMaxAggregateOutputType | null
  }

  export type AcademicSessionMinAggregateOutputType = {
    id: string | null
    label: string | null
    startsOn: Date | null
    endsOn: Date | null
    isCurrent: boolean | null
  }

  export type AcademicSessionMaxAggregateOutputType = {
    id: string | null
    label: string | null
    startsOn: Date | null
    endsOn: Date | null
    isCurrent: boolean | null
  }

  export type AcademicSessionCountAggregateOutputType = {
    id: number
    label: number
    startsOn: number
    endsOn: number
    isCurrent: number
    _all: number
  }


  export type AcademicSessionMinAggregateInputType = {
    id?: true
    label?: true
    startsOn?: true
    endsOn?: true
    isCurrent?: true
  }

  export type AcademicSessionMaxAggregateInputType = {
    id?: true
    label?: true
    startsOn?: true
    endsOn?: true
    isCurrent?: true
  }

  export type AcademicSessionCountAggregateInputType = {
    id?: true
    label?: true
    startsOn?: true
    endsOn?: true
    isCurrent?: true
    _all?: true
  }

  export type AcademicSessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AcademicSession to aggregate.
     */
    where?: AcademicSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AcademicSessions to fetch.
     */
    orderBy?: AcademicSessionOrderByWithRelationInput | AcademicSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AcademicSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AcademicSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AcademicSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AcademicSessions
    **/
    _count?: true | AcademicSessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AcademicSessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AcademicSessionMaxAggregateInputType
  }

  export type GetAcademicSessionAggregateType<T extends AcademicSessionAggregateArgs> = {
        [P in keyof T & keyof AggregateAcademicSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAcademicSession[P]>
      : GetScalarType<T[P], AggregateAcademicSession[P]>
  }




  export type AcademicSessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AcademicSessionWhereInput
    orderBy?: AcademicSessionOrderByWithAggregationInput | AcademicSessionOrderByWithAggregationInput[]
    by: AcademicSessionScalarFieldEnum[] | AcademicSessionScalarFieldEnum
    having?: AcademicSessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AcademicSessionCountAggregateInputType | true
    _min?: AcademicSessionMinAggregateInputType
    _max?: AcademicSessionMaxAggregateInputType
  }

  export type AcademicSessionGroupByOutputType = {
    id: string
    label: string
    startsOn: Date
    endsOn: Date
    isCurrent: boolean
    _count: AcademicSessionCountAggregateOutputType | null
    _min: AcademicSessionMinAggregateOutputType | null
    _max: AcademicSessionMaxAggregateOutputType | null
  }

  type GetAcademicSessionGroupByPayload<T extends AcademicSessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AcademicSessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AcademicSessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AcademicSessionGroupByOutputType[P]>
            : GetScalarType<T[P], AcademicSessionGroupByOutputType[P]>
        }
      >
    >


  export type AcademicSessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    label?: boolean
    startsOn?: boolean
    endsOn?: boolean
    isCurrent?: boolean
    users?: boolean | AcademicSession$usersArgs<ExtArgs>
    _count?: boolean | AcademicSessionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["academicSession"]>

  export type AcademicSessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    label?: boolean
    startsOn?: boolean
    endsOn?: boolean
    isCurrent?: boolean
  }, ExtArgs["result"]["academicSession"]>

  export type AcademicSessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    label?: boolean
    startsOn?: boolean
    endsOn?: boolean
    isCurrent?: boolean
  }, ExtArgs["result"]["academicSession"]>

  export type AcademicSessionSelectScalar = {
    id?: boolean
    label?: boolean
    startsOn?: boolean
    endsOn?: boolean
    isCurrent?: boolean
  }

  export type AcademicSessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "label" | "startsOn" | "endsOn" | "isCurrent", ExtArgs["result"]["academicSession"]>
  export type AcademicSessionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | AcademicSession$usersArgs<ExtArgs>
    _count?: boolean | AcademicSessionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AcademicSessionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type AcademicSessionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $AcademicSessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AcademicSession"
    objects: {
      users: Prisma.$UserPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      label: string
      startsOn: Date
      endsOn: Date
      isCurrent: boolean
    }, ExtArgs["result"]["academicSession"]>
    composites: {}
  }

  type AcademicSessionGetPayload<S extends boolean | null | undefined | AcademicSessionDefaultArgs> = $Result.GetResult<Prisma.$AcademicSessionPayload, S>

  type AcademicSessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AcademicSessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AcademicSessionCountAggregateInputType | true
    }

  export interface AcademicSessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AcademicSession'], meta: { name: 'AcademicSession' } }
    /**
     * Find zero or one AcademicSession that matches the filter.
     * @param {AcademicSessionFindUniqueArgs} args - Arguments to find a AcademicSession
     * @example
     * // Get one AcademicSession
     * const academicSession = await prisma.academicSession.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AcademicSessionFindUniqueArgs>(args: SelectSubset<T, AcademicSessionFindUniqueArgs<ExtArgs>>): Prisma__AcademicSessionClient<$Result.GetResult<Prisma.$AcademicSessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AcademicSession that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AcademicSessionFindUniqueOrThrowArgs} args - Arguments to find a AcademicSession
     * @example
     * // Get one AcademicSession
     * const academicSession = await prisma.academicSession.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AcademicSessionFindUniqueOrThrowArgs>(args: SelectSubset<T, AcademicSessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AcademicSessionClient<$Result.GetResult<Prisma.$AcademicSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AcademicSession that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicSessionFindFirstArgs} args - Arguments to find a AcademicSession
     * @example
     * // Get one AcademicSession
     * const academicSession = await prisma.academicSession.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AcademicSessionFindFirstArgs>(args?: SelectSubset<T, AcademicSessionFindFirstArgs<ExtArgs>>): Prisma__AcademicSessionClient<$Result.GetResult<Prisma.$AcademicSessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AcademicSession that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicSessionFindFirstOrThrowArgs} args - Arguments to find a AcademicSession
     * @example
     * // Get one AcademicSession
     * const academicSession = await prisma.academicSession.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AcademicSessionFindFirstOrThrowArgs>(args?: SelectSubset<T, AcademicSessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__AcademicSessionClient<$Result.GetResult<Prisma.$AcademicSessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AcademicSessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicSessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AcademicSessions
     * const academicSessions = await prisma.academicSession.findMany()
     * 
     * // Get first 10 AcademicSessions
     * const academicSessions = await prisma.academicSession.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const academicSessionWithIdOnly = await prisma.academicSession.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AcademicSessionFindManyArgs>(args?: SelectSubset<T, AcademicSessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AcademicSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AcademicSession.
     * @param {AcademicSessionCreateArgs} args - Arguments to create a AcademicSession.
     * @example
     * // Create one AcademicSession
     * const AcademicSession = await prisma.academicSession.create({
     *   data: {
     *     // ... data to create a AcademicSession
     *   }
     * })
     * 
     */
    create<T extends AcademicSessionCreateArgs>(args: SelectSubset<T, AcademicSessionCreateArgs<ExtArgs>>): Prisma__AcademicSessionClient<$Result.GetResult<Prisma.$AcademicSessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AcademicSessions.
     * @param {AcademicSessionCreateManyArgs} args - Arguments to create many AcademicSessions.
     * @example
     * // Create many AcademicSessions
     * const academicSession = await prisma.academicSession.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AcademicSessionCreateManyArgs>(args?: SelectSubset<T, AcademicSessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AcademicSessions and returns the data saved in the database.
     * @param {AcademicSessionCreateManyAndReturnArgs} args - Arguments to create many AcademicSessions.
     * @example
     * // Create many AcademicSessions
     * const academicSession = await prisma.academicSession.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AcademicSessions and only return the `id`
     * const academicSessionWithIdOnly = await prisma.academicSession.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AcademicSessionCreateManyAndReturnArgs>(args?: SelectSubset<T, AcademicSessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AcademicSessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AcademicSession.
     * @param {AcademicSessionDeleteArgs} args - Arguments to delete one AcademicSession.
     * @example
     * // Delete one AcademicSession
     * const AcademicSession = await prisma.academicSession.delete({
     *   where: {
     *     // ... filter to delete one AcademicSession
     *   }
     * })
     * 
     */
    delete<T extends AcademicSessionDeleteArgs>(args: SelectSubset<T, AcademicSessionDeleteArgs<ExtArgs>>): Prisma__AcademicSessionClient<$Result.GetResult<Prisma.$AcademicSessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AcademicSession.
     * @param {AcademicSessionUpdateArgs} args - Arguments to update one AcademicSession.
     * @example
     * // Update one AcademicSession
     * const academicSession = await prisma.academicSession.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AcademicSessionUpdateArgs>(args: SelectSubset<T, AcademicSessionUpdateArgs<ExtArgs>>): Prisma__AcademicSessionClient<$Result.GetResult<Prisma.$AcademicSessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AcademicSessions.
     * @param {AcademicSessionDeleteManyArgs} args - Arguments to filter AcademicSessions to delete.
     * @example
     * // Delete a few AcademicSessions
     * const { count } = await prisma.academicSession.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AcademicSessionDeleteManyArgs>(args?: SelectSubset<T, AcademicSessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AcademicSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicSessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AcademicSessions
     * const academicSession = await prisma.academicSession.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AcademicSessionUpdateManyArgs>(args: SelectSubset<T, AcademicSessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AcademicSessions and returns the data updated in the database.
     * @param {AcademicSessionUpdateManyAndReturnArgs} args - Arguments to update many AcademicSessions.
     * @example
     * // Update many AcademicSessions
     * const academicSession = await prisma.academicSession.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AcademicSessions and only return the `id`
     * const academicSessionWithIdOnly = await prisma.academicSession.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AcademicSessionUpdateManyAndReturnArgs>(args: SelectSubset<T, AcademicSessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AcademicSessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AcademicSession.
     * @param {AcademicSessionUpsertArgs} args - Arguments to update or create a AcademicSession.
     * @example
     * // Update or create a AcademicSession
     * const academicSession = await prisma.academicSession.upsert({
     *   create: {
     *     // ... data to create a AcademicSession
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AcademicSession we want to update
     *   }
     * })
     */
    upsert<T extends AcademicSessionUpsertArgs>(args: SelectSubset<T, AcademicSessionUpsertArgs<ExtArgs>>): Prisma__AcademicSessionClient<$Result.GetResult<Prisma.$AcademicSessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AcademicSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicSessionCountArgs} args - Arguments to filter AcademicSessions to count.
     * @example
     * // Count the number of AcademicSessions
     * const count = await prisma.academicSession.count({
     *   where: {
     *     // ... the filter for the AcademicSessions we want to count
     *   }
     * })
    **/
    count<T extends AcademicSessionCountArgs>(
      args?: Subset<T, AcademicSessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AcademicSessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AcademicSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicSessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AcademicSessionAggregateArgs>(args: Subset<T, AcademicSessionAggregateArgs>): Prisma.PrismaPromise<GetAcademicSessionAggregateType<T>>

    /**
     * Group by AcademicSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AcademicSessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AcademicSessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AcademicSessionGroupByArgs['orderBy'] }
        : { orderBy?: AcademicSessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AcademicSessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAcademicSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AcademicSession model
   */
  readonly fields: AcademicSessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AcademicSession.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AcademicSessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends AcademicSession$usersArgs<ExtArgs> = {}>(args?: Subset<T, AcademicSession$usersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AcademicSession model
   */
  interface AcademicSessionFieldRefs {
    readonly id: FieldRef<"AcademicSession", 'String'>
    readonly label: FieldRef<"AcademicSession", 'String'>
    readonly startsOn: FieldRef<"AcademicSession", 'DateTime'>
    readonly endsOn: FieldRef<"AcademicSession", 'DateTime'>
    readonly isCurrent: FieldRef<"AcademicSession", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * AcademicSession findUnique
   */
  export type AcademicSessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicSession
     */
    select?: AcademicSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicSession
     */
    omit?: AcademicSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicSessionInclude<ExtArgs> | null
    /**
     * Filter, which AcademicSession to fetch.
     */
    where: AcademicSessionWhereUniqueInput
  }

  /**
   * AcademicSession findUniqueOrThrow
   */
  export type AcademicSessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicSession
     */
    select?: AcademicSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicSession
     */
    omit?: AcademicSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicSessionInclude<ExtArgs> | null
    /**
     * Filter, which AcademicSession to fetch.
     */
    where: AcademicSessionWhereUniqueInput
  }

  /**
   * AcademicSession findFirst
   */
  export type AcademicSessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicSession
     */
    select?: AcademicSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicSession
     */
    omit?: AcademicSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicSessionInclude<ExtArgs> | null
    /**
     * Filter, which AcademicSession to fetch.
     */
    where?: AcademicSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AcademicSessions to fetch.
     */
    orderBy?: AcademicSessionOrderByWithRelationInput | AcademicSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AcademicSessions.
     */
    cursor?: AcademicSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AcademicSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AcademicSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AcademicSessions.
     */
    distinct?: AcademicSessionScalarFieldEnum | AcademicSessionScalarFieldEnum[]
  }

  /**
   * AcademicSession findFirstOrThrow
   */
  export type AcademicSessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicSession
     */
    select?: AcademicSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicSession
     */
    omit?: AcademicSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicSessionInclude<ExtArgs> | null
    /**
     * Filter, which AcademicSession to fetch.
     */
    where?: AcademicSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AcademicSessions to fetch.
     */
    orderBy?: AcademicSessionOrderByWithRelationInput | AcademicSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AcademicSessions.
     */
    cursor?: AcademicSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AcademicSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AcademicSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AcademicSessions.
     */
    distinct?: AcademicSessionScalarFieldEnum | AcademicSessionScalarFieldEnum[]
  }

  /**
   * AcademicSession findMany
   */
  export type AcademicSessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicSession
     */
    select?: AcademicSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicSession
     */
    omit?: AcademicSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicSessionInclude<ExtArgs> | null
    /**
     * Filter, which AcademicSessions to fetch.
     */
    where?: AcademicSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AcademicSessions to fetch.
     */
    orderBy?: AcademicSessionOrderByWithRelationInput | AcademicSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AcademicSessions.
     */
    cursor?: AcademicSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AcademicSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AcademicSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AcademicSessions.
     */
    distinct?: AcademicSessionScalarFieldEnum | AcademicSessionScalarFieldEnum[]
  }

  /**
   * AcademicSession create
   */
  export type AcademicSessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicSession
     */
    select?: AcademicSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicSession
     */
    omit?: AcademicSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicSessionInclude<ExtArgs> | null
    /**
     * The data needed to create a AcademicSession.
     */
    data: XOR<AcademicSessionCreateInput, AcademicSessionUncheckedCreateInput>
  }

  /**
   * AcademicSession createMany
   */
  export type AcademicSessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AcademicSessions.
     */
    data: AcademicSessionCreateManyInput | AcademicSessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AcademicSession createManyAndReturn
   */
  export type AcademicSessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicSession
     */
    select?: AcademicSessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicSession
     */
    omit?: AcademicSessionOmit<ExtArgs> | null
    /**
     * The data used to create many AcademicSessions.
     */
    data: AcademicSessionCreateManyInput | AcademicSessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AcademicSession update
   */
  export type AcademicSessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicSession
     */
    select?: AcademicSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicSession
     */
    omit?: AcademicSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicSessionInclude<ExtArgs> | null
    /**
     * The data needed to update a AcademicSession.
     */
    data: XOR<AcademicSessionUpdateInput, AcademicSessionUncheckedUpdateInput>
    /**
     * Choose, which AcademicSession to update.
     */
    where: AcademicSessionWhereUniqueInput
  }

  /**
   * AcademicSession updateMany
   */
  export type AcademicSessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AcademicSessions.
     */
    data: XOR<AcademicSessionUpdateManyMutationInput, AcademicSessionUncheckedUpdateManyInput>
    /**
     * Filter which AcademicSessions to update
     */
    where?: AcademicSessionWhereInput
    /**
     * Limit how many AcademicSessions to update.
     */
    limit?: number
  }

  /**
   * AcademicSession updateManyAndReturn
   */
  export type AcademicSessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicSession
     */
    select?: AcademicSessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicSession
     */
    omit?: AcademicSessionOmit<ExtArgs> | null
    /**
     * The data used to update AcademicSessions.
     */
    data: XOR<AcademicSessionUpdateManyMutationInput, AcademicSessionUncheckedUpdateManyInput>
    /**
     * Filter which AcademicSessions to update
     */
    where?: AcademicSessionWhereInput
    /**
     * Limit how many AcademicSessions to update.
     */
    limit?: number
  }

  /**
   * AcademicSession upsert
   */
  export type AcademicSessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicSession
     */
    select?: AcademicSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicSession
     */
    omit?: AcademicSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicSessionInclude<ExtArgs> | null
    /**
     * The filter to search for the AcademicSession to update in case it exists.
     */
    where: AcademicSessionWhereUniqueInput
    /**
     * In case the AcademicSession found by the `where` argument doesn't exist, create a new AcademicSession with this data.
     */
    create: XOR<AcademicSessionCreateInput, AcademicSessionUncheckedCreateInput>
    /**
     * In case the AcademicSession was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AcademicSessionUpdateInput, AcademicSessionUncheckedUpdateInput>
  }

  /**
   * AcademicSession delete
   */
  export type AcademicSessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicSession
     */
    select?: AcademicSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicSession
     */
    omit?: AcademicSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicSessionInclude<ExtArgs> | null
    /**
     * Filter which AcademicSession to delete.
     */
    where: AcademicSessionWhereUniqueInput
  }

  /**
   * AcademicSession deleteMany
   */
  export type AcademicSessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AcademicSessions to delete
     */
    where?: AcademicSessionWhereInput
    /**
     * Limit how many AcademicSessions to delete.
     */
    limit?: number
  }

  /**
   * AcademicSession.users
   */
  export type AcademicSession$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * AcademicSession without action
   */
  export type AcademicSessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicSession
     */
    select?: AcademicSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicSession
     */
    omit?: AcademicSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicSessionInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    generationsUsed: number | null
  }

  export type UserSumAggregateOutputType = {
    generationsUsed: number | null
  }

  export type UserMinAggregateOutputType = {
    clerkId: string | null
    email: string | null
    username: string | null
    university: string | null
    department: string | null
    level: $Enums.AcademicLevel | null
    levelSessionId: string | null
    levelConfirmedAt: Date | null
    dateOfBirth: Date | null
    ageCategory: $Enums.AgeCategory | null
    guardianRequired: boolean | null
    planTier: string | null
    generationsUsed: number | null
    isWaitlisted: boolean | null
    createdAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    clerkId: string | null
    email: string | null
    username: string | null
    university: string | null
    department: string | null
    level: $Enums.AcademicLevel | null
    levelSessionId: string | null
    levelConfirmedAt: Date | null
    dateOfBirth: Date | null
    ageCategory: $Enums.AgeCategory | null
    guardianRequired: boolean | null
    planTier: string | null
    generationsUsed: number | null
    isWaitlisted: boolean | null
    createdAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    clerkId: number
    email: number
    username: number
    university: number
    department: number
    level: number
    levelSessionId: number
    levelConfirmedAt: number
    dateOfBirth: number
    ageCategory: number
    guardianRequired: number
    planTier: number
    generationsUsed: number
    isWaitlisted: number
    createdAt: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    generationsUsed?: true
  }

  export type UserSumAggregateInputType = {
    generationsUsed?: true
  }

  export type UserMinAggregateInputType = {
    clerkId?: true
    email?: true
    username?: true
    university?: true
    department?: true
    level?: true
    levelSessionId?: true
    levelConfirmedAt?: true
    dateOfBirth?: true
    ageCategory?: true
    guardianRequired?: true
    planTier?: true
    generationsUsed?: true
    isWaitlisted?: true
    createdAt?: true
  }

  export type UserMaxAggregateInputType = {
    clerkId?: true
    email?: true
    username?: true
    university?: true
    department?: true
    level?: true
    levelSessionId?: true
    levelConfirmedAt?: true
    dateOfBirth?: true
    ageCategory?: true
    guardianRequired?: true
    planTier?: true
    generationsUsed?: true
    isWaitlisted?: true
    createdAt?: true
  }

  export type UserCountAggregateInputType = {
    clerkId?: true
    email?: true
    username?: true
    university?: true
    department?: true
    level?: true
    levelSessionId?: true
    levelConfirmedAt?: true
    dateOfBirth?: true
    ageCategory?: true
    guardianRequired?: true
    planTier?: true
    generationsUsed?: true
    isWaitlisted?: true
    createdAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    clerkId: string
    email: string
    username: string
    university: string | null
    department: string
    level: $Enums.AcademicLevel
    levelSessionId: string | null
    levelConfirmedAt: Date | null
    dateOfBirth: Date
    ageCategory: $Enums.AgeCategory
    guardianRequired: boolean
    planTier: string | null
    generationsUsed: number
    isWaitlisted: boolean
    createdAt: Date | null
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    clerkId?: boolean
    email?: boolean
    username?: boolean
    university?: boolean
    department?: boolean
    level?: boolean
    levelSessionId?: boolean
    levelConfirmedAt?: boolean
    dateOfBirth?: boolean
    ageCategory?: boolean
    guardianRequired?: boolean
    planTier?: boolean
    generationsUsed?: boolean
    isWaitlisted?: boolean
    createdAt?: boolean
    levelSession?: boolean | User$levelSessionArgs<ExtArgs>
    generations?: boolean | User$generationsArgs<ExtArgs>
    consents?: boolean | User$consentsArgs<ExtArgs>
    guardian?: boolean | User$guardianArgs<ExtArgs>
    sources?: boolean | User$sourcesArgs<ExtArgs>
    conversations?: boolean | User$conversationsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    clerkId?: boolean
    email?: boolean
    username?: boolean
    university?: boolean
    department?: boolean
    level?: boolean
    levelSessionId?: boolean
    levelConfirmedAt?: boolean
    dateOfBirth?: boolean
    ageCategory?: boolean
    guardianRequired?: boolean
    planTier?: boolean
    generationsUsed?: boolean
    isWaitlisted?: boolean
    createdAt?: boolean
    levelSession?: boolean | User$levelSessionArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    clerkId?: boolean
    email?: boolean
    username?: boolean
    university?: boolean
    department?: boolean
    level?: boolean
    levelSessionId?: boolean
    levelConfirmedAt?: boolean
    dateOfBirth?: boolean
    ageCategory?: boolean
    guardianRequired?: boolean
    planTier?: boolean
    generationsUsed?: boolean
    isWaitlisted?: boolean
    createdAt?: boolean
    levelSession?: boolean | User$levelSessionArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    clerkId?: boolean
    email?: boolean
    username?: boolean
    university?: boolean
    department?: boolean
    level?: boolean
    levelSessionId?: boolean
    levelConfirmedAt?: boolean
    dateOfBirth?: boolean
    ageCategory?: boolean
    guardianRequired?: boolean
    planTier?: boolean
    generationsUsed?: boolean
    isWaitlisted?: boolean
    createdAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"clerkId" | "email" | "username" | "university" | "department" | "level" | "levelSessionId" | "levelConfirmedAt" | "dateOfBirth" | "ageCategory" | "guardianRequired" | "planTier" | "generationsUsed" | "isWaitlisted" | "createdAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    levelSession?: boolean | User$levelSessionArgs<ExtArgs>
    generations?: boolean | User$generationsArgs<ExtArgs>
    consents?: boolean | User$consentsArgs<ExtArgs>
    guardian?: boolean | User$guardianArgs<ExtArgs>
    sources?: boolean | User$sourcesArgs<ExtArgs>
    conversations?: boolean | User$conversationsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    levelSession?: boolean | User$levelSessionArgs<ExtArgs>
  }
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    levelSession?: boolean | User$levelSessionArgs<ExtArgs>
  }

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      levelSession: Prisma.$AcademicSessionPayload<ExtArgs> | null
      generations: Prisma.$GenerationPayload<ExtArgs>[]
      consents: Prisma.$ConsentRecordPayload<ExtArgs>[]
      guardian: Prisma.$GuardianConsentPayload<ExtArgs> | null
      sources: Prisma.$SourcePayload<ExtArgs>[]
      conversations: Prisma.$ConversationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      clerkId: string
      email: string
      username: string
      university: string | null
      department: string
      level: $Enums.AcademicLevel
      levelSessionId: string | null
      levelConfirmedAt: Date | null
      dateOfBirth: Date
      ageCategory: $Enums.AgeCategory
      guardianRequired: boolean
      planTier: string | null
      generationsUsed: number
      isWaitlisted: boolean
      createdAt: Date | null
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `clerkId`
     * const userWithClerkIdOnly = await prisma.user.findMany({ select: { clerkId: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `clerkId`
     * const userWithClerkIdOnly = await prisma.user.createManyAndReturn({
     *   select: { clerkId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `clerkId`
     * const userWithClerkIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { clerkId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    levelSession<T extends User$levelSessionArgs<ExtArgs> = {}>(args?: Subset<T, User$levelSessionArgs<ExtArgs>>): Prisma__AcademicSessionClient<$Result.GetResult<Prisma.$AcademicSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    generations<T extends User$generationsArgs<ExtArgs> = {}>(args?: Subset<T, User$generationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GenerationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    consents<T extends User$consentsArgs<ExtArgs> = {}>(args?: Subset<T, User$consentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConsentRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    guardian<T extends User$guardianArgs<ExtArgs> = {}>(args?: Subset<T, User$guardianArgs<ExtArgs>>): Prisma__GuardianConsentClient<$Result.GetResult<Prisma.$GuardianConsentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    sources<T extends User$sourcesArgs<ExtArgs> = {}>(args?: Subset<T, User$sourcesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SourcePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    conversations<T extends User$conversationsArgs<ExtArgs> = {}>(args?: Subset<T, User$conversationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConversationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly clerkId: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly username: FieldRef<"User", 'String'>
    readonly university: FieldRef<"User", 'String'>
    readonly department: FieldRef<"User", 'String'>
    readonly level: FieldRef<"User", 'AcademicLevel'>
    readonly levelSessionId: FieldRef<"User", 'String'>
    readonly levelConfirmedAt: FieldRef<"User", 'DateTime'>
    readonly dateOfBirth: FieldRef<"User", 'DateTime'>
    readonly ageCategory: FieldRef<"User", 'AgeCategory'>
    readonly guardianRequired: FieldRef<"User", 'Boolean'>
    readonly planTier: FieldRef<"User", 'String'>
    readonly generationsUsed: FieldRef<"User", 'Int'>
    readonly isWaitlisted: FieldRef<"User", 'Boolean'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.levelSession
   */
  export type User$levelSessionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AcademicSession
     */
    select?: AcademicSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AcademicSession
     */
    omit?: AcademicSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AcademicSessionInclude<ExtArgs> | null
    where?: AcademicSessionWhereInput
  }

  /**
   * User.generations
   */
  export type User$generationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Generation
     */
    select?: GenerationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Generation
     */
    omit?: GenerationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GenerationInclude<ExtArgs> | null
    where?: GenerationWhereInput
    orderBy?: GenerationOrderByWithRelationInput | GenerationOrderByWithRelationInput[]
    cursor?: GenerationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: GenerationScalarFieldEnum | GenerationScalarFieldEnum[]
  }

  /**
   * User.consents
   */
  export type User$consentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentRecord
     */
    select?: ConsentRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentRecord
     */
    omit?: ConsentRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConsentRecordInclude<ExtArgs> | null
    where?: ConsentRecordWhereInput
    orderBy?: ConsentRecordOrderByWithRelationInput | ConsentRecordOrderByWithRelationInput[]
    cursor?: ConsentRecordWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ConsentRecordScalarFieldEnum | ConsentRecordScalarFieldEnum[]
  }

  /**
   * User.guardian
   */
  export type User$guardianArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GuardianConsent
     */
    select?: GuardianConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GuardianConsent
     */
    omit?: GuardianConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GuardianConsentInclude<ExtArgs> | null
    where?: GuardianConsentWhereInput
  }

  /**
   * User.sources
   */
  export type User$sourcesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Source
     */
    select?: SourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Source
     */
    omit?: SourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SourceInclude<ExtArgs> | null
    where?: SourceWhereInput
    orderBy?: SourceOrderByWithRelationInput | SourceOrderByWithRelationInput[]
    cursor?: SourceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SourceScalarFieldEnum | SourceScalarFieldEnum[]
  }

  /**
   * User.conversations
   */
  export type User$conversationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Conversation
     */
    select?: ConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Conversation
     */
    omit?: ConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConversationInclude<ExtArgs> | null
    where?: ConversationWhereInput
    orderBy?: ConversationOrderByWithRelationInput | ConversationOrderByWithRelationInput[]
    cursor?: ConversationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ConversationScalarFieldEnum | ConversationScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model GuardianConsent
   */

  export type AggregateGuardianConsent = {
    _count: GuardianConsentCountAggregateOutputType | null
    _min: GuardianConsentMinAggregateOutputType | null
    _max: GuardianConsentMaxAggregateOutputType | null
  }

  export type GuardianConsentMinAggregateOutputType = {
    id: string | null
    userId: string | null
    guardianEmail: string | null
    status: $Enums.GuardianStatus | null
    tokenHash: string | null
    requestedAt: Date | null
    respondedAt: Date | null
  }

  export type GuardianConsentMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    guardianEmail: string | null
    status: $Enums.GuardianStatus | null
    tokenHash: string | null
    requestedAt: Date | null
    respondedAt: Date | null
  }

  export type GuardianConsentCountAggregateOutputType = {
    id: number
    userId: number
    guardianEmail: number
    status: number
    tokenHash: number
    requestedAt: number
    respondedAt: number
    _all: number
  }


  export type GuardianConsentMinAggregateInputType = {
    id?: true
    userId?: true
    guardianEmail?: true
    status?: true
    tokenHash?: true
    requestedAt?: true
    respondedAt?: true
  }

  export type GuardianConsentMaxAggregateInputType = {
    id?: true
    userId?: true
    guardianEmail?: true
    status?: true
    tokenHash?: true
    requestedAt?: true
    respondedAt?: true
  }

  export type GuardianConsentCountAggregateInputType = {
    id?: true
    userId?: true
    guardianEmail?: true
    status?: true
    tokenHash?: true
    requestedAt?: true
    respondedAt?: true
    _all?: true
  }

  export type GuardianConsentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GuardianConsent to aggregate.
     */
    where?: GuardianConsentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GuardianConsents to fetch.
     */
    orderBy?: GuardianConsentOrderByWithRelationInput | GuardianConsentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GuardianConsentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GuardianConsents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GuardianConsents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GuardianConsents
    **/
    _count?: true | GuardianConsentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GuardianConsentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GuardianConsentMaxAggregateInputType
  }

  export type GetGuardianConsentAggregateType<T extends GuardianConsentAggregateArgs> = {
        [P in keyof T & keyof AggregateGuardianConsent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGuardianConsent[P]>
      : GetScalarType<T[P], AggregateGuardianConsent[P]>
  }




  export type GuardianConsentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GuardianConsentWhereInput
    orderBy?: GuardianConsentOrderByWithAggregationInput | GuardianConsentOrderByWithAggregationInput[]
    by: GuardianConsentScalarFieldEnum[] | GuardianConsentScalarFieldEnum
    having?: GuardianConsentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GuardianConsentCountAggregateInputType | true
    _min?: GuardianConsentMinAggregateInputType
    _max?: GuardianConsentMaxAggregateInputType
  }

  export type GuardianConsentGroupByOutputType = {
    id: string
    userId: string
    guardianEmail: string
    status: $Enums.GuardianStatus
    tokenHash: string
    requestedAt: Date
    respondedAt: Date | null
    _count: GuardianConsentCountAggregateOutputType | null
    _min: GuardianConsentMinAggregateOutputType | null
    _max: GuardianConsentMaxAggregateOutputType | null
  }

  type GetGuardianConsentGroupByPayload<T extends GuardianConsentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GuardianConsentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GuardianConsentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GuardianConsentGroupByOutputType[P]>
            : GetScalarType<T[P], GuardianConsentGroupByOutputType[P]>
        }
      >
    >


  export type GuardianConsentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    guardianEmail?: boolean
    status?: boolean
    tokenHash?: boolean
    requestedAt?: boolean
    respondedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["guardianConsent"]>

  export type GuardianConsentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    guardianEmail?: boolean
    status?: boolean
    tokenHash?: boolean
    requestedAt?: boolean
    respondedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["guardianConsent"]>

  export type GuardianConsentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    guardianEmail?: boolean
    status?: boolean
    tokenHash?: boolean
    requestedAt?: boolean
    respondedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["guardianConsent"]>

  export type GuardianConsentSelectScalar = {
    id?: boolean
    userId?: boolean
    guardianEmail?: boolean
    status?: boolean
    tokenHash?: boolean
    requestedAt?: boolean
    respondedAt?: boolean
  }

  export type GuardianConsentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "guardianEmail" | "status" | "tokenHash" | "requestedAt" | "respondedAt", ExtArgs["result"]["guardianConsent"]>
  export type GuardianConsentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type GuardianConsentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type GuardianConsentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $GuardianConsentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GuardianConsent"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      guardianEmail: string
      status: $Enums.GuardianStatus
      tokenHash: string
      requestedAt: Date
      respondedAt: Date | null
    }, ExtArgs["result"]["guardianConsent"]>
    composites: {}
  }

  type GuardianConsentGetPayload<S extends boolean | null | undefined | GuardianConsentDefaultArgs> = $Result.GetResult<Prisma.$GuardianConsentPayload, S>

  type GuardianConsentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GuardianConsentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GuardianConsentCountAggregateInputType | true
    }

  export interface GuardianConsentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GuardianConsent'], meta: { name: 'GuardianConsent' } }
    /**
     * Find zero or one GuardianConsent that matches the filter.
     * @param {GuardianConsentFindUniqueArgs} args - Arguments to find a GuardianConsent
     * @example
     * // Get one GuardianConsent
     * const guardianConsent = await prisma.guardianConsent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GuardianConsentFindUniqueArgs>(args: SelectSubset<T, GuardianConsentFindUniqueArgs<ExtArgs>>): Prisma__GuardianConsentClient<$Result.GetResult<Prisma.$GuardianConsentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one GuardianConsent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GuardianConsentFindUniqueOrThrowArgs} args - Arguments to find a GuardianConsent
     * @example
     * // Get one GuardianConsent
     * const guardianConsent = await prisma.guardianConsent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GuardianConsentFindUniqueOrThrowArgs>(args: SelectSubset<T, GuardianConsentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GuardianConsentClient<$Result.GetResult<Prisma.$GuardianConsentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GuardianConsent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GuardianConsentFindFirstArgs} args - Arguments to find a GuardianConsent
     * @example
     * // Get one GuardianConsent
     * const guardianConsent = await prisma.guardianConsent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GuardianConsentFindFirstArgs>(args?: SelectSubset<T, GuardianConsentFindFirstArgs<ExtArgs>>): Prisma__GuardianConsentClient<$Result.GetResult<Prisma.$GuardianConsentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GuardianConsent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GuardianConsentFindFirstOrThrowArgs} args - Arguments to find a GuardianConsent
     * @example
     * // Get one GuardianConsent
     * const guardianConsent = await prisma.guardianConsent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GuardianConsentFindFirstOrThrowArgs>(args?: SelectSubset<T, GuardianConsentFindFirstOrThrowArgs<ExtArgs>>): Prisma__GuardianConsentClient<$Result.GetResult<Prisma.$GuardianConsentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more GuardianConsents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GuardianConsentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GuardianConsents
     * const guardianConsents = await prisma.guardianConsent.findMany()
     * 
     * // Get first 10 GuardianConsents
     * const guardianConsents = await prisma.guardianConsent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const guardianConsentWithIdOnly = await prisma.guardianConsent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GuardianConsentFindManyArgs>(args?: SelectSubset<T, GuardianConsentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GuardianConsentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a GuardianConsent.
     * @param {GuardianConsentCreateArgs} args - Arguments to create a GuardianConsent.
     * @example
     * // Create one GuardianConsent
     * const GuardianConsent = await prisma.guardianConsent.create({
     *   data: {
     *     // ... data to create a GuardianConsent
     *   }
     * })
     * 
     */
    create<T extends GuardianConsentCreateArgs>(args: SelectSubset<T, GuardianConsentCreateArgs<ExtArgs>>): Prisma__GuardianConsentClient<$Result.GetResult<Prisma.$GuardianConsentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many GuardianConsents.
     * @param {GuardianConsentCreateManyArgs} args - Arguments to create many GuardianConsents.
     * @example
     * // Create many GuardianConsents
     * const guardianConsent = await prisma.guardianConsent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GuardianConsentCreateManyArgs>(args?: SelectSubset<T, GuardianConsentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GuardianConsents and returns the data saved in the database.
     * @param {GuardianConsentCreateManyAndReturnArgs} args - Arguments to create many GuardianConsents.
     * @example
     * // Create many GuardianConsents
     * const guardianConsent = await prisma.guardianConsent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GuardianConsents and only return the `id`
     * const guardianConsentWithIdOnly = await prisma.guardianConsent.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GuardianConsentCreateManyAndReturnArgs>(args?: SelectSubset<T, GuardianConsentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GuardianConsentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a GuardianConsent.
     * @param {GuardianConsentDeleteArgs} args - Arguments to delete one GuardianConsent.
     * @example
     * // Delete one GuardianConsent
     * const GuardianConsent = await prisma.guardianConsent.delete({
     *   where: {
     *     // ... filter to delete one GuardianConsent
     *   }
     * })
     * 
     */
    delete<T extends GuardianConsentDeleteArgs>(args: SelectSubset<T, GuardianConsentDeleteArgs<ExtArgs>>): Prisma__GuardianConsentClient<$Result.GetResult<Prisma.$GuardianConsentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one GuardianConsent.
     * @param {GuardianConsentUpdateArgs} args - Arguments to update one GuardianConsent.
     * @example
     * // Update one GuardianConsent
     * const guardianConsent = await prisma.guardianConsent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GuardianConsentUpdateArgs>(args: SelectSubset<T, GuardianConsentUpdateArgs<ExtArgs>>): Prisma__GuardianConsentClient<$Result.GetResult<Prisma.$GuardianConsentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more GuardianConsents.
     * @param {GuardianConsentDeleteManyArgs} args - Arguments to filter GuardianConsents to delete.
     * @example
     * // Delete a few GuardianConsents
     * const { count } = await prisma.guardianConsent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GuardianConsentDeleteManyArgs>(args?: SelectSubset<T, GuardianConsentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GuardianConsents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GuardianConsentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GuardianConsents
     * const guardianConsent = await prisma.guardianConsent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GuardianConsentUpdateManyArgs>(args: SelectSubset<T, GuardianConsentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GuardianConsents and returns the data updated in the database.
     * @param {GuardianConsentUpdateManyAndReturnArgs} args - Arguments to update many GuardianConsents.
     * @example
     * // Update many GuardianConsents
     * const guardianConsent = await prisma.guardianConsent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more GuardianConsents and only return the `id`
     * const guardianConsentWithIdOnly = await prisma.guardianConsent.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends GuardianConsentUpdateManyAndReturnArgs>(args: SelectSubset<T, GuardianConsentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GuardianConsentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one GuardianConsent.
     * @param {GuardianConsentUpsertArgs} args - Arguments to update or create a GuardianConsent.
     * @example
     * // Update or create a GuardianConsent
     * const guardianConsent = await prisma.guardianConsent.upsert({
     *   create: {
     *     // ... data to create a GuardianConsent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GuardianConsent we want to update
     *   }
     * })
     */
    upsert<T extends GuardianConsentUpsertArgs>(args: SelectSubset<T, GuardianConsentUpsertArgs<ExtArgs>>): Prisma__GuardianConsentClient<$Result.GetResult<Prisma.$GuardianConsentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of GuardianConsents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GuardianConsentCountArgs} args - Arguments to filter GuardianConsents to count.
     * @example
     * // Count the number of GuardianConsents
     * const count = await prisma.guardianConsent.count({
     *   where: {
     *     // ... the filter for the GuardianConsents we want to count
     *   }
     * })
    **/
    count<T extends GuardianConsentCountArgs>(
      args?: Subset<T, GuardianConsentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GuardianConsentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GuardianConsent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GuardianConsentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GuardianConsentAggregateArgs>(args: Subset<T, GuardianConsentAggregateArgs>): Prisma.PrismaPromise<GetGuardianConsentAggregateType<T>>

    /**
     * Group by GuardianConsent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GuardianConsentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GuardianConsentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GuardianConsentGroupByArgs['orderBy'] }
        : { orderBy?: GuardianConsentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GuardianConsentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGuardianConsentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GuardianConsent model
   */
  readonly fields: GuardianConsentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GuardianConsent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GuardianConsentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the GuardianConsent model
   */
  interface GuardianConsentFieldRefs {
    readonly id: FieldRef<"GuardianConsent", 'String'>
    readonly userId: FieldRef<"GuardianConsent", 'String'>
    readonly guardianEmail: FieldRef<"GuardianConsent", 'String'>
    readonly status: FieldRef<"GuardianConsent", 'GuardianStatus'>
    readonly tokenHash: FieldRef<"GuardianConsent", 'String'>
    readonly requestedAt: FieldRef<"GuardianConsent", 'DateTime'>
    readonly respondedAt: FieldRef<"GuardianConsent", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * GuardianConsent findUnique
   */
  export type GuardianConsentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GuardianConsent
     */
    select?: GuardianConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GuardianConsent
     */
    omit?: GuardianConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GuardianConsentInclude<ExtArgs> | null
    /**
     * Filter, which GuardianConsent to fetch.
     */
    where: GuardianConsentWhereUniqueInput
  }

  /**
   * GuardianConsent findUniqueOrThrow
   */
  export type GuardianConsentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GuardianConsent
     */
    select?: GuardianConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GuardianConsent
     */
    omit?: GuardianConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GuardianConsentInclude<ExtArgs> | null
    /**
     * Filter, which GuardianConsent to fetch.
     */
    where: GuardianConsentWhereUniqueInput
  }

  /**
   * GuardianConsent findFirst
   */
  export type GuardianConsentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GuardianConsent
     */
    select?: GuardianConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GuardianConsent
     */
    omit?: GuardianConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GuardianConsentInclude<ExtArgs> | null
    /**
     * Filter, which GuardianConsent to fetch.
     */
    where?: GuardianConsentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GuardianConsents to fetch.
     */
    orderBy?: GuardianConsentOrderByWithRelationInput | GuardianConsentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GuardianConsents.
     */
    cursor?: GuardianConsentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GuardianConsents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GuardianConsents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GuardianConsents.
     */
    distinct?: GuardianConsentScalarFieldEnum | GuardianConsentScalarFieldEnum[]
  }

  /**
   * GuardianConsent findFirstOrThrow
   */
  export type GuardianConsentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GuardianConsent
     */
    select?: GuardianConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GuardianConsent
     */
    omit?: GuardianConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GuardianConsentInclude<ExtArgs> | null
    /**
     * Filter, which GuardianConsent to fetch.
     */
    where?: GuardianConsentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GuardianConsents to fetch.
     */
    orderBy?: GuardianConsentOrderByWithRelationInput | GuardianConsentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GuardianConsents.
     */
    cursor?: GuardianConsentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GuardianConsents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GuardianConsents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GuardianConsents.
     */
    distinct?: GuardianConsentScalarFieldEnum | GuardianConsentScalarFieldEnum[]
  }

  /**
   * GuardianConsent findMany
   */
  export type GuardianConsentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GuardianConsent
     */
    select?: GuardianConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GuardianConsent
     */
    omit?: GuardianConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GuardianConsentInclude<ExtArgs> | null
    /**
     * Filter, which GuardianConsents to fetch.
     */
    where?: GuardianConsentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GuardianConsents to fetch.
     */
    orderBy?: GuardianConsentOrderByWithRelationInput | GuardianConsentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GuardianConsents.
     */
    cursor?: GuardianConsentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GuardianConsents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GuardianConsents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GuardianConsents.
     */
    distinct?: GuardianConsentScalarFieldEnum | GuardianConsentScalarFieldEnum[]
  }

  /**
   * GuardianConsent create
   */
  export type GuardianConsentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GuardianConsent
     */
    select?: GuardianConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GuardianConsent
     */
    omit?: GuardianConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GuardianConsentInclude<ExtArgs> | null
    /**
     * The data needed to create a GuardianConsent.
     */
    data: XOR<GuardianConsentCreateInput, GuardianConsentUncheckedCreateInput>
  }

  /**
   * GuardianConsent createMany
   */
  export type GuardianConsentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GuardianConsents.
     */
    data: GuardianConsentCreateManyInput | GuardianConsentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GuardianConsent createManyAndReturn
   */
  export type GuardianConsentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GuardianConsent
     */
    select?: GuardianConsentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GuardianConsent
     */
    omit?: GuardianConsentOmit<ExtArgs> | null
    /**
     * The data used to create many GuardianConsents.
     */
    data: GuardianConsentCreateManyInput | GuardianConsentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GuardianConsentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * GuardianConsent update
   */
  export type GuardianConsentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GuardianConsent
     */
    select?: GuardianConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GuardianConsent
     */
    omit?: GuardianConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GuardianConsentInclude<ExtArgs> | null
    /**
     * The data needed to update a GuardianConsent.
     */
    data: XOR<GuardianConsentUpdateInput, GuardianConsentUncheckedUpdateInput>
    /**
     * Choose, which GuardianConsent to update.
     */
    where: GuardianConsentWhereUniqueInput
  }

  /**
   * GuardianConsent updateMany
   */
  export type GuardianConsentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GuardianConsents.
     */
    data: XOR<GuardianConsentUpdateManyMutationInput, GuardianConsentUncheckedUpdateManyInput>
    /**
     * Filter which GuardianConsents to update
     */
    where?: GuardianConsentWhereInput
    /**
     * Limit how many GuardianConsents to update.
     */
    limit?: number
  }

  /**
   * GuardianConsent updateManyAndReturn
   */
  export type GuardianConsentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GuardianConsent
     */
    select?: GuardianConsentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GuardianConsent
     */
    omit?: GuardianConsentOmit<ExtArgs> | null
    /**
     * The data used to update GuardianConsents.
     */
    data: XOR<GuardianConsentUpdateManyMutationInput, GuardianConsentUncheckedUpdateManyInput>
    /**
     * Filter which GuardianConsents to update
     */
    where?: GuardianConsentWhereInput
    /**
     * Limit how many GuardianConsents to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GuardianConsentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * GuardianConsent upsert
   */
  export type GuardianConsentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GuardianConsent
     */
    select?: GuardianConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GuardianConsent
     */
    omit?: GuardianConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GuardianConsentInclude<ExtArgs> | null
    /**
     * The filter to search for the GuardianConsent to update in case it exists.
     */
    where: GuardianConsentWhereUniqueInput
    /**
     * In case the GuardianConsent found by the `where` argument doesn't exist, create a new GuardianConsent with this data.
     */
    create: XOR<GuardianConsentCreateInput, GuardianConsentUncheckedCreateInput>
    /**
     * In case the GuardianConsent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GuardianConsentUpdateInput, GuardianConsentUncheckedUpdateInput>
  }

  /**
   * GuardianConsent delete
   */
  export type GuardianConsentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GuardianConsent
     */
    select?: GuardianConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GuardianConsent
     */
    omit?: GuardianConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GuardianConsentInclude<ExtArgs> | null
    /**
     * Filter which GuardianConsent to delete.
     */
    where: GuardianConsentWhereUniqueInput
  }

  /**
   * GuardianConsent deleteMany
   */
  export type GuardianConsentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GuardianConsents to delete
     */
    where?: GuardianConsentWhereInput
    /**
     * Limit how many GuardianConsents to delete.
     */
    limit?: number
  }

  /**
   * GuardianConsent without action
   */
  export type GuardianConsentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GuardianConsent
     */
    select?: GuardianConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GuardianConsent
     */
    omit?: GuardianConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GuardianConsentInclude<ExtArgs> | null
  }


  /**
   * Model ConsentRecord
   */

  export type AggregateConsentRecord = {
    _count: ConsentRecordCountAggregateOutputType | null
    _min: ConsentRecordMinAggregateOutputType | null
    _max: ConsentRecordMaxAggregateOutputType | null
  }

  export type ConsentRecordMinAggregateOutputType = {
    id: string | null
    userId: string | null
    anonymousId: string | null
    document: $Enums.ConsentDocument | null
    version: string | null
    accepted: boolean | null
    acceptedAt: Date | null
    ipHash: string | null
    userAgent: string | null
  }

  export type ConsentRecordMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    anonymousId: string | null
    document: $Enums.ConsentDocument | null
    version: string | null
    accepted: boolean | null
    acceptedAt: Date | null
    ipHash: string | null
    userAgent: string | null
  }

  export type ConsentRecordCountAggregateOutputType = {
    id: number
    userId: number
    anonymousId: number
    document: number
    version: number
    accepted: number
    acceptedAt: number
    ipHash: number
    userAgent: number
    _all: number
  }


  export type ConsentRecordMinAggregateInputType = {
    id?: true
    userId?: true
    anonymousId?: true
    document?: true
    version?: true
    accepted?: true
    acceptedAt?: true
    ipHash?: true
    userAgent?: true
  }

  export type ConsentRecordMaxAggregateInputType = {
    id?: true
    userId?: true
    anonymousId?: true
    document?: true
    version?: true
    accepted?: true
    acceptedAt?: true
    ipHash?: true
    userAgent?: true
  }

  export type ConsentRecordCountAggregateInputType = {
    id?: true
    userId?: true
    anonymousId?: true
    document?: true
    version?: true
    accepted?: true
    acceptedAt?: true
    ipHash?: true
    userAgent?: true
    _all?: true
  }

  export type ConsentRecordAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ConsentRecord to aggregate.
     */
    where?: ConsentRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConsentRecords to fetch.
     */
    orderBy?: ConsentRecordOrderByWithRelationInput | ConsentRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ConsentRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConsentRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConsentRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ConsentRecords
    **/
    _count?: true | ConsentRecordCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ConsentRecordMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ConsentRecordMaxAggregateInputType
  }

  export type GetConsentRecordAggregateType<T extends ConsentRecordAggregateArgs> = {
        [P in keyof T & keyof AggregateConsentRecord]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateConsentRecord[P]>
      : GetScalarType<T[P], AggregateConsentRecord[P]>
  }




  export type ConsentRecordGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ConsentRecordWhereInput
    orderBy?: ConsentRecordOrderByWithAggregationInput | ConsentRecordOrderByWithAggregationInput[]
    by: ConsentRecordScalarFieldEnum[] | ConsentRecordScalarFieldEnum
    having?: ConsentRecordScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ConsentRecordCountAggregateInputType | true
    _min?: ConsentRecordMinAggregateInputType
    _max?: ConsentRecordMaxAggregateInputType
  }

  export type ConsentRecordGroupByOutputType = {
    id: string
    userId: string | null
    anonymousId: string | null
    document: $Enums.ConsentDocument
    version: string
    accepted: boolean
    acceptedAt: Date
    ipHash: string | null
    userAgent: string | null
    _count: ConsentRecordCountAggregateOutputType | null
    _min: ConsentRecordMinAggregateOutputType | null
    _max: ConsentRecordMaxAggregateOutputType | null
  }

  type GetConsentRecordGroupByPayload<T extends ConsentRecordGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ConsentRecordGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ConsentRecordGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ConsentRecordGroupByOutputType[P]>
            : GetScalarType<T[P], ConsentRecordGroupByOutputType[P]>
        }
      >
    >


  export type ConsentRecordSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    anonymousId?: boolean
    document?: boolean
    version?: boolean
    accepted?: boolean
    acceptedAt?: boolean
    ipHash?: boolean
    userAgent?: boolean
    user?: boolean | ConsentRecord$userArgs<ExtArgs>
  }, ExtArgs["result"]["consentRecord"]>

  export type ConsentRecordSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    anonymousId?: boolean
    document?: boolean
    version?: boolean
    accepted?: boolean
    acceptedAt?: boolean
    ipHash?: boolean
    userAgent?: boolean
    user?: boolean | ConsentRecord$userArgs<ExtArgs>
  }, ExtArgs["result"]["consentRecord"]>

  export type ConsentRecordSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    anonymousId?: boolean
    document?: boolean
    version?: boolean
    accepted?: boolean
    acceptedAt?: boolean
    ipHash?: boolean
    userAgent?: boolean
    user?: boolean | ConsentRecord$userArgs<ExtArgs>
  }, ExtArgs["result"]["consentRecord"]>

  export type ConsentRecordSelectScalar = {
    id?: boolean
    userId?: boolean
    anonymousId?: boolean
    document?: boolean
    version?: boolean
    accepted?: boolean
    acceptedAt?: boolean
    ipHash?: boolean
    userAgent?: boolean
  }

  export type ConsentRecordOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "anonymousId" | "document" | "version" | "accepted" | "acceptedAt" | "ipHash" | "userAgent", ExtArgs["result"]["consentRecord"]>
  export type ConsentRecordInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | ConsentRecord$userArgs<ExtArgs>
  }
  export type ConsentRecordIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | ConsentRecord$userArgs<ExtArgs>
  }
  export type ConsentRecordIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | ConsentRecord$userArgs<ExtArgs>
  }

  export type $ConsentRecordPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ConsentRecord"
    objects: {
      user: Prisma.$UserPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string | null
      anonymousId: string | null
      document: $Enums.ConsentDocument
      version: string
      accepted: boolean
      acceptedAt: Date
      ipHash: string | null
      userAgent: string | null
    }, ExtArgs["result"]["consentRecord"]>
    composites: {}
  }

  type ConsentRecordGetPayload<S extends boolean | null | undefined | ConsentRecordDefaultArgs> = $Result.GetResult<Prisma.$ConsentRecordPayload, S>

  type ConsentRecordCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ConsentRecordFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ConsentRecordCountAggregateInputType | true
    }

  export interface ConsentRecordDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ConsentRecord'], meta: { name: 'ConsentRecord' } }
    /**
     * Find zero or one ConsentRecord that matches the filter.
     * @param {ConsentRecordFindUniqueArgs} args - Arguments to find a ConsentRecord
     * @example
     * // Get one ConsentRecord
     * const consentRecord = await prisma.consentRecord.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ConsentRecordFindUniqueArgs>(args: SelectSubset<T, ConsentRecordFindUniqueArgs<ExtArgs>>): Prisma__ConsentRecordClient<$Result.GetResult<Prisma.$ConsentRecordPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ConsentRecord that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ConsentRecordFindUniqueOrThrowArgs} args - Arguments to find a ConsentRecord
     * @example
     * // Get one ConsentRecord
     * const consentRecord = await prisma.consentRecord.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ConsentRecordFindUniqueOrThrowArgs>(args: SelectSubset<T, ConsentRecordFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ConsentRecordClient<$Result.GetResult<Prisma.$ConsentRecordPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ConsentRecord that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConsentRecordFindFirstArgs} args - Arguments to find a ConsentRecord
     * @example
     * // Get one ConsentRecord
     * const consentRecord = await prisma.consentRecord.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ConsentRecordFindFirstArgs>(args?: SelectSubset<T, ConsentRecordFindFirstArgs<ExtArgs>>): Prisma__ConsentRecordClient<$Result.GetResult<Prisma.$ConsentRecordPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ConsentRecord that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConsentRecordFindFirstOrThrowArgs} args - Arguments to find a ConsentRecord
     * @example
     * // Get one ConsentRecord
     * const consentRecord = await prisma.consentRecord.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ConsentRecordFindFirstOrThrowArgs>(args?: SelectSubset<T, ConsentRecordFindFirstOrThrowArgs<ExtArgs>>): Prisma__ConsentRecordClient<$Result.GetResult<Prisma.$ConsentRecordPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ConsentRecords that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConsentRecordFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ConsentRecords
     * const consentRecords = await prisma.consentRecord.findMany()
     * 
     * // Get first 10 ConsentRecords
     * const consentRecords = await prisma.consentRecord.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const consentRecordWithIdOnly = await prisma.consentRecord.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ConsentRecordFindManyArgs>(args?: SelectSubset<T, ConsentRecordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConsentRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ConsentRecord.
     * @param {ConsentRecordCreateArgs} args - Arguments to create a ConsentRecord.
     * @example
     * // Create one ConsentRecord
     * const ConsentRecord = await prisma.consentRecord.create({
     *   data: {
     *     // ... data to create a ConsentRecord
     *   }
     * })
     * 
     */
    create<T extends ConsentRecordCreateArgs>(args: SelectSubset<T, ConsentRecordCreateArgs<ExtArgs>>): Prisma__ConsentRecordClient<$Result.GetResult<Prisma.$ConsentRecordPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ConsentRecords.
     * @param {ConsentRecordCreateManyArgs} args - Arguments to create many ConsentRecords.
     * @example
     * // Create many ConsentRecords
     * const consentRecord = await prisma.consentRecord.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ConsentRecordCreateManyArgs>(args?: SelectSubset<T, ConsentRecordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ConsentRecords and returns the data saved in the database.
     * @param {ConsentRecordCreateManyAndReturnArgs} args - Arguments to create many ConsentRecords.
     * @example
     * // Create many ConsentRecords
     * const consentRecord = await prisma.consentRecord.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ConsentRecords and only return the `id`
     * const consentRecordWithIdOnly = await prisma.consentRecord.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ConsentRecordCreateManyAndReturnArgs>(args?: SelectSubset<T, ConsentRecordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConsentRecordPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ConsentRecord.
     * @param {ConsentRecordDeleteArgs} args - Arguments to delete one ConsentRecord.
     * @example
     * // Delete one ConsentRecord
     * const ConsentRecord = await prisma.consentRecord.delete({
     *   where: {
     *     // ... filter to delete one ConsentRecord
     *   }
     * })
     * 
     */
    delete<T extends ConsentRecordDeleteArgs>(args: SelectSubset<T, ConsentRecordDeleteArgs<ExtArgs>>): Prisma__ConsentRecordClient<$Result.GetResult<Prisma.$ConsentRecordPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ConsentRecord.
     * @param {ConsentRecordUpdateArgs} args - Arguments to update one ConsentRecord.
     * @example
     * // Update one ConsentRecord
     * const consentRecord = await prisma.consentRecord.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ConsentRecordUpdateArgs>(args: SelectSubset<T, ConsentRecordUpdateArgs<ExtArgs>>): Prisma__ConsentRecordClient<$Result.GetResult<Prisma.$ConsentRecordPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ConsentRecords.
     * @param {ConsentRecordDeleteManyArgs} args - Arguments to filter ConsentRecords to delete.
     * @example
     * // Delete a few ConsentRecords
     * const { count } = await prisma.consentRecord.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ConsentRecordDeleteManyArgs>(args?: SelectSubset<T, ConsentRecordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ConsentRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConsentRecordUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ConsentRecords
     * const consentRecord = await prisma.consentRecord.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ConsentRecordUpdateManyArgs>(args: SelectSubset<T, ConsentRecordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ConsentRecords and returns the data updated in the database.
     * @param {ConsentRecordUpdateManyAndReturnArgs} args - Arguments to update many ConsentRecords.
     * @example
     * // Update many ConsentRecords
     * const consentRecord = await prisma.consentRecord.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ConsentRecords and only return the `id`
     * const consentRecordWithIdOnly = await prisma.consentRecord.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ConsentRecordUpdateManyAndReturnArgs>(args: SelectSubset<T, ConsentRecordUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConsentRecordPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ConsentRecord.
     * @param {ConsentRecordUpsertArgs} args - Arguments to update or create a ConsentRecord.
     * @example
     * // Update or create a ConsentRecord
     * const consentRecord = await prisma.consentRecord.upsert({
     *   create: {
     *     // ... data to create a ConsentRecord
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ConsentRecord we want to update
     *   }
     * })
     */
    upsert<T extends ConsentRecordUpsertArgs>(args: SelectSubset<T, ConsentRecordUpsertArgs<ExtArgs>>): Prisma__ConsentRecordClient<$Result.GetResult<Prisma.$ConsentRecordPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ConsentRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConsentRecordCountArgs} args - Arguments to filter ConsentRecords to count.
     * @example
     * // Count the number of ConsentRecords
     * const count = await prisma.consentRecord.count({
     *   where: {
     *     // ... the filter for the ConsentRecords we want to count
     *   }
     * })
    **/
    count<T extends ConsentRecordCountArgs>(
      args?: Subset<T, ConsentRecordCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ConsentRecordCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ConsentRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConsentRecordAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ConsentRecordAggregateArgs>(args: Subset<T, ConsentRecordAggregateArgs>): Prisma.PrismaPromise<GetConsentRecordAggregateType<T>>

    /**
     * Group by ConsentRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConsentRecordGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ConsentRecordGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ConsentRecordGroupByArgs['orderBy'] }
        : { orderBy?: ConsentRecordGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ConsentRecordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetConsentRecordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ConsentRecord model
   */
  readonly fields: ConsentRecordFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ConsentRecord.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ConsentRecordClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends ConsentRecord$userArgs<ExtArgs> = {}>(args?: Subset<T, ConsentRecord$userArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ConsentRecord model
   */
  interface ConsentRecordFieldRefs {
    readonly id: FieldRef<"ConsentRecord", 'String'>
    readonly userId: FieldRef<"ConsentRecord", 'String'>
    readonly anonymousId: FieldRef<"ConsentRecord", 'String'>
    readonly document: FieldRef<"ConsentRecord", 'ConsentDocument'>
    readonly version: FieldRef<"ConsentRecord", 'String'>
    readonly accepted: FieldRef<"ConsentRecord", 'Boolean'>
    readonly acceptedAt: FieldRef<"ConsentRecord", 'DateTime'>
    readonly ipHash: FieldRef<"ConsentRecord", 'String'>
    readonly userAgent: FieldRef<"ConsentRecord", 'String'>
  }
    

  // Custom InputTypes
  /**
   * ConsentRecord findUnique
   */
  export type ConsentRecordFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentRecord
     */
    select?: ConsentRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentRecord
     */
    omit?: ConsentRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConsentRecordInclude<ExtArgs> | null
    /**
     * Filter, which ConsentRecord to fetch.
     */
    where: ConsentRecordWhereUniqueInput
  }

  /**
   * ConsentRecord findUniqueOrThrow
   */
  export type ConsentRecordFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentRecord
     */
    select?: ConsentRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentRecord
     */
    omit?: ConsentRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConsentRecordInclude<ExtArgs> | null
    /**
     * Filter, which ConsentRecord to fetch.
     */
    where: ConsentRecordWhereUniqueInput
  }

  /**
   * ConsentRecord findFirst
   */
  export type ConsentRecordFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentRecord
     */
    select?: ConsentRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentRecord
     */
    omit?: ConsentRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConsentRecordInclude<ExtArgs> | null
    /**
     * Filter, which ConsentRecord to fetch.
     */
    where?: ConsentRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConsentRecords to fetch.
     */
    orderBy?: ConsentRecordOrderByWithRelationInput | ConsentRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ConsentRecords.
     */
    cursor?: ConsentRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConsentRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConsentRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ConsentRecords.
     */
    distinct?: ConsentRecordScalarFieldEnum | ConsentRecordScalarFieldEnum[]
  }

  /**
   * ConsentRecord findFirstOrThrow
   */
  export type ConsentRecordFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentRecord
     */
    select?: ConsentRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentRecord
     */
    omit?: ConsentRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConsentRecordInclude<ExtArgs> | null
    /**
     * Filter, which ConsentRecord to fetch.
     */
    where?: ConsentRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConsentRecords to fetch.
     */
    orderBy?: ConsentRecordOrderByWithRelationInput | ConsentRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ConsentRecords.
     */
    cursor?: ConsentRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConsentRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConsentRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ConsentRecords.
     */
    distinct?: ConsentRecordScalarFieldEnum | ConsentRecordScalarFieldEnum[]
  }

  /**
   * ConsentRecord findMany
   */
  export type ConsentRecordFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentRecord
     */
    select?: ConsentRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentRecord
     */
    omit?: ConsentRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConsentRecordInclude<ExtArgs> | null
    /**
     * Filter, which ConsentRecords to fetch.
     */
    where?: ConsentRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConsentRecords to fetch.
     */
    orderBy?: ConsentRecordOrderByWithRelationInput | ConsentRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ConsentRecords.
     */
    cursor?: ConsentRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConsentRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConsentRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ConsentRecords.
     */
    distinct?: ConsentRecordScalarFieldEnum | ConsentRecordScalarFieldEnum[]
  }

  /**
   * ConsentRecord create
   */
  export type ConsentRecordCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentRecord
     */
    select?: ConsentRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentRecord
     */
    omit?: ConsentRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConsentRecordInclude<ExtArgs> | null
    /**
     * The data needed to create a ConsentRecord.
     */
    data: XOR<ConsentRecordCreateInput, ConsentRecordUncheckedCreateInput>
  }

  /**
   * ConsentRecord createMany
   */
  export type ConsentRecordCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ConsentRecords.
     */
    data: ConsentRecordCreateManyInput | ConsentRecordCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ConsentRecord createManyAndReturn
   */
  export type ConsentRecordCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentRecord
     */
    select?: ConsentRecordSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentRecord
     */
    omit?: ConsentRecordOmit<ExtArgs> | null
    /**
     * The data used to create many ConsentRecords.
     */
    data: ConsentRecordCreateManyInput | ConsentRecordCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConsentRecordIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ConsentRecord update
   */
  export type ConsentRecordUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentRecord
     */
    select?: ConsentRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentRecord
     */
    omit?: ConsentRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConsentRecordInclude<ExtArgs> | null
    /**
     * The data needed to update a ConsentRecord.
     */
    data: XOR<ConsentRecordUpdateInput, ConsentRecordUncheckedUpdateInput>
    /**
     * Choose, which ConsentRecord to update.
     */
    where: ConsentRecordWhereUniqueInput
  }

  /**
   * ConsentRecord updateMany
   */
  export type ConsentRecordUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ConsentRecords.
     */
    data: XOR<ConsentRecordUpdateManyMutationInput, ConsentRecordUncheckedUpdateManyInput>
    /**
     * Filter which ConsentRecords to update
     */
    where?: ConsentRecordWhereInput
    /**
     * Limit how many ConsentRecords to update.
     */
    limit?: number
  }

  /**
   * ConsentRecord updateManyAndReturn
   */
  export type ConsentRecordUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentRecord
     */
    select?: ConsentRecordSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentRecord
     */
    omit?: ConsentRecordOmit<ExtArgs> | null
    /**
     * The data used to update ConsentRecords.
     */
    data: XOR<ConsentRecordUpdateManyMutationInput, ConsentRecordUncheckedUpdateManyInput>
    /**
     * Filter which ConsentRecords to update
     */
    where?: ConsentRecordWhereInput
    /**
     * Limit how many ConsentRecords to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConsentRecordIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ConsentRecord upsert
   */
  export type ConsentRecordUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentRecord
     */
    select?: ConsentRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentRecord
     */
    omit?: ConsentRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConsentRecordInclude<ExtArgs> | null
    /**
     * The filter to search for the ConsentRecord to update in case it exists.
     */
    where: ConsentRecordWhereUniqueInput
    /**
     * In case the ConsentRecord found by the `where` argument doesn't exist, create a new ConsentRecord with this data.
     */
    create: XOR<ConsentRecordCreateInput, ConsentRecordUncheckedCreateInput>
    /**
     * In case the ConsentRecord was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ConsentRecordUpdateInput, ConsentRecordUncheckedUpdateInput>
  }

  /**
   * ConsentRecord delete
   */
  export type ConsentRecordDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentRecord
     */
    select?: ConsentRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentRecord
     */
    omit?: ConsentRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConsentRecordInclude<ExtArgs> | null
    /**
     * Filter which ConsentRecord to delete.
     */
    where: ConsentRecordWhereUniqueInput
  }

  /**
   * ConsentRecord deleteMany
   */
  export type ConsentRecordDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ConsentRecords to delete
     */
    where?: ConsentRecordWhereInput
    /**
     * Limit how many ConsentRecords to delete.
     */
    limit?: number
  }

  /**
   * ConsentRecord.user
   */
  export type ConsentRecord$userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * ConsentRecord without action
   */
  export type ConsentRecordDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentRecord
     */
    select?: ConsentRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentRecord
     */
    omit?: ConsentRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConsentRecordInclude<ExtArgs> | null
  }


  /**
   * Model Generation
   */

  export type AggregateGeneration = {
    _count: GenerationCountAggregateOutputType | null
    _avg: GenerationAvgAggregateOutputType | null
    _sum: GenerationSumAggregateOutputType | null
    _min: GenerationMinAggregateOutputType | null
    _max: GenerationMaxAggregateOutputType | null
  }

  export type GenerationAvgAggregateOutputType = {
    refinementCount: number | null
    maxRefinements: number | null
    inputTokens: number | null
    outputTokens: number | null
    costUsd: Decimal | null
  }

  export type GenerationSumAggregateOutputType = {
    refinementCount: number | null
    maxRefinements: number | null
    inputTokens: number | null
    outputTokens: number | null
    costUsd: Decimal | null
  }

  export type GenerationMinAggregateOutputType = {
    id: string | null
    studentId: string | null
    title: string | null
    prompt: string | null
    intent: string | null
    relateToDepartment: boolean | null
    refinementCount: number | null
    maxRefinements: number | null
    isCurrent: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    generatedContent: string | null
    status: $Enums.Status | null
    modelId: string | null
    evidenceState: string | null
    inputTokens: number | null
    outputTokens: number | null
    costUsd: Decimal | null
  }

  export type GenerationMaxAggregateOutputType = {
    id: string | null
    studentId: string | null
    title: string | null
    prompt: string | null
    intent: string | null
    relateToDepartment: boolean | null
    refinementCount: number | null
    maxRefinements: number | null
    isCurrent: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    generatedContent: string | null
    status: $Enums.Status | null
    modelId: string | null
    evidenceState: string | null
    inputTokens: number | null
    outputTokens: number | null
    costUsd: Decimal | null
  }

  export type GenerationCountAggregateOutputType = {
    id: number
    studentId: number
    title: number
    prompt: number
    intent: number
    relateToDepartment: number
    formatting: number
    refinementCount: number
    maxRefinements: number
    isCurrent: number
    createdAt: number
    updatedAt: number
    generatedContent: number
    status: number
    modelId: number
    evidenceState: number
    inputTokens: number
    outputTokens: number
    costUsd: number
    _all: number
  }


  export type GenerationAvgAggregateInputType = {
    refinementCount?: true
    maxRefinements?: true
    inputTokens?: true
    outputTokens?: true
    costUsd?: true
  }

  export type GenerationSumAggregateInputType = {
    refinementCount?: true
    maxRefinements?: true
    inputTokens?: true
    outputTokens?: true
    costUsd?: true
  }

  export type GenerationMinAggregateInputType = {
    id?: true
    studentId?: true
    title?: true
    prompt?: true
    intent?: true
    relateToDepartment?: true
    refinementCount?: true
    maxRefinements?: true
    isCurrent?: true
    createdAt?: true
    updatedAt?: true
    generatedContent?: true
    status?: true
    modelId?: true
    evidenceState?: true
    inputTokens?: true
    outputTokens?: true
    costUsd?: true
  }

  export type GenerationMaxAggregateInputType = {
    id?: true
    studentId?: true
    title?: true
    prompt?: true
    intent?: true
    relateToDepartment?: true
    refinementCount?: true
    maxRefinements?: true
    isCurrent?: true
    createdAt?: true
    updatedAt?: true
    generatedContent?: true
    status?: true
    modelId?: true
    evidenceState?: true
    inputTokens?: true
    outputTokens?: true
    costUsd?: true
  }

  export type GenerationCountAggregateInputType = {
    id?: true
    studentId?: true
    title?: true
    prompt?: true
    intent?: true
    relateToDepartment?: true
    formatting?: true
    refinementCount?: true
    maxRefinements?: true
    isCurrent?: true
    createdAt?: true
    updatedAt?: true
    generatedContent?: true
    status?: true
    modelId?: true
    evidenceState?: true
    inputTokens?: true
    outputTokens?: true
    costUsd?: true
    _all?: true
  }

  export type GenerationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Generation to aggregate.
     */
    where?: GenerationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Generations to fetch.
     */
    orderBy?: GenerationOrderByWithRelationInput | GenerationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GenerationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Generations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Generations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Generations
    **/
    _count?: true | GenerationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: GenerationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: GenerationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GenerationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GenerationMaxAggregateInputType
  }

  export type GetGenerationAggregateType<T extends GenerationAggregateArgs> = {
        [P in keyof T & keyof AggregateGeneration]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGeneration[P]>
      : GetScalarType<T[P], AggregateGeneration[P]>
  }




  export type GenerationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GenerationWhereInput
    orderBy?: GenerationOrderByWithAggregationInput | GenerationOrderByWithAggregationInput[]
    by: GenerationScalarFieldEnum[] | GenerationScalarFieldEnum
    having?: GenerationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GenerationCountAggregateInputType | true
    _avg?: GenerationAvgAggregateInputType
    _sum?: GenerationSumAggregateInputType
    _min?: GenerationMinAggregateInputType
    _max?: GenerationMaxAggregateInputType
  }

  export type GenerationGroupByOutputType = {
    id: string
    studentId: string | null
    title: string | null
    prompt: string
    intent: string
    relateToDepartment: boolean | null
    formatting: JsonValue
    refinementCount: number | null
    maxRefinements: number | null
    isCurrent: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    generatedContent: string
    status: $Enums.Status
    modelId: string | null
    evidenceState: string | null
    inputTokens: number | null
    outputTokens: number | null
    costUsd: Decimal | null
    _count: GenerationCountAggregateOutputType | null
    _avg: GenerationAvgAggregateOutputType | null
    _sum: GenerationSumAggregateOutputType | null
    _min: GenerationMinAggregateOutputType | null
    _max: GenerationMaxAggregateOutputType | null
  }

  type GetGenerationGroupByPayload<T extends GenerationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GenerationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GenerationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GenerationGroupByOutputType[P]>
            : GetScalarType<T[P], GenerationGroupByOutputType[P]>
        }
      >
    >


  export type GenerationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    studentId?: boolean
    title?: boolean
    prompt?: boolean
    intent?: boolean
    relateToDepartment?: boolean
    formatting?: boolean
    refinementCount?: boolean
    maxRefinements?: boolean
    isCurrent?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    generatedContent?: boolean
    status?: boolean
    modelId?: boolean
    evidenceState?: boolean
    inputTokens?: boolean
    outputTokens?: boolean
    costUsd?: boolean
    user?: boolean | Generation$userArgs<ExtArgs>
    provenance?: boolean | Generation$provenanceArgs<ExtArgs>
    _count?: boolean | GenerationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["generation"]>

  export type GenerationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    studentId?: boolean
    title?: boolean
    prompt?: boolean
    intent?: boolean
    relateToDepartment?: boolean
    formatting?: boolean
    refinementCount?: boolean
    maxRefinements?: boolean
    isCurrent?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    generatedContent?: boolean
    status?: boolean
    modelId?: boolean
    evidenceState?: boolean
    inputTokens?: boolean
    outputTokens?: boolean
    costUsd?: boolean
    user?: boolean | Generation$userArgs<ExtArgs>
  }, ExtArgs["result"]["generation"]>

  export type GenerationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    studentId?: boolean
    title?: boolean
    prompt?: boolean
    intent?: boolean
    relateToDepartment?: boolean
    formatting?: boolean
    refinementCount?: boolean
    maxRefinements?: boolean
    isCurrent?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    generatedContent?: boolean
    status?: boolean
    modelId?: boolean
    evidenceState?: boolean
    inputTokens?: boolean
    outputTokens?: boolean
    costUsd?: boolean
    user?: boolean | Generation$userArgs<ExtArgs>
  }, ExtArgs["result"]["generation"]>

  export type GenerationSelectScalar = {
    id?: boolean
    studentId?: boolean
    title?: boolean
    prompt?: boolean
    intent?: boolean
    relateToDepartment?: boolean
    formatting?: boolean
    refinementCount?: boolean
    maxRefinements?: boolean
    isCurrent?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    generatedContent?: boolean
    status?: boolean
    modelId?: boolean
    evidenceState?: boolean
    inputTokens?: boolean
    outputTokens?: boolean
    costUsd?: boolean
  }

  export type GenerationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "studentId" | "title" | "prompt" | "intent" | "relateToDepartment" | "formatting" | "refinementCount" | "maxRefinements" | "isCurrent" | "createdAt" | "updatedAt" | "generatedContent" | "status" | "modelId" | "evidenceState" | "inputTokens" | "outputTokens" | "costUsd", ExtArgs["result"]["generation"]>
  export type GenerationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | Generation$userArgs<ExtArgs>
    provenance?: boolean | Generation$provenanceArgs<ExtArgs>
    _count?: boolean | GenerationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type GenerationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | Generation$userArgs<ExtArgs>
  }
  export type GenerationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | Generation$userArgs<ExtArgs>
  }

  export type $GenerationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Generation"
    objects: {
      user: Prisma.$UserPayload<ExtArgs> | null
      provenance: Prisma.$ResponseProvenancePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      studentId: string | null
      title: string | null
      prompt: string
      intent: string
      relateToDepartment: boolean | null
      formatting: Prisma.JsonValue
      refinementCount: number | null
      maxRefinements: number | null
      isCurrent: boolean | null
      createdAt: Date | null
      updatedAt: Date | null
      generatedContent: string
      status: $Enums.Status
      modelId: string | null
      evidenceState: string | null
      inputTokens: number | null
      outputTokens: number | null
      costUsd: Prisma.Decimal | null
    }, ExtArgs["result"]["generation"]>
    composites: {}
  }

  type GenerationGetPayload<S extends boolean | null | undefined | GenerationDefaultArgs> = $Result.GetResult<Prisma.$GenerationPayload, S>

  type GenerationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GenerationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GenerationCountAggregateInputType | true
    }

  export interface GenerationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Generation'], meta: { name: 'Generation' } }
    /**
     * Find zero or one Generation that matches the filter.
     * @param {GenerationFindUniqueArgs} args - Arguments to find a Generation
     * @example
     * // Get one Generation
     * const generation = await prisma.generation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GenerationFindUniqueArgs>(args: SelectSubset<T, GenerationFindUniqueArgs<ExtArgs>>): Prisma__GenerationClient<$Result.GetResult<Prisma.$GenerationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Generation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GenerationFindUniqueOrThrowArgs} args - Arguments to find a Generation
     * @example
     * // Get one Generation
     * const generation = await prisma.generation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GenerationFindUniqueOrThrowArgs>(args: SelectSubset<T, GenerationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GenerationClient<$Result.GetResult<Prisma.$GenerationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Generation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GenerationFindFirstArgs} args - Arguments to find a Generation
     * @example
     * // Get one Generation
     * const generation = await prisma.generation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GenerationFindFirstArgs>(args?: SelectSubset<T, GenerationFindFirstArgs<ExtArgs>>): Prisma__GenerationClient<$Result.GetResult<Prisma.$GenerationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Generation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GenerationFindFirstOrThrowArgs} args - Arguments to find a Generation
     * @example
     * // Get one Generation
     * const generation = await prisma.generation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GenerationFindFirstOrThrowArgs>(args?: SelectSubset<T, GenerationFindFirstOrThrowArgs<ExtArgs>>): Prisma__GenerationClient<$Result.GetResult<Prisma.$GenerationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Generations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GenerationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Generations
     * const generations = await prisma.generation.findMany()
     * 
     * // Get first 10 Generations
     * const generations = await prisma.generation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const generationWithIdOnly = await prisma.generation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GenerationFindManyArgs>(args?: SelectSubset<T, GenerationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GenerationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Generation.
     * @param {GenerationCreateArgs} args - Arguments to create a Generation.
     * @example
     * // Create one Generation
     * const Generation = await prisma.generation.create({
     *   data: {
     *     // ... data to create a Generation
     *   }
     * })
     * 
     */
    create<T extends GenerationCreateArgs>(args: SelectSubset<T, GenerationCreateArgs<ExtArgs>>): Prisma__GenerationClient<$Result.GetResult<Prisma.$GenerationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Generations.
     * @param {GenerationCreateManyArgs} args - Arguments to create many Generations.
     * @example
     * // Create many Generations
     * const generation = await prisma.generation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GenerationCreateManyArgs>(args?: SelectSubset<T, GenerationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Generations and returns the data saved in the database.
     * @param {GenerationCreateManyAndReturnArgs} args - Arguments to create many Generations.
     * @example
     * // Create many Generations
     * const generation = await prisma.generation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Generations and only return the `id`
     * const generationWithIdOnly = await prisma.generation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GenerationCreateManyAndReturnArgs>(args?: SelectSubset<T, GenerationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GenerationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Generation.
     * @param {GenerationDeleteArgs} args - Arguments to delete one Generation.
     * @example
     * // Delete one Generation
     * const Generation = await prisma.generation.delete({
     *   where: {
     *     // ... filter to delete one Generation
     *   }
     * })
     * 
     */
    delete<T extends GenerationDeleteArgs>(args: SelectSubset<T, GenerationDeleteArgs<ExtArgs>>): Prisma__GenerationClient<$Result.GetResult<Prisma.$GenerationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Generation.
     * @param {GenerationUpdateArgs} args - Arguments to update one Generation.
     * @example
     * // Update one Generation
     * const generation = await prisma.generation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GenerationUpdateArgs>(args: SelectSubset<T, GenerationUpdateArgs<ExtArgs>>): Prisma__GenerationClient<$Result.GetResult<Prisma.$GenerationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Generations.
     * @param {GenerationDeleteManyArgs} args - Arguments to filter Generations to delete.
     * @example
     * // Delete a few Generations
     * const { count } = await prisma.generation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GenerationDeleteManyArgs>(args?: SelectSubset<T, GenerationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Generations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GenerationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Generations
     * const generation = await prisma.generation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GenerationUpdateManyArgs>(args: SelectSubset<T, GenerationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Generations and returns the data updated in the database.
     * @param {GenerationUpdateManyAndReturnArgs} args - Arguments to update many Generations.
     * @example
     * // Update many Generations
     * const generation = await prisma.generation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Generations and only return the `id`
     * const generationWithIdOnly = await prisma.generation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends GenerationUpdateManyAndReturnArgs>(args: SelectSubset<T, GenerationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GenerationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Generation.
     * @param {GenerationUpsertArgs} args - Arguments to update or create a Generation.
     * @example
     * // Update or create a Generation
     * const generation = await prisma.generation.upsert({
     *   create: {
     *     // ... data to create a Generation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Generation we want to update
     *   }
     * })
     */
    upsert<T extends GenerationUpsertArgs>(args: SelectSubset<T, GenerationUpsertArgs<ExtArgs>>): Prisma__GenerationClient<$Result.GetResult<Prisma.$GenerationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Generations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GenerationCountArgs} args - Arguments to filter Generations to count.
     * @example
     * // Count the number of Generations
     * const count = await prisma.generation.count({
     *   where: {
     *     // ... the filter for the Generations we want to count
     *   }
     * })
    **/
    count<T extends GenerationCountArgs>(
      args?: Subset<T, GenerationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GenerationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Generation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GenerationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GenerationAggregateArgs>(args: Subset<T, GenerationAggregateArgs>): Prisma.PrismaPromise<GetGenerationAggregateType<T>>

    /**
     * Group by Generation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GenerationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GenerationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GenerationGroupByArgs['orderBy'] }
        : { orderBy?: GenerationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GenerationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGenerationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Generation model
   */
  readonly fields: GenerationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Generation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GenerationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends Generation$userArgs<ExtArgs> = {}>(args?: Subset<T, Generation$userArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    provenance<T extends Generation$provenanceArgs<ExtArgs> = {}>(args?: Subset<T, Generation$provenanceArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResponseProvenancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Generation model
   */
  interface GenerationFieldRefs {
    readonly id: FieldRef<"Generation", 'String'>
    readonly studentId: FieldRef<"Generation", 'String'>
    readonly title: FieldRef<"Generation", 'String'>
    readonly prompt: FieldRef<"Generation", 'String'>
    readonly intent: FieldRef<"Generation", 'String'>
    readonly relateToDepartment: FieldRef<"Generation", 'Boolean'>
    readonly formatting: FieldRef<"Generation", 'Json'>
    readonly refinementCount: FieldRef<"Generation", 'Int'>
    readonly maxRefinements: FieldRef<"Generation", 'Int'>
    readonly isCurrent: FieldRef<"Generation", 'Boolean'>
    readonly createdAt: FieldRef<"Generation", 'DateTime'>
    readonly updatedAt: FieldRef<"Generation", 'DateTime'>
    readonly generatedContent: FieldRef<"Generation", 'String'>
    readonly status: FieldRef<"Generation", 'Status'>
    readonly modelId: FieldRef<"Generation", 'String'>
    readonly evidenceState: FieldRef<"Generation", 'String'>
    readonly inputTokens: FieldRef<"Generation", 'Int'>
    readonly outputTokens: FieldRef<"Generation", 'Int'>
    readonly costUsd: FieldRef<"Generation", 'Decimal'>
  }
    

  // Custom InputTypes
  /**
   * Generation findUnique
   */
  export type GenerationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Generation
     */
    select?: GenerationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Generation
     */
    omit?: GenerationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GenerationInclude<ExtArgs> | null
    /**
     * Filter, which Generation to fetch.
     */
    where: GenerationWhereUniqueInput
  }

  /**
   * Generation findUniqueOrThrow
   */
  export type GenerationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Generation
     */
    select?: GenerationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Generation
     */
    omit?: GenerationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GenerationInclude<ExtArgs> | null
    /**
     * Filter, which Generation to fetch.
     */
    where: GenerationWhereUniqueInput
  }

  /**
   * Generation findFirst
   */
  export type GenerationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Generation
     */
    select?: GenerationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Generation
     */
    omit?: GenerationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GenerationInclude<ExtArgs> | null
    /**
     * Filter, which Generation to fetch.
     */
    where?: GenerationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Generations to fetch.
     */
    orderBy?: GenerationOrderByWithRelationInput | GenerationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Generations.
     */
    cursor?: GenerationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Generations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Generations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Generations.
     */
    distinct?: GenerationScalarFieldEnum | GenerationScalarFieldEnum[]
  }

  /**
   * Generation findFirstOrThrow
   */
  export type GenerationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Generation
     */
    select?: GenerationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Generation
     */
    omit?: GenerationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GenerationInclude<ExtArgs> | null
    /**
     * Filter, which Generation to fetch.
     */
    where?: GenerationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Generations to fetch.
     */
    orderBy?: GenerationOrderByWithRelationInput | GenerationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Generations.
     */
    cursor?: GenerationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Generations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Generations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Generations.
     */
    distinct?: GenerationScalarFieldEnum | GenerationScalarFieldEnum[]
  }

  /**
   * Generation findMany
   */
  export type GenerationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Generation
     */
    select?: GenerationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Generation
     */
    omit?: GenerationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GenerationInclude<ExtArgs> | null
    /**
     * Filter, which Generations to fetch.
     */
    where?: GenerationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Generations to fetch.
     */
    orderBy?: GenerationOrderByWithRelationInput | GenerationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Generations.
     */
    cursor?: GenerationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Generations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Generations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Generations.
     */
    distinct?: GenerationScalarFieldEnum | GenerationScalarFieldEnum[]
  }

  /**
   * Generation create
   */
  export type GenerationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Generation
     */
    select?: GenerationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Generation
     */
    omit?: GenerationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GenerationInclude<ExtArgs> | null
    /**
     * The data needed to create a Generation.
     */
    data: XOR<GenerationCreateInput, GenerationUncheckedCreateInput>
  }

  /**
   * Generation createMany
   */
  export type GenerationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Generations.
     */
    data: GenerationCreateManyInput | GenerationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Generation createManyAndReturn
   */
  export type GenerationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Generation
     */
    select?: GenerationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Generation
     */
    omit?: GenerationOmit<ExtArgs> | null
    /**
     * The data used to create many Generations.
     */
    data: GenerationCreateManyInput | GenerationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GenerationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Generation update
   */
  export type GenerationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Generation
     */
    select?: GenerationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Generation
     */
    omit?: GenerationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GenerationInclude<ExtArgs> | null
    /**
     * The data needed to update a Generation.
     */
    data: XOR<GenerationUpdateInput, GenerationUncheckedUpdateInput>
    /**
     * Choose, which Generation to update.
     */
    where: GenerationWhereUniqueInput
  }

  /**
   * Generation updateMany
   */
  export type GenerationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Generations.
     */
    data: XOR<GenerationUpdateManyMutationInput, GenerationUncheckedUpdateManyInput>
    /**
     * Filter which Generations to update
     */
    where?: GenerationWhereInput
    /**
     * Limit how many Generations to update.
     */
    limit?: number
  }

  /**
   * Generation updateManyAndReturn
   */
  export type GenerationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Generation
     */
    select?: GenerationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Generation
     */
    omit?: GenerationOmit<ExtArgs> | null
    /**
     * The data used to update Generations.
     */
    data: XOR<GenerationUpdateManyMutationInput, GenerationUncheckedUpdateManyInput>
    /**
     * Filter which Generations to update
     */
    where?: GenerationWhereInput
    /**
     * Limit how many Generations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GenerationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Generation upsert
   */
  export type GenerationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Generation
     */
    select?: GenerationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Generation
     */
    omit?: GenerationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GenerationInclude<ExtArgs> | null
    /**
     * The filter to search for the Generation to update in case it exists.
     */
    where: GenerationWhereUniqueInput
    /**
     * In case the Generation found by the `where` argument doesn't exist, create a new Generation with this data.
     */
    create: XOR<GenerationCreateInput, GenerationUncheckedCreateInput>
    /**
     * In case the Generation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GenerationUpdateInput, GenerationUncheckedUpdateInput>
  }

  /**
   * Generation delete
   */
  export type GenerationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Generation
     */
    select?: GenerationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Generation
     */
    omit?: GenerationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GenerationInclude<ExtArgs> | null
    /**
     * Filter which Generation to delete.
     */
    where: GenerationWhereUniqueInput
  }

  /**
   * Generation deleteMany
   */
  export type GenerationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Generations to delete
     */
    where?: GenerationWhereInput
    /**
     * Limit how many Generations to delete.
     */
    limit?: number
  }

  /**
   * Generation.user
   */
  export type Generation$userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * Generation.provenance
   */
  export type Generation$provenanceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResponseProvenance
     */
    select?: ResponseProvenanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResponseProvenance
     */
    omit?: ResponseProvenanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResponseProvenanceInclude<ExtArgs> | null
    where?: ResponseProvenanceWhereInput
    orderBy?: ResponseProvenanceOrderByWithRelationInput | ResponseProvenanceOrderByWithRelationInput[]
    cursor?: ResponseProvenanceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ResponseProvenanceScalarFieldEnum | ResponseProvenanceScalarFieldEnum[]
  }

  /**
   * Generation without action
   */
  export type GenerationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Generation
     */
    select?: GenerationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Generation
     */
    omit?: GenerationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GenerationInclude<ExtArgs> | null
  }


  /**
   * Model Source
   */

  export type AggregateSource = {
    _count: SourceCountAggregateOutputType | null
    _avg: SourceAvgAggregateOutputType | null
    _sum: SourceSumAggregateOutputType | null
    _min: SourceMinAggregateOutputType | null
    _max: SourceMaxAggregateOutputType | null
  }

  export type SourceAvgAggregateOutputType = {
    weekNumber: number | null
    version: number | null
  }

  export type SourceSumAggregateOutputType = {
    weekNumber: number | null
    version: number | null
  }

  export type SourceMinAggregateOutputType = {
    id: string | null
    ownerId: string | null
    title: string | null
    origin: $Enums.SourceOrigin | null
    authorityClass: $Enums.AuthorityClass | null
    reviewStatus: $Enums.ReviewStatus | null
    reviewedBy: string | null
    reviewedAt: Date | null
    courseCode: string | null
    instructorName: string | null
    lectureTitle: string | null
    weekNumber: number | null
    academicSession: string | null
    r2Key: string | null
    checksum: string | null
    version: number | null
    supersededById: string | null
    indexedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SourceMaxAggregateOutputType = {
    id: string | null
    ownerId: string | null
    title: string | null
    origin: $Enums.SourceOrigin | null
    authorityClass: $Enums.AuthorityClass | null
    reviewStatus: $Enums.ReviewStatus | null
    reviewedBy: string | null
    reviewedAt: Date | null
    courseCode: string | null
    instructorName: string | null
    lectureTitle: string | null
    weekNumber: number | null
    academicSession: string | null
    r2Key: string | null
    checksum: string | null
    version: number | null
    supersededById: string | null
    indexedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SourceCountAggregateOutputType = {
    id: number
    ownerId: number
    title: number
    origin: number
    authorityClass: number
    reviewStatus: number
    reviewedBy: number
    reviewedAt: number
    courseCode: number
    instructorName: number
    lectureTitle: number
    weekNumber: number
    academicSession: number
    r2Key: number
    checksum: number
    version: number
    supersededById: number
    indexedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SourceAvgAggregateInputType = {
    weekNumber?: true
    version?: true
  }

  export type SourceSumAggregateInputType = {
    weekNumber?: true
    version?: true
  }

  export type SourceMinAggregateInputType = {
    id?: true
    ownerId?: true
    title?: true
    origin?: true
    authorityClass?: true
    reviewStatus?: true
    reviewedBy?: true
    reviewedAt?: true
    courseCode?: true
    instructorName?: true
    lectureTitle?: true
    weekNumber?: true
    academicSession?: true
    r2Key?: true
    checksum?: true
    version?: true
    supersededById?: true
    indexedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SourceMaxAggregateInputType = {
    id?: true
    ownerId?: true
    title?: true
    origin?: true
    authorityClass?: true
    reviewStatus?: true
    reviewedBy?: true
    reviewedAt?: true
    courseCode?: true
    instructorName?: true
    lectureTitle?: true
    weekNumber?: true
    academicSession?: true
    r2Key?: true
    checksum?: true
    version?: true
    supersededById?: true
    indexedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SourceCountAggregateInputType = {
    id?: true
    ownerId?: true
    title?: true
    origin?: true
    authorityClass?: true
    reviewStatus?: true
    reviewedBy?: true
    reviewedAt?: true
    courseCode?: true
    instructorName?: true
    lectureTitle?: true
    weekNumber?: true
    academicSession?: true
    r2Key?: true
    checksum?: true
    version?: true
    supersededById?: true
    indexedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SourceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Source to aggregate.
     */
    where?: SourceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sources to fetch.
     */
    orderBy?: SourceOrderByWithRelationInput | SourceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SourceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sources from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sources.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Sources
    **/
    _count?: true | SourceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SourceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SourceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SourceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SourceMaxAggregateInputType
  }

  export type GetSourceAggregateType<T extends SourceAggregateArgs> = {
        [P in keyof T & keyof AggregateSource]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSource[P]>
      : GetScalarType<T[P], AggregateSource[P]>
  }




  export type SourceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SourceWhereInput
    orderBy?: SourceOrderByWithAggregationInput | SourceOrderByWithAggregationInput[]
    by: SourceScalarFieldEnum[] | SourceScalarFieldEnum
    having?: SourceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SourceCountAggregateInputType | true
    _avg?: SourceAvgAggregateInputType
    _sum?: SourceSumAggregateInputType
    _min?: SourceMinAggregateInputType
    _max?: SourceMaxAggregateInputType
  }

  export type SourceGroupByOutputType = {
    id: string
    ownerId: string | null
    title: string
    origin: $Enums.SourceOrigin
    authorityClass: $Enums.AuthorityClass
    reviewStatus: $Enums.ReviewStatus
    reviewedBy: string | null
    reviewedAt: Date | null
    courseCode: string | null
    instructorName: string | null
    lectureTitle: string | null
    weekNumber: number | null
    academicSession: string | null
    r2Key: string
    checksum: string
    version: number
    supersededById: string | null
    indexedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: SourceCountAggregateOutputType | null
    _avg: SourceAvgAggregateOutputType | null
    _sum: SourceSumAggregateOutputType | null
    _min: SourceMinAggregateOutputType | null
    _max: SourceMaxAggregateOutputType | null
  }

  type GetSourceGroupByPayload<T extends SourceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SourceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SourceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SourceGroupByOutputType[P]>
            : GetScalarType<T[P], SourceGroupByOutputType[P]>
        }
      >
    >


  export type SourceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ownerId?: boolean
    title?: boolean
    origin?: boolean
    authorityClass?: boolean
    reviewStatus?: boolean
    reviewedBy?: boolean
    reviewedAt?: boolean
    courseCode?: boolean
    instructorName?: boolean
    lectureTitle?: boolean
    weekNumber?: boolean
    academicSession?: boolean
    r2Key?: boolean
    checksum?: boolean
    version?: boolean
    supersededById?: boolean
    indexedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    owner?: boolean | Source$ownerArgs<ExtArgs>
    provenance?: boolean | Source$provenanceArgs<ExtArgs>
    _count?: boolean | SourceCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["source"]>

  export type SourceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ownerId?: boolean
    title?: boolean
    origin?: boolean
    authorityClass?: boolean
    reviewStatus?: boolean
    reviewedBy?: boolean
    reviewedAt?: boolean
    courseCode?: boolean
    instructorName?: boolean
    lectureTitle?: boolean
    weekNumber?: boolean
    academicSession?: boolean
    r2Key?: boolean
    checksum?: boolean
    version?: boolean
    supersededById?: boolean
    indexedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    owner?: boolean | Source$ownerArgs<ExtArgs>
  }, ExtArgs["result"]["source"]>

  export type SourceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ownerId?: boolean
    title?: boolean
    origin?: boolean
    authorityClass?: boolean
    reviewStatus?: boolean
    reviewedBy?: boolean
    reviewedAt?: boolean
    courseCode?: boolean
    instructorName?: boolean
    lectureTitle?: boolean
    weekNumber?: boolean
    academicSession?: boolean
    r2Key?: boolean
    checksum?: boolean
    version?: boolean
    supersededById?: boolean
    indexedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    owner?: boolean | Source$ownerArgs<ExtArgs>
  }, ExtArgs["result"]["source"]>

  export type SourceSelectScalar = {
    id?: boolean
    ownerId?: boolean
    title?: boolean
    origin?: boolean
    authorityClass?: boolean
    reviewStatus?: boolean
    reviewedBy?: boolean
    reviewedAt?: boolean
    courseCode?: boolean
    instructorName?: boolean
    lectureTitle?: boolean
    weekNumber?: boolean
    academicSession?: boolean
    r2Key?: boolean
    checksum?: boolean
    version?: boolean
    supersededById?: boolean
    indexedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type SourceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "ownerId" | "title" | "origin" | "authorityClass" | "reviewStatus" | "reviewedBy" | "reviewedAt" | "courseCode" | "instructorName" | "lectureTitle" | "weekNumber" | "academicSession" | "r2Key" | "checksum" | "version" | "supersededById" | "indexedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["source"]>
  export type SourceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    owner?: boolean | Source$ownerArgs<ExtArgs>
    provenance?: boolean | Source$provenanceArgs<ExtArgs>
    _count?: boolean | SourceCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SourceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    owner?: boolean | Source$ownerArgs<ExtArgs>
  }
  export type SourceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    owner?: boolean | Source$ownerArgs<ExtArgs>
  }

  export type $SourcePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Source"
    objects: {
      owner: Prisma.$UserPayload<ExtArgs> | null
      provenance: Prisma.$ResponseProvenancePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      ownerId: string | null
      title: string
      origin: $Enums.SourceOrigin
      authorityClass: $Enums.AuthorityClass
      reviewStatus: $Enums.ReviewStatus
      reviewedBy: string | null
      reviewedAt: Date | null
      courseCode: string | null
      instructorName: string | null
      lectureTitle: string | null
      weekNumber: number | null
      academicSession: string | null
      r2Key: string
      checksum: string
      version: number
      supersededById: string | null
      indexedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["source"]>
    composites: {}
  }

  type SourceGetPayload<S extends boolean | null | undefined | SourceDefaultArgs> = $Result.GetResult<Prisma.$SourcePayload, S>

  type SourceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SourceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SourceCountAggregateInputType | true
    }

  export interface SourceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Source'], meta: { name: 'Source' } }
    /**
     * Find zero or one Source that matches the filter.
     * @param {SourceFindUniqueArgs} args - Arguments to find a Source
     * @example
     * // Get one Source
     * const source = await prisma.source.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SourceFindUniqueArgs>(args: SelectSubset<T, SourceFindUniqueArgs<ExtArgs>>): Prisma__SourceClient<$Result.GetResult<Prisma.$SourcePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Source that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SourceFindUniqueOrThrowArgs} args - Arguments to find a Source
     * @example
     * // Get one Source
     * const source = await prisma.source.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SourceFindUniqueOrThrowArgs>(args: SelectSubset<T, SourceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SourceClient<$Result.GetResult<Prisma.$SourcePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Source that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SourceFindFirstArgs} args - Arguments to find a Source
     * @example
     * // Get one Source
     * const source = await prisma.source.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SourceFindFirstArgs>(args?: SelectSubset<T, SourceFindFirstArgs<ExtArgs>>): Prisma__SourceClient<$Result.GetResult<Prisma.$SourcePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Source that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SourceFindFirstOrThrowArgs} args - Arguments to find a Source
     * @example
     * // Get one Source
     * const source = await prisma.source.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SourceFindFirstOrThrowArgs>(args?: SelectSubset<T, SourceFindFirstOrThrowArgs<ExtArgs>>): Prisma__SourceClient<$Result.GetResult<Prisma.$SourcePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sources that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SourceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sources
     * const sources = await prisma.source.findMany()
     * 
     * // Get first 10 Sources
     * const sources = await prisma.source.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sourceWithIdOnly = await prisma.source.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SourceFindManyArgs>(args?: SelectSubset<T, SourceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SourcePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Source.
     * @param {SourceCreateArgs} args - Arguments to create a Source.
     * @example
     * // Create one Source
     * const Source = await prisma.source.create({
     *   data: {
     *     // ... data to create a Source
     *   }
     * })
     * 
     */
    create<T extends SourceCreateArgs>(args: SelectSubset<T, SourceCreateArgs<ExtArgs>>): Prisma__SourceClient<$Result.GetResult<Prisma.$SourcePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sources.
     * @param {SourceCreateManyArgs} args - Arguments to create many Sources.
     * @example
     * // Create many Sources
     * const source = await prisma.source.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SourceCreateManyArgs>(args?: SelectSubset<T, SourceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Sources and returns the data saved in the database.
     * @param {SourceCreateManyAndReturnArgs} args - Arguments to create many Sources.
     * @example
     * // Create many Sources
     * const source = await prisma.source.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Sources and only return the `id`
     * const sourceWithIdOnly = await prisma.source.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SourceCreateManyAndReturnArgs>(args?: SelectSubset<T, SourceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SourcePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Source.
     * @param {SourceDeleteArgs} args - Arguments to delete one Source.
     * @example
     * // Delete one Source
     * const Source = await prisma.source.delete({
     *   where: {
     *     // ... filter to delete one Source
     *   }
     * })
     * 
     */
    delete<T extends SourceDeleteArgs>(args: SelectSubset<T, SourceDeleteArgs<ExtArgs>>): Prisma__SourceClient<$Result.GetResult<Prisma.$SourcePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Source.
     * @param {SourceUpdateArgs} args - Arguments to update one Source.
     * @example
     * // Update one Source
     * const source = await prisma.source.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SourceUpdateArgs>(args: SelectSubset<T, SourceUpdateArgs<ExtArgs>>): Prisma__SourceClient<$Result.GetResult<Prisma.$SourcePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sources.
     * @param {SourceDeleteManyArgs} args - Arguments to filter Sources to delete.
     * @example
     * // Delete a few Sources
     * const { count } = await prisma.source.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SourceDeleteManyArgs>(args?: SelectSubset<T, SourceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sources.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SourceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sources
     * const source = await prisma.source.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SourceUpdateManyArgs>(args: SelectSubset<T, SourceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sources and returns the data updated in the database.
     * @param {SourceUpdateManyAndReturnArgs} args - Arguments to update many Sources.
     * @example
     * // Update many Sources
     * const source = await prisma.source.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Sources and only return the `id`
     * const sourceWithIdOnly = await prisma.source.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SourceUpdateManyAndReturnArgs>(args: SelectSubset<T, SourceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SourcePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Source.
     * @param {SourceUpsertArgs} args - Arguments to update or create a Source.
     * @example
     * // Update or create a Source
     * const source = await prisma.source.upsert({
     *   create: {
     *     // ... data to create a Source
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Source we want to update
     *   }
     * })
     */
    upsert<T extends SourceUpsertArgs>(args: SelectSubset<T, SourceUpsertArgs<ExtArgs>>): Prisma__SourceClient<$Result.GetResult<Prisma.$SourcePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sources.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SourceCountArgs} args - Arguments to filter Sources to count.
     * @example
     * // Count the number of Sources
     * const count = await prisma.source.count({
     *   where: {
     *     // ... the filter for the Sources we want to count
     *   }
     * })
    **/
    count<T extends SourceCountArgs>(
      args?: Subset<T, SourceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SourceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Source.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SourceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SourceAggregateArgs>(args: Subset<T, SourceAggregateArgs>): Prisma.PrismaPromise<GetSourceAggregateType<T>>

    /**
     * Group by Source.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SourceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SourceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SourceGroupByArgs['orderBy'] }
        : { orderBy?: SourceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SourceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSourceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Source model
   */
  readonly fields: SourceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Source.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SourceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    owner<T extends Source$ownerArgs<ExtArgs> = {}>(args?: Subset<T, Source$ownerArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    provenance<T extends Source$provenanceArgs<ExtArgs> = {}>(args?: Subset<T, Source$provenanceArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResponseProvenancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Source model
   */
  interface SourceFieldRefs {
    readonly id: FieldRef<"Source", 'String'>
    readonly ownerId: FieldRef<"Source", 'String'>
    readonly title: FieldRef<"Source", 'String'>
    readonly origin: FieldRef<"Source", 'SourceOrigin'>
    readonly authorityClass: FieldRef<"Source", 'AuthorityClass'>
    readonly reviewStatus: FieldRef<"Source", 'ReviewStatus'>
    readonly reviewedBy: FieldRef<"Source", 'String'>
    readonly reviewedAt: FieldRef<"Source", 'DateTime'>
    readonly courseCode: FieldRef<"Source", 'String'>
    readonly instructorName: FieldRef<"Source", 'String'>
    readonly lectureTitle: FieldRef<"Source", 'String'>
    readonly weekNumber: FieldRef<"Source", 'Int'>
    readonly academicSession: FieldRef<"Source", 'String'>
    readonly r2Key: FieldRef<"Source", 'String'>
    readonly checksum: FieldRef<"Source", 'String'>
    readonly version: FieldRef<"Source", 'Int'>
    readonly supersededById: FieldRef<"Source", 'String'>
    readonly indexedAt: FieldRef<"Source", 'DateTime'>
    readonly createdAt: FieldRef<"Source", 'DateTime'>
    readonly updatedAt: FieldRef<"Source", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Source findUnique
   */
  export type SourceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Source
     */
    select?: SourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Source
     */
    omit?: SourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SourceInclude<ExtArgs> | null
    /**
     * Filter, which Source to fetch.
     */
    where: SourceWhereUniqueInput
  }

  /**
   * Source findUniqueOrThrow
   */
  export type SourceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Source
     */
    select?: SourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Source
     */
    omit?: SourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SourceInclude<ExtArgs> | null
    /**
     * Filter, which Source to fetch.
     */
    where: SourceWhereUniqueInput
  }

  /**
   * Source findFirst
   */
  export type SourceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Source
     */
    select?: SourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Source
     */
    omit?: SourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SourceInclude<ExtArgs> | null
    /**
     * Filter, which Source to fetch.
     */
    where?: SourceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sources to fetch.
     */
    orderBy?: SourceOrderByWithRelationInput | SourceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sources.
     */
    cursor?: SourceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sources from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sources.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sources.
     */
    distinct?: SourceScalarFieldEnum | SourceScalarFieldEnum[]
  }

  /**
   * Source findFirstOrThrow
   */
  export type SourceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Source
     */
    select?: SourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Source
     */
    omit?: SourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SourceInclude<ExtArgs> | null
    /**
     * Filter, which Source to fetch.
     */
    where?: SourceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sources to fetch.
     */
    orderBy?: SourceOrderByWithRelationInput | SourceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sources.
     */
    cursor?: SourceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sources from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sources.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sources.
     */
    distinct?: SourceScalarFieldEnum | SourceScalarFieldEnum[]
  }

  /**
   * Source findMany
   */
  export type SourceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Source
     */
    select?: SourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Source
     */
    omit?: SourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SourceInclude<ExtArgs> | null
    /**
     * Filter, which Sources to fetch.
     */
    where?: SourceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sources to fetch.
     */
    orderBy?: SourceOrderByWithRelationInput | SourceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Sources.
     */
    cursor?: SourceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sources from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sources.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sources.
     */
    distinct?: SourceScalarFieldEnum | SourceScalarFieldEnum[]
  }

  /**
   * Source create
   */
  export type SourceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Source
     */
    select?: SourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Source
     */
    omit?: SourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SourceInclude<ExtArgs> | null
    /**
     * The data needed to create a Source.
     */
    data: XOR<SourceCreateInput, SourceUncheckedCreateInput>
  }

  /**
   * Source createMany
   */
  export type SourceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Sources.
     */
    data: SourceCreateManyInput | SourceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Source createManyAndReturn
   */
  export type SourceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Source
     */
    select?: SourceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Source
     */
    omit?: SourceOmit<ExtArgs> | null
    /**
     * The data used to create many Sources.
     */
    data: SourceCreateManyInput | SourceCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SourceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Source update
   */
  export type SourceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Source
     */
    select?: SourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Source
     */
    omit?: SourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SourceInclude<ExtArgs> | null
    /**
     * The data needed to update a Source.
     */
    data: XOR<SourceUpdateInput, SourceUncheckedUpdateInput>
    /**
     * Choose, which Source to update.
     */
    where: SourceWhereUniqueInput
  }

  /**
   * Source updateMany
   */
  export type SourceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Sources.
     */
    data: XOR<SourceUpdateManyMutationInput, SourceUncheckedUpdateManyInput>
    /**
     * Filter which Sources to update
     */
    where?: SourceWhereInput
    /**
     * Limit how many Sources to update.
     */
    limit?: number
  }

  /**
   * Source updateManyAndReturn
   */
  export type SourceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Source
     */
    select?: SourceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Source
     */
    omit?: SourceOmit<ExtArgs> | null
    /**
     * The data used to update Sources.
     */
    data: XOR<SourceUpdateManyMutationInput, SourceUncheckedUpdateManyInput>
    /**
     * Filter which Sources to update
     */
    where?: SourceWhereInput
    /**
     * Limit how many Sources to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SourceIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Source upsert
   */
  export type SourceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Source
     */
    select?: SourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Source
     */
    omit?: SourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SourceInclude<ExtArgs> | null
    /**
     * The filter to search for the Source to update in case it exists.
     */
    where: SourceWhereUniqueInput
    /**
     * In case the Source found by the `where` argument doesn't exist, create a new Source with this data.
     */
    create: XOR<SourceCreateInput, SourceUncheckedCreateInput>
    /**
     * In case the Source was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SourceUpdateInput, SourceUncheckedUpdateInput>
  }

  /**
   * Source delete
   */
  export type SourceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Source
     */
    select?: SourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Source
     */
    omit?: SourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SourceInclude<ExtArgs> | null
    /**
     * Filter which Source to delete.
     */
    where: SourceWhereUniqueInput
  }

  /**
   * Source deleteMany
   */
  export type SourceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Sources to delete
     */
    where?: SourceWhereInput
    /**
     * Limit how many Sources to delete.
     */
    limit?: number
  }

  /**
   * Source.owner
   */
  export type Source$ownerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * Source.provenance
   */
  export type Source$provenanceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResponseProvenance
     */
    select?: ResponseProvenanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResponseProvenance
     */
    omit?: ResponseProvenanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResponseProvenanceInclude<ExtArgs> | null
    where?: ResponseProvenanceWhereInput
    orderBy?: ResponseProvenanceOrderByWithRelationInput | ResponseProvenanceOrderByWithRelationInput[]
    cursor?: ResponseProvenanceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ResponseProvenanceScalarFieldEnum | ResponseProvenanceScalarFieldEnum[]
  }

  /**
   * Source without action
   */
  export type SourceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Source
     */
    select?: SourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Source
     */
    omit?: SourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SourceInclude<ExtArgs> | null
  }


  /**
   * Model ResponseProvenance
   */

  export type AggregateResponseProvenance = {
    _count: ResponseProvenanceCountAggregateOutputType | null
    _avg: ResponseProvenanceAvgAggregateOutputType | null
    _sum: ResponseProvenanceSumAggregateOutputType | null
    _min: ResponseProvenanceMinAggregateOutputType | null
    _max: ResponseProvenanceMaxAggregateOutputType | null
  }

  export type ResponseProvenanceAvgAggregateOutputType = {
    overlapScore: number | null
  }

  export type ResponseProvenanceSumAggregateOutputType = {
    overlapScore: number | null
  }

  export type ResponseProvenanceMinAggregateOutputType = {
    id: string | null
    generationId: string | null
    sectionPath: string | null
    claim: string | null
    authorityClass: $Enums.AuthorityClass | null
    sourceId: string | null
    chunkRef: string | null
    supportingQuote: string | null
    verification: $Enums.VerificationStatus | null
    overlapScore: number | null
    conflictGroupId: string | null
    userVisibleLabel: string | null
    createdAt: Date | null
    messageId: string | null
  }

  export type ResponseProvenanceMaxAggregateOutputType = {
    id: string | null
    generationId: string | null
    sectionPath: string | null
    claim: string | null
    authorityClass: $Enums.AuthorityClass | null
    sourceId: string | null
    chunkRef: string | null
    supportingQuote: string | null
    verification: $Enums.VerificationStatus | null
    overlapScore: number | null
    conflictGroupId: string | null
    userVisibleLabel: string | null
    createdAt: Date | null
    messageId: string | null
  }

  export type ResponseProvenanceCountAggregateOutputType = {
    id: number
    generationId: number
    sectionPath: number
    claim: number
    authorityClass: number
    sourceId: number
    chunkRef: number
    supportingQuote: number
    verification: number
    overlapScore: number
    conflictGroupId: number
    userVisibleLabel: number
    createdAt: number
    messageId: number
    _all: number
  }


  export type ResponseProvenanceAvgAggregateInputType = {
    overlapScore?: true
  }

  export type ResponseProvenanceSumAggregateInputType = {
    overlapScore?: true
  }

  export type ResponseProvenanceMinAggregateInputType = {
    id?: true
    generationId?: true
    sectionPath?: true
    claim?: true
    authorityClass?: true
    sourceId?: true
    chunkRef?: true
    supportingQuote?: true
    verification?: true
    overlapScore?: true
    conflictGroupId?: true
    userVisibleLabel?: true
    createdAt?: true
    messageId?: true
  }

  export type ResponseProvenanceMaxAggregateInputType = {
    id?: true
    generationId?: true
    sectionPath?: true
    claim?: true
    authorityClass?: true
    sourceId?: true
    chunkRef?: true
    supportingQuote?: true
    verification?: true
    overlapScore?: true
    conflictGroupId?: true
    userVisibleLabel?: true
    createdAt?: true
    messageId?: true
  }

  export type ResponseProvenanceCountAggregateInputType = {
    id?: true
    generationId?: true
    sectionPath?: true
    claim?: true
    authorityClass?: true
    sourceId?: true
    chunkRef?: true
    supportingQuote?: true
    verification?: true
    overlapScore?: true
    conflictGroupId?: true
    userVisibleLabel?: true
    createdAt?: true
    messageId?: true
    _all?: true
  }

  export type ResponseProvenanceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResponseProvenance to aggregate.
     */
    where?: ResponseProvenanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResponseProvenances to fetch.
     */
    orderBy?: ResponseProvenanceOrderByWithRelationInput | ResponseProvenanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResponseProvenanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResponseProvenances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResponseProvenances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ResponseProvenances
    **/
    _count?: true | ResponseProvenanceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ResponseProvenanceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ResponseProvenanceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResponseProvenanceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResponseProvenanceMaxAggregateInputType
  }

  export type GetResponseProvenanceAggregateType<T extends ResponseProvenanceAggregateArgs> = {
        [P in keyof T & keyof AggregateResponseProvenance]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResponseProvenance[P]>
      : GetScalarType<T[P], AggregateResponseProvenance[P]>
  }




  export type ResponseProvenanceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResponseProvenanceWhereInput
    orderBy?: ResponseProvenanceOrderByWithAggregationInput | ResponseProvenanceOrderByWithAggregationInput[]
    by: ResponseProvenanceScalarFieldEnum[] | ResponseProvenanceScalarFieldEnum
    having?: ResponseProvenanceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResponseProvenanceCountAggregateInputType | true
    _avg?: ResponseProvenanceAvgAggregateInputType
    _sum?: ResponseProvenanceSumAggregateInputType
    _min?: ResponseProvenanceMinAggregateInputType
    _max?: ResponseProvenanceMaxAggregateInputType
  }

  export type ResponseProvenanceGroupByOutputType = {
    id: string
    generationId: string
    sectionPath: string | null
    claim: string
    authorityClass: $Enums.AuthorityClass
    sourceId: string | null
    chunkRef: string | null
    supportingQuote: string | null
    verification: $Enums.VerificationStatus
    overlapScore: number | null
    conflictGroupId: string | null
    userVisibleLabel: string
    createdAt: Date
    messageId: string | null
    _count: ResponseProvenanceCountAggregateOutputType | null
    _avg: ResponseProvenanceAvgAggregateOutputType | null
    _sum: ResponseProvenanceSumAggregateOutputType | null
    _min: ResponseProvenanceMinAggregateOutputType | null
    _max: ResponseProvenanceMaxAggregateOutputType | null
  }

  type GetResponseProvenanceGroupByPayload<T extends ResponseProvenanceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResponseProvenanceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResponseProvenanceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResponseProvenanceGroupByOutputType[P]>
            : GetScalarType<T[P], ResponseProvenanceGroupByOutputType[P]>
        }
      >
    >


  export type ResponseProvenanceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    generationId?: boolean
    sectionPath?: boolean
    claim?: boolean
    authorityClass?: boolean
    sourceId?: boolean
    chunkRef?: boolean
    supportingQuote?: boolean
    verification?: boolean
    overlapScore?: boolean
    conflictGroupId?: boolean
    userVisibleLabel?: boolean
    createdAt?: boolean
    messageId?: boolean
    generation?: boolean | GenerationDefaultArgs<ExtArgs>
    source?: boolean | ResponseProvenance$sourceArgs<ExtArgs>
    message?: boolean | ResponseProvenance$messageArgs<ExtArgs>
  }, ExtArgs["result"]["responseProvenance"]>

  export type ResponseProvenanceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    generationId?: boolean
    sectionPath?: boolean
    claim?: boolean
    authorityClass?: boolean
    sourceId?: boolean
    chunkRef?: boolean
    supportingQuote?: boolean
    verification?: boolean
    overlapScore?: boolean
    conflictGroupId?: boolean
    userVisibleLabel?: boolean
    createdAt?: boolean
    messageId?: boolean
    generation?: boolean | GenerationDefaultArgs<ExtArgs>
    source?: boolean | ResponseProvenance$sourceArgs<ExtArgs>
    message?: boolean | ResponseProvenance$messageArgs<ExtArgs>
  }, ExtArgs["result"]["responseProvenance"]>

  export type ResponseProvenanceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    generationId?: boolean
    sectionPath?: boolean
    claim?: boolean
    authorityClass?: boolean
    sourceId?: boolean
    chunkRef?: boolean
    supportingQuote?: boolean
    verification?: boolean
    overlapScore?: boolean
    conflictGroupId?: boolean
    userVisibleLabel?: boolean
    createdAt?: boolean
    messageId?: boolean
    generation?: boolean | GenerationDefaultArgs<ExtArgs>
    source?: boolean | ResponseProvenance$sourceArgs<ExtArgs>
    message?: boolean | ResponseProvenance$messageArgs<ExtArgs>
  }, ExtArgs["result"]["responseProvenance"]>

  export type ResponseProvenanceSelectScalar = {
    id?: boolean
    generationId?: boolean
    sectionPath?: boolean
    claim?: boolean
    authorityClass?: boolean
    sourceId?: boolean
    chunkRef?: boolean
    supportingQuote?: boolean
    verification?: boolean
    overlapScore?: boolean
    conflictGroupId?: boolean
    userVisibleLabel?: boolean
    createdAt?: boolean
    messageId?: boolean
  }

  export type ResponseProvenanceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "generationId" | "sectionPath" | "claim" | "authorityClass" | "sourceId" | "chunkRef" | "supportingQuote" | "verification" | "overlapScore" | "conflictGroupId" | "userVisibleLabel" | "createdAt" | "messageId", ExtArgs["result"]["responseProvenance"]>
  export type ResponseProvenanceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    generation?: boolean | GenerationDefaultArgs<ExtArgs>
    source?: boolean | ResponseProvenance$sourceArgs<ExtArgs>
    message?: boolean | ResponseProvenance$messageArgs<ExtArgs>
  }
  export type ResponseProvenanceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    generation?: boolean | GenerationDefaultArgs<ExtArgs>
    source?: boolean | ResponseProvenance$sourceArgs<ExtArgs>
    message?: boolean | ResponseProvenance$messageArgs<ExtArgs>
  }
  export type ResponseProvenanceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    generation?: boolean | GenerationDefaultArgs<ExtArgs>
    source?: boolean | ResponseProvenance$sourceArgs<ExtArgs>
    message?: boolean | ResponseProvenance$messageArgs<ExtArgs>
  }

  export type $ResponseProvenancePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ResponseProvenance"
    objects: {
      generation: Prisma.$GenerationPayload<ExtArgs>
      source: Prisma.$SourcePayload<ExtArgs> | null
      message: Prisma.$MessagePayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      generationId: string
      sectionPath: string | null
      claim: string
      authorityClass: $Enums.AuthorityClass
      sourceId: string | null
      chunkRef: string | null
      supportingQuote: string | null
      verification: $Enums.VerificationStatus
      overlapScore: number | null
      conflictGroupId: string | null
      userVisibleLabel: string
      createdAt: Date
      messageId: string | null
    }, ExtArgs["result"]["responseProvenance"]>
    composites: {}
  }

  type ResponseProvenanceGetPayload<S extends boolean | null | undefined | ResponseProvenanceDefaultArgs> = $Result.GetResult<Prisma.$ResponseProvenancePayload, S>

  type ResponseProvenanceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ResponseProvenanceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ResponseProvenanceCountAggregateInputType | true
    }

  export interface ResponseProvenanceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ResponseProvenance'], meta: { name: 'ResponseProvenance' } }
    /**
     * Find zero or one ResponseProvenance that matches the filter.
     * @param {ResponseProvenanceFindUniqueArgs} args - Arguments to find a ResponseProvenance
     * @example
     * // Get one ResponseProvenance
     * const responseProvenance = await prisma.responseProvenance.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResponseProvenanceFindUniqueArgs>(args: SelectSubset<T, ResponseProvenanceFindUniqueArgs<ExtArgs>>): Prisma__ResponseProvenanceClient<$Result.GetResult<Prisma.$ResponseProvenancePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ResponseProvenance that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ResponseProvenanceFindUniqueOrThrowArgs} args - Arguments to find a ResponseProvenance
     * @example
     * // Get one ResponseProvenance
     * const responseProvenance = await prisma.responseProvenance.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResponseProvenanceFindUniqueOrThrowArgs>(args: SelectSubset<T, ResponseProvenanceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResponseProvenanceClient<$Result.GetResult<Prisma.$ResponseProvenancePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResponseProvenance that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResponseProvenanceFindFirstArgs} args - Arguments to find a ResponseProvenance
     * @example
     * // Get one ResponseProvenance
     * const responseProvenance = await prisma.responseProvenance.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResponseProvenanceFindFirstArgs>(args?: SelectSubset<T, ResponseProvenanceFindFirstArgs<ExtArgs>>): Prisma__ResponseProvenanceClient<$Result.GetResult<Prisma.$ResponseProvenancePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResponseProvenance that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResponseProvenanceFindFirstOrThrowArgs} args - Arguments to find a ResponseProvenance
     * @example
     * // Get one ResponseProvenance
     * const responseProvenance = await prisma.responseProvenance.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResponseProvenanceFindFirstOrThrowArgs>(args?: SelectSubset<T, ResponseProvenanceFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResponseProvenanceClient<$Result.GetResult<Prisma.$ResponseProvenancePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ResponseProvenances that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResponseProvenanceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ResponseProvenances
     * const responseProvenances = await prisma.responseProvenance.findMany()
     * 
     * // Get first 10 ResponseProvenances
     * const responseProvenances = await prisma.responseProvenance.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const responseProvenanceWithIdOnly = await prisma.responseProvenance.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ResponseProvenanceFindManyArgs>(args?: SelectSubset<T, ResponseProvenanceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResponseProvenancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ResponseProvenance.
     * @param {ResponseProvenanceCreateArgs} args - Arguments to create a ResponseProvenance.
     * @example
     * // Create one ResponseProvenance
     * const ResponseProvenance = await prisma.responseProvenance.create({
     *   data: {
     *     // ... data to create a ResponseProvenance
     *   }
     * })
     * 
     */
    create<T extends ResponseProvenanceCreateArgs>(args: SelectSubset<T, ResponseProvenanceCreateArgs<ExtArgs>>): Prisma__ResponseProvenanceClient<$Result.GetResult<Prisma.$ResponseProvenancePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ResponseProvenances.
     * @param {ResponseProvenanceCreateManyArgs} args - Arguments to create many ResponseProvenances.
     * @example
     * // Create many ResponseProvenances
     * const responseProvenance = await prisma.responseProvenance.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResponseProvenanceCreateManyArgs>(args?: SelectSubset<T, ResponseProvenanceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ResponseProvenances and returns the data saved in the database.
     * @param {ResponseProvenanceCreateManyAndReturnArgs} args - Arguments to create many ResponseProvenances.
     * @example
     * // Create many ResponseProvenances
     * const responseProvenance = await prisma.responseProvenance.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ResponseProvenances and only return the `id`
     * const responseProvenanceWithIdOnly = await prisma.responseProvenance.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ResponseProvenanceCreateManyAndReturnArgs>(args?: SelectSubset<T, ResponseProvenanceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResponseProvenancePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ResponseProvenance.
     * @param {ResponseProvenanceDeleteArgs} args - Arguments to delete one ResponseProvenance.
     * @example
     * // Delete one ResponseProvenance
     * const ResponseProvenance = await prisma.responseProvenance.delete({
     *   where: {
     *     // ... filter to delete one ResponseProvenance
     *   }
     * })
     * 
     */
    delete<T extends ResponseProvenanceDeleteArgs>(args: SelectSubset<T, ResponseProvenanceDeleteArgs<ExtArgs>>): Prisma__ResponseProvenanceClient<$Result.GetResult<Prisma.$ResponseProvenancePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ResponseProvenance.
     * @param {ResponseProvenanceUpdateArgs} args - Arguments to update one ResponseProvenance.
     * @example
     * // Update one ResponseProvenance
     * const responseProvenance = await prisma.responseProvenance.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResponseProvenanceUpdateArgs>(args: SelectSubset<T, ResponseProvenanceUpdateArgs<ExtArgs>>): Prisma__ResponseProvenanceClient<$Result.GetResult<Prisma.$ResponseProvenancePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ResponseProvenances.
     * @param {ResponseProvenanceDeleteManyArgs} args - Arguments to filter ResponseProvenances to delete.
     * @example
     * // Delete a few ResponseProvenances
     * const { count } = await prisma.responseProvenance.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResponseProvenanceDeleteManyArgs>(args?: SelectSubset<T, ResponseProvenanceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResponseProvenances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResponseProvenanceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ResponseProvenances
     * const responseProvenance = await prisma.responseProvenance.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResponseProvenanceUpdateManyArgs>(args: SelectSubset<T, ResponseProvenanceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResponseProvenances and returns the data updated in the database.
     * @param {ResponseProvenanceUpdateManyAndReturnArgs} args - Arguments to update many ResponseProvenances.
     * @example
     * // Update many ResponseProvenances
     * const responseProvenance = await prisma.responseProvenance.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ResponseProvenances and only return the `id`
     * const responseProvenanceWithIdOnly = await prisma.responseProvenance.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ResponseProvenanceUpdateManyAndReturnArgs>(args: SelectSubset<T, ResponseProvenanceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResponseProvenancePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ResponseProvenance.
     * @param {ResponseProvenanceUpsertArgs} args - Arguments to update or create a ResponseProvenance.
     * @example
     * // Update or create a ResponseProvenance
     * const responseProvenance = await prisma.responseProvenance.upsert({
     *   create: {
     *     // ... data to create a ResponseProvenance
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ResponseProvenance we want to update
     *   }
     * })
     */
    upsert<T extends ResponseProvenanceUpsertArgs>(args: SelectSubset<T, ResponseProvenanceUpsertArgs<ExtArgs>>): Prisma__ResponseProvenanceClient<$Result.GetResult<Prisma.$ResponseProvenancePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ResponseProvenances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResponseProvenanceCountArgs} args - Arguments to filter ResponseProvenances to count.
     * @example
     * // Count the number of ResponseProvenances
     * const count = await prisma.responseProvenance.count({
     *   where: {
     *     // ... the filter for the ResponseProvenances we want to count
     *   }
     * })
    **/
    count<T extends ResponseProvenanceCountArgs>(
      args?: Subset<T, ResponseProvenanceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResponseProvenanceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ResponseProvenance.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResponseProvenanceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ResponseProvenanceAggregateArgs>(args: Subset<T, ResponseProvenanceAggregateArgs>): Prisma.PrismaPromise<GetResponseProvenanceAggregateType<T>>

    /**
     * Group by ResponseProvenance.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResponseProvenanceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ResponseProvenanceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResponseProvenanceGroupByArgs['orderBy'] }
        : { orderBy?: ResponseProvenanceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ResponseProvenanceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResponseProvenanceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ResponseProvenance model
   */
  readonly fields: ResponseProvenanceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ResponseProvenance.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResponseProvenanceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    generation<T extends GenerationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, GenerationDefaultArgs<ExtArgs>>): Prisma__GenerationClient<$Result.GetResult<Prisma.$GenerationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    source<T extends ResponseProvenance$sourceArgs<ExtArgs> = {}>(args?: Subset<T, ResponseProvenance$sourceArgs<ExtArgs>>): Prisma__SourceClient<$Result.GetResult<Prisma.$SourcePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    message<T extends ResponseProvenance$messageArgs<ExtArgs> = {}>(args?: Subset<T, ResponseProvenance$messageArgs<ExtArgs>>): Prisma__MessageClient<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ResponseProvenance model
   */
  interface ResponseProvenanceFieldRefs {
    readonly id: FieldRef<"ResponseProvenance", 'String'>
    readonly generationId: FieldRef<"ResponseProvenance", 'String'>
    readonly sectionPath: FieldRef<"ResponseProvenance", 'String'>
    readonly claim: FieldRef<"ResponseProvenance", 'String'>
    readonly authorityClass: FieldRef<"ResponseProvenance", 'AuthorityClass'>
    readonly sourceId: FieldRef<"ResponseProvenance", 'String'>
    readonly chunkRef: FieldRef<"ResponseProvenance", 'String'>
    readonly supportingQuote: FieldRef<"ResponseProvenance", 'String'>
    readonly verification: FieldRef<"ResponseProvenance", 'VerificationStatus'>
    readonly overlapScore: FieldRef<"ResponseProvenance", 'Float'>
    readonly conflictGroupId: FieldRef<"ResponseProvenance", 'String'>
    readonly userVisibleLabel: FieldRef<"ResponseProvenance", 'String'>
    readonly createdAt: FieldRef<"ResponseProvenance", 'DateTime'>
    readonly messageId: FieldRef<"ResponseProvenance", 'String'>
  }
    

  // Custom InputTypes
  /**
   * ResponseProvenance findUnique
   */
  export type ResponseProvenanceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResponseProvenance
     */
    select?: ResponseProvenanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResponseProvenance
     */
    omit?: ResponseProvenanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResponseProvenanceInclude<ExtArgs> | null
    /**
     * Filter, which ResponseProvenance to fetch.
     */
    where: ResponseProvenanceWhereUniqueInput
  }

  /**
   * ResponseProvenance findUniqueOrThrow
   */
  export type ResponseProvenanceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResponseProvenance
     */
    select?: ResponseProvenanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResponseProvenance
     */
    omit?: ResponseProvenanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResponseProvenanceInclude<ExtArgs> | null
    /**
     * Filter, which ResponseProvenance to fetch.
     */
    where: ResponseProvenanceWhereUniqueInput
  }

  /**
   * ResponseProvenance findFirst
   */
  export type ResponseProvenanceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResponseProvenance
     */
    select?: ResponseProvenanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResponseProvenance
     */
    omit?: ResponseProvenanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResponseProvenanceInclude<ExtArgs> | null
    /**
     * Filter, which ResponseProvenance to fetch.
     */
    where?: ResponseProvenanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResponseProvenances to fetch.
     */
    orderBy?: ResponseProvenanceOrderByWithRelationInput | ResponseProvenanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResponseProvenances.
     */
    cursor?: ResponseProvenanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResponseProvenances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResponseProvenances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResponseProvenances.
     */
    distinct?: ResponseProvenanceScalarFieldEnum | ResponseProvenanceScalarFieldEnum[]
  }

  /**
   * ResponseProvenance findFirstOrThrow
   */
  export type ResponseProvenanceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResponseProvenance
     */
    select?: ResponseProvenanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResponseProvenance
     */
    omit?: ResponseProvenanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResponseProvenanceInclude<ExtArgs> | null
    /**
     * Filter, which ResponseProvenance to fetch.
     */
    where?: ResponseProvenanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResponseProvenances to fetch.
     */
    orderBy?: ResponseProvenanceOrderByWithRelationInput | ResponseProvenanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResponseProvenances.
     */
    cursor?: ResponseProvenanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResponseProvenances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResponseProvenances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResponseProvenances.
     */
    distinct?: ResponseProvenanceScalarFieldEnum | ResponseProvenanceScalarFieldEnum[]
  }

  /**
   * ResponseProvenance findMany
   */
  export type ResponseProvenanceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResponseProvenance
     */
    select?: ResponseProvenanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResponseProvenance
     */
    omit?: ResponseProvenanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResponseProvenanceInclude<ExtArgs> | null
    /**
     * Filter, which ResponseProvenances to fetch.
     */
    where?: ResponseProvenanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResponseProvenances to fetch.
     */
    orderBy?: ResponseProvenanceOrderByWithRelationInput | ResponseProvenanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ResponseProvenances.
     */
    cursor?: ResponseProvenanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResponseProvenances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResponseProvenances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResponseProvenances.
     */
    distinct?: ResponseProvenanceScalarFieldEnum | ResponseProvenanceScalarFieldEnum[]
  }

  /**
   * ResponseProvenance create
   */
  export type ResponseProvenanceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResponseProvenance
     */
    select?: ResponseProvenanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResponseProvenance
     */
    omit?: ResponseProvenanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResponseProvenanceInclude<ExtArgs> | null
    /**
     * The data needed to create a ResponseProvenance.
     */
    data: XOR<ResponseProvenanceCreateInput, ResponseProvenanceUncheckedCreateInput>
  }

  /**
   * ResponseProvenance createMany
   */
  export type ResponseProvenanceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ResponseProvenances.
     */
    data: ResponseProvenanceCreateManyInput | ResponseProvenanceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResponseProvenance createManyAndReturn
   */
  export type ResponseProvenanceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResponseProvenance
     */
    select?: ResponseProvenanceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResponseProvenance
     */
    omit?: ResponseProvenanceOmit<ExtArgs> | null
    /**
     * The data used to create many ResponseProvenances.
     */
    data: ResponseProvenanceCreateManyInput | ResponseProvenanceCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResponseProvenanceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ResponseProvenance update
   */
  export type ResponseProvenanceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResponseProvenance
     */
    select?: ResponseProvenanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResponseProvenance
     */
    omit?: ResponseProvenanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResponseProvenanceInclude<ExtArgs> | null
    /**
     * The data needed to update a ResponseProvenance.
     */
    data: XOR<ResponseProvenanceUpdateInput, ResponseProvenanceUncheckedUpdateInput>
    /**
     * Choose, which ResponseProvenance to update.
     */
    where: ResponseProvenanceWhereUniqueInput
  }

  /**
   * ResponseProvenance updateMany
   */
  export type ResponseProvenanceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ResponseProvenances.
     */
    data: XOR<ResponseProvenanceUpdateManyMutationInput, ResponseProvenanceUncheckedUpdateManyInput>
    /**
     * Filter which ResponseProvenances to update
     */
    where?: ResponseProvenanceWhereInput
    /**
     * Limit how many ResponseProvenances to update.
     */
    limit?: number
  }

  /**
   * ResponseProvenance updateManyAndReturn
   */
  export type ResponseProvenanceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResponseProvenance
     */
    select?: ResponseProvenanceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResponseProvenance
     */
    omit?: ResponseProvenanceOmit<ExtArgs> | null
    /**
     * The data used to update ResponseProvenances.
     */
    data: XOR<ResponseProvenanceUpdateManyMutationInput, ResponseProvenanceUncheckedUpdateManyInput>
    /**
     * Filter which ResponseProvenances to update
     */
    where?: ResponseProvenanceWhereInput
    /**
     * Limit how many ResponseProvenances to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResponseProvenanceIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ResponseProvenance upsert
   */
  export type ResponseProvenanceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResponseProvenance
     */
    select?: ResponseProvenanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResponseProvenance
     */
    omit?: ResponseProvenanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResponseProvenanceInclude<ExtArgs> | null
    /**
     * The filter to search for the ResponseProvenance to update in case it exists.
     */
    where: ResponseProvenanceWhereUniqueInput
    /**
     * In case the ResponseProvenance found by the `where` argument doesn't exist, create a new ResponseProvenance with this data.
     */
    create: XOR<ResponseProvenanceCreateInput, ResponseProvenanceUncheckedCreateInput>
    /**
     * In case the ResponseProvenance was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResponseProvenanceUpdateInput, ResponseProvenanceUncheckedUpdateInput>
  }

  /**
   * ResponseProvenance delete
   */
  export type ResponseProvenanceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResponseProvenance
     */
    select?: ResponseProvenanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResponseProvenance
     */
    omit?: ResponseProvenanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResponseProvenanceInclude<ExtArgs> | null
    /**
     * Filter which ResponseProvenance to delete.
     */
    where: ResponseProvenanceWhereUniqueInput
  }

  /**
   * ResponseProvenance deleteMany
   */
  export type ResponseProvenanceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResponseProvenances to delete
     */
    where?: ResponseProvenanceWhereInput
    /**
     * Limit how many ResponseProvenances to delete.
     */
    limit?: number
  }

  /**
   * ResponseProvenance.source
   */
  export type ResponseProvenance$sourceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Source
     */
    select?: SourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Source
     */
    omit?: SourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SourceInclude<ExtArgs> | null
    where?: SourceWhereInput
  }

  /**
   * ResponseProvenance.message
   */
  export type ResponseProvenance$messageArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Message
     */
    omit?: MessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    where?: MessageWhereInput
  }

  /**
   * ResponseProvenance without action
   */
  export type ResponseProvenanceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResponseProvenance
     */
    select?: ResponseProvenanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResponseProvenance
     */
    omit?: ResponseProvenanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResponseProvenanceInclude<ExtArgs> | null
  }


  /**
   * Model DemandSignal
   */

  export type AggregateDemandSignal = {
    _count: DemandSignalCountAggregateOutputType | null
    _min: DemandSignalMinAggregateOutputType | null
    _max: DemandSignalMaxAggregateOutputType | null
  }

  export type DemandSignalMinAggregateOutputType = {
    id: string | null
    userId: string | null
    reason: string | null
    createdAt: Date | null
  }

  export type DemandSignalMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    reason: string | null
    createdAt: Date | null
  }

  export type DemandSignalCountAggregateOutputType = {
    id: number
    userId: number
    reason: number
    createdAt: number
    _all: number
  }


  export type DemandSignalMinAggregateInputType = {
    id?: true
    userId?: true
    reason?: true
    createdAt?: true
  }

  export type DemandSignalMaxAggregateInputType = {
    id?: true
    userId?: true
    reason?: true
    createdAt?: true
  }

  export type DemandSignalCountAggregateInputType = {
    id?: true
    userId?: true
    reason?: true
    createdAt?: true
    _all?: true
  }

  export type DemandSignalAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DemandSignal to aggregate.
     */
    where?: DemandSignalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DemandSignals to fetch.
     */
    orderBy?: DemandSignalOrderByWithRelationInput | DemandSignalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DemandSignalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DemandSignals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DemandSignals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DemandSignals
    **/
    _count?: true | DemandSignalCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DemandSignalMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DemandSignalMaxAggregateInputType
  }

  export type GetDemandSignalAggregateType<T extends DemandSignalAggregateArgs> = {
        [P in keyof T & keyof AggregateDemandSignal]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDemandSignal[P]>
      : GetScalarType<T[P], AggregateDemandSignal[P]>
  }




  export type DemandSignalGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DemandSignalWhereInput
    orderBy?: DemandSignalOrderByWithAggregationInput | DemandSignalOrderByWithAggregationInput[]
    by: DemandSignalScalarFieldEnum[] | DemandSignalScalarFieldEnum
    having?: DemandSignalScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DemandSignalCountAggregateInputType | true
    _min?: DemandSignalMinAggregateInputType
    _max?: DemandSignalMaxAggregateInputType
  }

  export type DemandSignalGroupByOutputType = {
    id: string
    userId: string | null
    reason: string
    createdAt: Date
    _count: DemandSignalCountAggregateOutputType | null
    _min: DemandSignalMinAggregateOutputType | null
    _max: DemandSignalMaxAggregateOutputType | null
  }

  type GetDemandSignalGroupByPayload<T extends DemandSignalGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DemandSignalGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DemandSignalGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DemandSignalGroupByOutputType[P]>
            : GetScalarType<T[P], DemandSignalGroupByOutputType[P]>
        }
      >
    >


  export type DemandSignalSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    reason?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["demandSignal"]>

  export type DemandSignalSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    reason?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["demandSignal"]>

  export type DemandSignalSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    reason?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["demandSignal"]>

  export type DemandSignalSelectScalar = {
    id?: boolean
    userId?: boolean
    reason?: boolean
    createdAt?: boolean
  }

  export type DemandSignalOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "reason" | "createdAt", ExtArgs["result"]["demandSignal"]>

  export type $DemandSignalPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DemandSignal"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string | null
      reason: string
      createdAt: Date
    }, ExtArgs["result"]["demandSignal"]>
    composites: {}
  }

  type DemandSignalGetPayload<S extends boolean | null | undefined | DemandSignalDefaultArgs> = $Result.GetResult<Prisma.$DemandSignalPayload, S>

  type DemandSignalCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DemandSignalFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DemandSignalCountAggregateInputType | true
    }

  export interface DemandSignalDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DemandSignal'], meta: { name: 'DemandSignal' } }
    /**
     * Find zero or one DemandSignal that matches the filter.
     * @param {DemandSignalFindUniqueArgs} args - Arguments to find a DemandSignal
     * @example
     * // Get one DemandSignal
     * const demandSignal = await prisma.demandSignal.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DemandSignalFindUniqueArgs>(args: SelectSubset<T, DemandSignalFindUniqueArgs<ExtArgs>>): Prisma__DemandSignalClient<$Result.GetResult<Prisma.$DemandSignalPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DemandSignal that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DemandSignalFindUniqueOrThrowArgs} args - Arguments to find a DemandSignal
     * @example
     * // Get one DemandSignal
     * const demandSignal = await prisma.demandSignal.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DemandSignalFindUniqueOrThrowArgs>(args: SelectSubset<T, DemandSignalFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DemandSignalClient<$Result.GetResult<Prisma.$DemandSignalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DemandSignal that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemandSignalFindFirstArgs} args - Arguments to find a DemandSignal
     * @example
     * // Get one DemandSignal
     * const demandSignal = await prisma.demandSignal.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DemandSignalFindFirstArgs>(args?: SelectSubset<T, DemandSignalFindFirstArgs<ExtArgs>>): Prisma__DemandSignalClient<$Result.GetResult<Prisma.$DemandSignalPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DemandSignal that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemandSignalFindFirstOrThrowArgs} args - Arguments to find a DemandSignal
     * @example
     * // Get one DemandSignal
     * const demandSignal = await prisma.demandSignal.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DemandSignalFindFirstOrThrowArgs>(args?: SelectSubset<T, DemandSignalFindFirstOrThrowArgs<ExtArgs>>): Prisma__DemandSignalClient<$Result.GetResult<Prisma.$DemandSignalPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DemandSignals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemandSignalFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DemandSignals
     * const demandSignals = await prisma.demandSignal.findMany()
     * 
     * // Get first 10 DemandSignals
     * const demandSignals = await prisma.demandSignal.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const demandSignalWithIdOnly = await prisma.demandSignal.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DemandSignalFindManyArgs>(args?: SelectSubset<T, DemandSignalFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DemandSignalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DemandSignal.
     * @param {DemandSignalCreateArgs} args - Arguments to create a DemandSignal.
     * @example
     * // Create one DemandSignal
     * const DemandSignal = await prisma.demandSignal.create({
     *   data: {
     *     // ... data to create a DemandSignal
     *   }
     * })
     * 
     */
    create<T extends DemandSignalCreateArgs>(args: SelectSubset<T, DemandSignalCreateArgs<ExtArgs>>): Prisma__DemandSignalClient<$Result.GetResult<Prisma.$DemandSignalPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DemandSignals.
     * @param {DemandSignalCreateManyArgs} args - Arguments to create many DemandSignals.
     * @example
     * // Create many DemandSignals
     * const demandSignal = await prisma.demandSignal.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DemandSignalCreateManyArgs>(args?: SelectSubset<T, DemandSignalCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DemandSignals and returns the data saved in the database.
     * @param {DemandSignalCreateManyAndReturnArgs} args - Arguments to create many DemandSignals.
     * @example
     * // Create many DemandSignals
     * const demandSignal = await prisma.demandSignal.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DemandSignals and only return the `id`
     * const demandSignalWithIdOnly = await prisma.demandSignal.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DemandSignalCreateManyAndReturnArgs>(args?: SelectSubset<T, DemandSignalCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DemandSignalPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DemandSignal.
     * @param {DemandSignalDeleteArgs} args - Arguments to delete one DemandSignal.
     * @example
     * // Delete one DemandSignal
     * const DemandSignal = await prisma.demandSignal.delete({
     *   where: {
     *     // ... filter to delete one DemandSignal
     *   }
     * })
     * 
     */
    delete<T extends DemandSignalDeleteArgs>(args: SelectSubset<T, DemandSignalDeleteArgs<ExtArgs>>): Prisma__DemandSignalClient<$Result.GetResult<Prisma.$DemandSignalPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DemandSignal.
     * @param {DemandSignalUpdateArgs} args - Arguments to update one DemandSignal.
     * @example
     * // Update one DemandSignal
     * const demandSignal = await prisma.demandSignal.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DemandSignalUpdateArgs>(args: SelectSubset<T, DemandSignalUpdateArgs<ExtArgs>>): Prisma__DemandSignalClient<$Result.GetResult<Prisma.$DemandSignalPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DemandSignals.
     * @param {DemandSignalDeleteManyArgs} args - Arguments to filter DemandSignals to delete.
     * @example
     * // Delete a few DemandSignals
     * const { count } = await prisma.demandSignal.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DemandSignalDeleteManyArgs>(args?: SelectSubset<T, DemandSignalDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DemandSignals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemandSignalUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DemandSignals
     * const demandSignal = await prisma.demandSignal.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DemandSignalUpdateManyArgs>(args: SelectSubset<T, DemandSignalUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DemandSignals and returns the data updated in the database.
     * @param {DemandSignalUpdateManyAndReturnArgs} args - Arguments to update many DemandSignals.
     * @example
     * // Update many DemandSignals
     * const demandSignal = await prisma.demandSignal.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DemandSignals and only return the `id`
     * const demandSignalWithIdOnly = await prisma.demandSignal.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DemandSignalUpdateManyAndReturnArgs>(args: SelectSubset<T, DemandSignalUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DemandSignalPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DemandSignal.
     * @param {DemandSignalUpsertArgs} args - Arguments to update or create a DemandSignal.
     * @example
     * // Update or create a DemandSignal
     * const demandSignal = await prisma.demandSignal.upsert({
     *   create: {
     *     // ... data to create a DemandSignal
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DemandSignal we want to update
     *   }
     * })
     */
    upsert<T extends DemandSignalUpsertArgs>(args: SelectSubset<T, DemandSignalUpsertArgs<ExtArgs>>): Prisma__DemandSignalClient<$Result.GetResult<Prisma.$DemandSignalPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DemandSignals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemandSignalCountArgs} args - Arguments to filter DemandSignals to count.
     * @example
     * // Count the number of DemandSignals
     * const count = await prisma.demandSignal.count({
     *   where: {
     *     // ... the filter for the DemandSignals we want to count
     *   }
     * })
    **/
    count<T extends DemandSignalCountArgs>(
      args?: Subset<T, DemandSignalCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DemandSignalCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DemandSignal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemandSignalAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DemandSignalAggregateArgs>(args: Subset<T, DemandSignalAggregateArgs>): Prisma.PrismaPromise<GetDemandSignalAggregateType<T>>

    /**
     * Group by DemandSignal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemandSignalGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DemandSignalGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DemandSignalGroupByArgs['orderBy'] }
        : { orderBy?: DemandSignalGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DemandSignalGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDemandSignalGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DemandSignal model
   */
  readonly fields: DemandSignalFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DemandSignal.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DemandSignalClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DemandSignal model
   */
  interface DemandSignalFieldRefs {
    readonly id: FieldRef<"DemandSignal", 'String'>
    readonly userId: FieldRef<"DemandSignal", 'String'>
    readonly reason: FieldRef<"DemandSignal", 'String'>
    readonly createdAt: FieldRef<"DemandSignal", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DemandSignal findUnique
   */
  export type DemandSignalFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandSignal
     */
    select?: DemandSignalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandSignal
     */
    omit?: DemandSignalOmit<ExtArgs> | null
    /**
     * Filter, which DemandSignal to fetch.
     */
    where: DemandSignalWhereUniqueInput
  }

  /**
   * DemandSignal findUniqueOrThrow
   */
  export type DemandSignalFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandSignal
     */
    select?: DemandSignalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandSignal
     */
    omit?: DemandSignalOmit<ExtArgs> | null
    /**
     * Filter, which DemandSignal to fetch.
     */
    where: DemandSignalWhereUniqueInput
  }

  /**
   * DemandSignal findFirst
   */
  export type DemandSignalFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandSignal
     */
    select?: DemandSignalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandSignal
     */
    omit?: DemandSignalOmit<ExtArgs> | null
    /**
     * Filter, which DemandSignal to fetch.
     */
    where?: DemandSignalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DemandSignals to fetch.
     */
    orderBy?: DemandSignalOrderByWithRelationInput | DemandSignalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DemandSignals.
     */
    cursor?: DemandSignalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DemandSignals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DemandSignals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DemandSignals.
     */
    distinct?: DemandSignalScalarFieldEnum | DemandSignalScalarFieldEnum[]
  }

  /**
   * DemandSignal findFirstOrThrow
   */
  export type DemandSignalFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandSignal
     */
    select?: DemandSignalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandSignal
     */
    omit?: DemandSignalOmit<ExtArgs> | null
    /**
     * Filter, which DemandSignal to fetch.
     */
    where?: DemandSignalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DemandSignals to fetch.
     */
    orderBy?: DemandSignalOrderByWithRelationInput | DemandSignalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DemandSignals.
     */
    cursor?: DemandSignalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DemandSignals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DemandSignals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DemandSignals.
     */
    distinct?: DemandSignalScalarFieldEnum | DemandSignalScalarFieldEnum[]
  }

  /**
   * DemandSignal findMany
   */
  export type DemandSignalFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandSignal
     */
    select?: DemandSignalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandSignal
     */
    omit?: DemandSignalOmit<ExtArgs> | null
    /**
     * Filter, which DemandSignals to fetch.
     */
    where?: DemandSignalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DemandSignals to fetch.
     */
    orderBy?: DemandSignalOrderByWithRelationInput | DemandSignalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DemandSignals.
     */
    cursor?: DemandSignalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DemandSignals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DemandSignals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DemandSignals.
     */
    distinct?: DemandSignalScalarFieldEnum | DemandSignalScalarFieldEnum[]
  }

  /**
   * DemandSignal create
   */
  export type DemandSignalCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandSignal
     */
    select?: DemandSignalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandSignal
     */
    omit?: DemandSignalOmit<ExtArgs> | null
    /**
     * The data needed to create a DemandSignal.
     */
    data: XOR<DemandSignalCreateInput, DemandSignalUncheckedCreateInput>
  }

  /**
   * DemandSignal createMany
   */
  export type DemandSignalCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DemandSignals.
     */
    data: DemandSignalCreateManyInput | DemandSignalCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DemandSignal createManyAndReturn
   */
  export type DemandSignalCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandSignal
     */
    select?: DemandSignalSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DemandSignal
     */
    omit?: DemandSignalOmit<ExtArgs> | null
    /**
     * The data used to create many DemandSignals.
     */
    data: DemandSignalCreateManyInput | DemandSignalCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DemandSignal update
   */
  export type DemandSignalUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandSignal
     */
    select?: DemandSignalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandSignal
     */
    omit?: DemandSignalOmit<ExtArgs> | null
    /**
     * The data needed to update a DemandSignal.
     */
    data: XOR<DemandSignalUpdateInput, DemandSignalUncheckedUpdateInput>
    /**
     * Choose, which DemandSignal to update.
     */
    where: DemandSignalWhereUniqueInput
  }

  /**
   * DemandSignal updateMany
   */
  export type DemandSignalUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DemandSignals.
     */
    data: XOR<DemandSignalUpdateManyMutationInput, DemandSignalUncheckedUpdateManyInput>
    /**
     * Filter which DemandSignals to update
     */
    where?: DemandSignalWhereInput
    /**
     * Limit how many DemandSignals to update.
     */
    limit?: number
  }

  /**
   * DemandSignal updateManyAndReturn
   */
  export type DemandSignalUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandSignal
     */
    select?: DemandSignalSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DemandSignal
     */
    omit?: DemandSignalOmit<ExtArgs> | null
    /**
     * The data used to update DemandSignals.
     */
    data: XOR<DemandSignalUpdateManyMutationInput, DemandSignalUncheckedUpdateManyInput>
    /**
     * Filter which DemandSignals to update
     */
    where?: DemandSignalWhereInput
    /**
     * Limit how many DemandSignals to update.
     */
    limit?: number
  }

  /**
   * DemandSignal upsert
   */
  export type DemandSignalUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandSignal
     */
    select?: DemandSignalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandSignal
     */
    omit?: DemandSignalOmit<ExtArgs> | null
    /**
     * The filter to search for the DemandSignal to update in case it exists.
     */
    where: DemandSignalWhereUniqueInput
    /**
     * In case the DemandSignal found by the `where` argument doesn't exist, create a new DemandSignal with this data.
     */
    create: XOR<DemandSignalCreateInput, DemandSignalUncheckedCreateInput>
    /**
     * In case the DemandSignal was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DemandSignalUpdateInput, DemandSignalUncheckedUpdateInput>
  }

  /**
   * DemandSignal delete
   */
  export type DemandSignalDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandSignal
     */
    select?: DemandSignalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandSignal
     */
    omit?: DemandSignalOmit<ExtArgs> | null
    /**
     * Filter which DemandSignal to delete.
     */
    where: DemandSignalWhereUniqueInput
  }

  /**
   * DemandSignal deleteMany
   */
  export type DemandSignalDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DemandSignals to delete
     */
    where?: DemandSignalWhereInput
    /**
     * Limit how many DemandSignals to delete.
     */
    limit?: number
  }

  /**
   * DemandSignal without action
   */
  export type DemandSignalDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandSignal
     */
    select?: DemandSignalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandSignal
     */
    omit?: DemandSignalOmit<ExtArgs> | null
  }


  /**
   * Model Waitlist
   */

  export type AggregateWaitlist = {
    _count: WaitlistCountAggregateOutputType | null
    _min: WaitlistMinAggregateOutputType | null
    _max: WaitlistMaxAggregateOutputType | null
  }

  export type WaitlistMinAggregateOutputType = {
    id: string | null
    email: string | null
    isClaimed: boolean | null
    createdAt: Date | null
  }

  export type WaitlistMaxAggregateOutputType = {
    id: string | null
    email: string | null
    isClaimed: boolean | null
    createdAt: Date | null
  }

  export type WaitlistCountAggregateOutputType = {
    id: number
    email: number
    isClaimed: number
    createdAt: number
    _all: number
  }


  export type WaitlistMinAggregateInputType = {
    id?: true
    email?: true
    isClaimed?: true
    createdAt?: true
  }

  export type WaitlistMaxAggregateInputType = {
    id?: true
    email?: true
    isClaimed?: true
    createdAt?: true
  }

  export type WaitlistCountAggregateInputType = {
    id?: true
    email?: true
    isClaimed?: true
    createdAt?: true
    _all?: true
  }

  export type WaitlistAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Waitlist to aggregate.
     */
    where?: WaitlistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Waitlists to fetch.
     */
    orderBy?: WaitlistOrderByWithRelationInput | WaitlistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WaitlistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Waitlists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Waitlists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Waitlists
    **/
    _count?: true | WaitlistCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WaitlistMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WaitlistMaxAggregateInputType
  }

  export type GetWaitlistAggregateType<T extends WaitlistAggregateArgs> = {
        [P in keyof T & keyof AggregateWaitlist]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWaitlist[P]>
      : GetScalarType<T[P], AggregateWaitlist[P]>
  }




  export type WaitlistGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WaitlistWhereInput
    orderBy?: WaitlistOrderByWithAggregationInput | WaitlistOrderByWithAggregationInput[]
    by: WaitlistScalarFieldEnum[] | WaitlistScalarFieldEnum
    having?: WaitlistScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WaitlistCountAggregateInputType | true
    _min?: WaitlistMinAggregateInputType
    _max?: WaitlistMaxAggregateInputType
  }

  export type WaitlistGroupByOutputType = {
    id: string
    email: string
    isClaimed: boolean | null
    createdAt: Date | null
    _count: WaitlistCountAggregateOutputType | null
    _min: WaitlistMinAggregateOutputType | null
    _max: WaitlistMaxAggregateOutputType | null
  }

  type GetWaitlistGroupByPayload<T extends WaitlistGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WaitlistGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WaitlistGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WaitlistGroupByOutputType[P]>
            : GetScalarType<T[P], WaitlistGroupByOutputType[P]>
        }
      >
    >


  export type WaitlistSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    isClaimed?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["waitlist"]>

  export type WaitlistSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    isClaimed?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["waitlist"]>

  export type WaitlistSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    isClaimed?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["waitlist"]>

  export type WaitlistSelectScalar = {
    id?: boolean
    email?: boolean
    isClaimed?: boolean
    createdAt?: boolean
  }

  export type WaitlistOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "isClaimed" | "createdAt", ExtArgs["result"]["waitlist"]>

  export type $WaitlistPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Waitlist"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      isClaimed: boolean | null
      createdAt: Date | null
    }, ExtArgs["result"]["waitlist"]>
    composites: {}
  }

  type WaitlistGetPayload<S extends boolean | null | undefined | WaitlistDefaultArgs> = $Result.GetResult<Prisma.$WaitlistPayload, S>

  type WaitlistCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WaitlistFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WaitlistCountAggregateInputType | true
    }

  export interface WaitlistDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Waitlist'], meta: { name: 'Waitlist' } }
    /**
     * Find zero or one Waitlist that matches the filter.
     * @param {WaitlistFindUniqueArgs} args - Arguments to find a Waitlist
     * @example
     * // Get one Waitlist
     * const waitlist = await prisma.waitlist.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WaitlistFindUniqueArgs>(args: SelectSubset<T, WaitlistFindUniqueArgs<ExtArgs>>): Prisma__WaitlistClient<$Result.GetResult<Prisma.$WaitlistPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Waitlist that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WaitlistFindUniqueOrThrowArgs} args - Arguments to find a Waitlist
     * @example
     * // Get one Waitlist
     * const waitlist = await prisma.waitlist.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WaitlistFindUniqueOrThrowArgs>(args: SelectSubset<T, WaitlistFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WaitlistClient<$Result.GetResult<Prisma.$WaitlistPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Waitlist that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaitlistFindFirstArgs} args - Arguments to find a Waitlist
     * @example
     * // Get one Waitlist
     * const waitlist = await prisma.waitlist.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WaitlistFindFirstArgs>(args?: SelectSubset<T, WaitlistFindFirstArgs<ExtArgs>>): Prisma__WaitlistClient<$Result.GetResult<Prisma.$WaitlistPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Waitlist that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaitlistFindFirstOrThrowArgs} args - Arguments to find a Waitlist
     * @example
     * // Get one Waitlist
     * const waitlist = await prisma.waitlist.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WaitlistFindFirstOrThrowArgs>(args?: SelectSubset<T, WaitlistFindFirstOrThrowArgs<ExtArgs>>): Prisma__WaitlistClient<$Result.GetResult<Prisma.$WaitlistPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Waitlists that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaitlistFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Waitlists
     * const waitlists = await prisma.waitlist.findMany()
     * 
     * // Get first 10 Waitlists
     * const waitlists = await prisma.waitlist.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const waitlistWithIdOnly = await prisma.waitlist.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WaitlistFindManyArgs>(args?: SelectSubset<T, WaitlistFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaitlistPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Waitlist.
     * @param {WaitlistCreateArgs} args - Arguments to create a Waitlist.
     * @example
     * // Create one Waitlist
     * const Waitlist = await prisma.waitlist.create({
     *   data: {
     *     // ... data to create a Waitlist
     *   }
     * })
     * 
     */
    create<T extends WaitlistCreateArgs>(args: SelectSubset<T, WaitlistCreateArgs<ExtArgs>>): Prisma__WaitlistClient<$Result.GetResult<Prisma.$WaitlistPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Waitlists.
     * @param {WaitlistCreateManyArgs} args - Arguments to create many Waitlists.
     * @example
     * // Create many Waitlists
     * const waitlist = await prisma.waitlist.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WaitlistCreateManyArgs>(args?: SelectSubset<T, WaitlistCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Waitlists and returns the data saved in the database.
     * @param {WaitlistCreateManyAndReturnArgs} args - Arguments to create many Waitlists.
     * @example
     * // Create many Waitlists
     * const waitlist = await prisma.waitlist.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Waitlists and only return the `id`
     * const waitlistWithIdOnly = await prisma.waitlist.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WaitlistCreateManyAndReturnArgs>(args?: SelectSubset<T, WaitlistCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaitlistPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Waitlist.
     * @param {WaitlistDeleteArgs} args - Arguments to delete one Waitlist.
     * @example
     * // Delete one Waitlist
     * const Waitlist = await prisma.waitlist.delete({
     *   where: {
     *     // ... filter to delete one Waitlist
     *   }
     * })
     * 
     */
    delete<T extends WaitlistDeleteArgs>(args: SelectSubset<T, WaitlistDeleteArgs<ExtArgs>>): Prisma__WaitlistClient<$Result.GetResult<Prisma.$WaitlistPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Waitlist.
     * @param {WaitlistUpdateArgs} args - Arguments to update one Waitlist.
     * @example
     * // Update one Waitlist
     * const waitlist = await prisma.waitlist.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WaitlistUpdateArgs>(args: SelectSubset<T, WaitlistUpdateArgs<ExtArgs>>): Prisma__WaitlistClient<$Result.GetResult<Prisma.$WaitlistPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Waitlists.
     * @param {WaitlistDeleteManyArgs} args - Arguments to filter Waitlists to delete.
     * @example
     * // Delete a few Waitlists
     * const { count } = await prisma.waitlist.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WaitlistDeleteManyArgs>(args?: SelectSubset<T, WaitlistDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Waitlists.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaitlistUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Waitlists
     * const waitlist = await prisma.waitlist.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WaitlistUpdateManyArgs>(args: SelectSubset<T, WaitlistUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Waitlists and returns the data updated in the database.
     * @param {WaitlistUpdateManyAndReturnArgs} args - Arguments to update many Waitlists.
     * @example
     * // Update many Waitlists
     * const waitlist = await prisma.waitlist.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Waitlists and only return the `id`
     * const waitlistWithIdOnly = await prisma.waitlist.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WaitlistUpdateManyAndReturnArgs>(args: SelectSubset<T, WaitlistUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaitlistPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Waitlist.
     * @param {WaitlistUpsertArgs} args - Arguments to update or create a Waitlist.
     * @example
     * // Update or create a Waitlist
     * const waitlist = await prisma.waitlist.upsert({
     *   create: {
     *     // ... data to create a Waitlist
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Waitlist we want to update
     *   }
     * })
     */
    upsert<T extends WaitlistUpsertArgs>(args: SelectSubset<T, WaitlistUpsertArgs<ExtArgs>>): Prisma__WaitlistClient<$Result.GetResult<Prisma.$WaitlistPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Waitlists.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaitlistCountArgs} args - Arguments to filter Waitlists to count.
     * @example
     * // Count the number of Waitlists
     * const count = await prisma.waitlist.count({
     *   where: {
     *     // ... the filter for the Waitlists we want to count
     *   }
     * })
    **/
    count<T extends WaitlistCountArgs>(
      args?: Subset<T, WaitlistCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WaitlistCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Waitlist.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaitlistAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WaitlistAggregateArgs>(args: Subset<T, WaitlistAggregateArgs>): Prisma.PrismaPromise<GetWaitlistAggregateType<T>>

    /**
     * Group by Waitlist.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaitlistGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WaitlistGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WaitlistGroupByArgs['orderBy'] }
        : { orderBy?: WaitlistGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WaitlistGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWaitlistGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Waitlist model
   */
  readonly fields: WaitlistFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Waitlist.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WaitlistClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Waitlist model
   */
  interface WaitlistFieldRefs {
    readonly id: FieldRef<"Waitlist", 'String'>
    readonly email: FieldRef<"Waitlist", 'String'>
    readonly isClaimed: FieldRef<"Waitlist", 'Boolean'>
    readonly createdAt: FieldRef<"Waitlist", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Waitlist findUnique
   */
  export type WaitlistFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waitlist
     */
    select?: WaitlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Waitlist
     */
    omit?: WaitlistOmit<ExtArgs> | null
    /**
     * Filter, which Waitlist to fetch.
     */
    where: WaitlistWhereUniqueInput
  }

  /**
   * Waitlist findUniqueOrThrow
   */
  export type WaitlistFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waitlist
     */
    select?: WaitlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Waitlist
     */
    omit?: WaitlistOmit<ExtArgs> | null
    /**
     * Filter, which Waitlist to fetch.
     */
    where: WaitlistWhereUniqueInput
  }

  /**
   * Waitlist findFirst
   */
  export type WaitlistFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waitlist
     */
    select?: WaitlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Waitlist
     */
    omit?: WaitlistOmit<ExtArgs> | null
    /**
     * Filter, which Waitlist to fetch.
     */
    where?: WaitlistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Waitlists to fetch.
     */
    orderBy?: WaitlistOrderByWithRelationInput | WaitlistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Waitlists.
     */
    cursor?: WaitlistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Waitlists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Waitlists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Waitlists.
     */
    distinct?: WaitlistScalarFieldEnum | WaitlistScalarFieldEnum[]
  }

  /**
   * Waitlist findFirstOrThrow
   */
  export type WaitlistFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waitlist
     */
    select?: WaitlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Waitlist
     */
    omit?: WaitlistOmit<ExtArgs> | null
    /**
     * Filter, which Waitlist to fetch.
     */
    where?: WaitlistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Waitlists to fetch.
     */
    orderBy?: WaitlistOrderByWithRelationInput | WaitlistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Waitlists.
     */
    cursor?: WaitlistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Waitlists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Waitlists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Waitlists.
     */
    distinct?: WaitlistScalarFieldEnum | WaitlistScalarFieldEnum[]
  }

  /**
   * Waitlist findMany
   */
  export type WaitlistFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waitlist
     */
    select?: WaitlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Waitlist
     */
    omit?: WaitlistOmit<ExtArgs> | null
    /**
     * Filter, which Waitlists to fetch.
     */
    where?: WaitlistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Waitlists to fetch.
     */
    orderBy?: WaitlistOrderByWithRelationInput | WaitlistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Waitlists.
     */
    cursor?: WaitlistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Waitlists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Waitlists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Waitlists.
     */
    distinct?: WaitlistScalarFieldEnum | WaitlistScalarFieldEnum[]
  }

  /**
   * Waitlist create
   */
  export type WaitlistCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waitlist
     */
    select?: WaitlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Waitlist
     */
    omit?: WaitlistOmit<ExtArgs> | null
    /**
     * The data needed to create a Waitlist.
     */
    data: XOR<WaitlistCreateInput, WaitlistUncheckedCreateInput>
  }

  /**
   * Waitlist createMany
   */
  export type WaitlistCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Waitlists.
     */
    data: WaitlistCreateManyInput | WaitlistCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Waitlist createManyAndReturn
   */
  export type WaitlistCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waitlist
     */
    select?: WaitlistSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Waitlist
     */
    omit?: WaitlistOmit<ExtArgs> | null
    /**
     * The data used to create many Waitlists.
     */
    data: WaitlistCreateManyInput | WaitlistCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Waitlist update
   */
  export type WaitlistUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waitlist
     */
    select?: WaitlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Waitlist
     */
    omit?: WaitlistOmit<ExtArgs> | null
    /**
     * The data needed to update a Waitlist.
     */
    data: XOR<WaitlistUpdateInput, WaitlistUncheckedUpdateInput>
    /**
     * Choose, which Waitlist to update.
     */
    where: WaitlistWhereUniqueInput
  }

  /**
   * Waitlist updateMany
   */
  export type WaitlistUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Waitlists.
     */
    data: XOR<WaitlistUpdateManyMutationInput, WaitlistUncheckedUpdateManyInput>
    /**
     * Filter which Waitlists to update
     */
    where?: WaitlistWhereInput
    /**
     * Limit how many Waitlists to update.
     */
    limit?: number
  }

  /**
   * Waitlist updateManyAndReturn
   */
  export type WaitlistUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waitlist
     */
    select?: WaitlistSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Waitlist
     */
    omit?: WaitlistOmit<ExtArgs> | null
    /**
     * The data used to update Waitlists.
     */
    data: XOR<WaitlistUpdateManyMutationInput, WaitlistUncheckedUpdateManyInput>
    /**
     * Filter which Waitlists to update
     */
    where?: WaitlistWhereInput
    /**
     * Limit how many Waitlists to update.
     */
    limit?: number
  }

  /**
   * Waitlist upsert
   */
  export type WaitlistUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waitlist
     */
    select?: WaitlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Waitlist
     */
    omit?: WaitlistOmit<ExtArgs> | null
    /**
     * The filter to search for the Waitlist to update in case it exists.
     */
    where: WaitlistWhereUniqueInput
    /**
     * In case the Waitlist found by the `where` argument doesn't exist, create a new Waitlist with this data.
     */
    create: XOR<WaitlistCreateInput, WaitlistUncheckedCreateInput>
    /**
     * In case the Waitlist was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WaitlistUpdateInput, WaitlistUncheckedUpdateInput>
  }

  /**
   * Waitlist delete
   */
  export type WaitlistDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waitlist
     */
    select?: WaitlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Waitlist
     */
    omit?: WaitlistOmit<ExtArgs> | null
    /**
     * Filter which Waitlist to delete.
     */
    where: WaitlistWhereUniqueInput
  }

  /**
   * Waitlist deleteMany
   */
  export type WaitlistDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Waitlists to delete
     */
    where?: WaitlistWhereInput
    /**
     * Limit how many Waitlists to delete.
     */
    limit?: number
  }

  /**
   * Waitlist without action
   */
  export type WaitlistDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waitlist
     */
    select?: WaitlistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Waitlist
     */
    omit?: WaitlistOmit<ExtArgs> | null
  }


  /**
   * Model PDFTemplate
   */

  export type AggregatePDFTemplate = {
    _count: PDFTemplateCountAggregateOutputType | null
    _min: PDFTemplateMinAggregateOutputType | null
    _max: PDFTemplateMaxAggregateOutputType | null
  }

  export type PDFTemplateMinAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PDFTemplateMaxAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PDFTemplateCountAggregateOutputType = {
    id: number
    name: number
    description: number
    config: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type PDFTemplateMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PDFTemplateMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PDFTemplateCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    config?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type PDFTemplateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PDFTemplate to aggregate.
     */
    where?: PDFTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PDFTemplates to fetch.
     */
    orderBy?: PDFTemplateOrderByWithRelationInput | PDFTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PDFTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PDFTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PDFTemplates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PDFTemplates
    **/
    _count?: true | PDFTemplateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PDFTemplateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PDFTemplateMaxAggregateInputType
  }

  export type GetPDFTemplateAggregateType<T extends PDFTemplateAggregateArgs> = {
        [P in keyof T & keyof AggregatePDFTemplate]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePDFTemplate[P]>
      : GetScalarType<T[P], AggregatePDFTemplate[P]>
  }




  export type PDFTemplateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PDFTemplateWhereInput
    orderBy?: PDFTemplateOrderByWithAggregationInput | PDFTemplateOrderByWithAggregationInput[]
    by: PDFTemplateScalarFieldEnum[] | PDFTemplateScalarFieldEnum
    having?: PDFTemplateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PDFTemplateCountAggregateInputType | true
    _min?: PDFTemplateMinAggregateInputType
    _max?: PDFTemplateMaxAggregateInputType
  }

  export type PDFTemplateGroupByOutputType = {
    id: string
    name: string
    description: string | null
    config: JsonValue
    createdAt: Date
    updatedAt: Date
    _count: PDFTemplateCountAggregateOutputType | null
    _min: PDFTemplateMinAggregateOutputType | null
    _max: PDFTemplateMaxAggregateOutputType | null
  }

  type GetPDFTemplateGroupByPayload<T extends PDFTemplateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PDFTemplateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PDFTemplateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PDFTemplateGroupByOutputType[P]>
            : GetScalarType<T[P], PDFTemplateGroupByOutputType[P]>
        }
      >
    >


  export type PDFTemplateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    config?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["pDFTemplate"]>

  export type PDFTemplateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    config?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["pDFTemplate"]>

  export type PDFTemplateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    config?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["pDFTemplate"]>

  export type PDFTemplateSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    config?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type PDFTemplateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "config" | "createdAt" | "updatedAt", ExtArgs["result"]["pDFTemplate"]>

  export type $PDFTemplatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PDFTemplate"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      description: string | null
      config: Prisma.JsonValue
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["pDFTemplate"]>
    composites: {}
  }

  type PDFTemplateGetPayload<S extends boolean | null | undefined | PDFTemplateDefaultArgs> = $Result.GetResult<Prisma.$PDFTemplatePayload, S>

  type PDFTemplateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PDFTemplateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PDFTemplateCountAggregateInputType | true
    }

  export interface PDFTemplateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PDFTemplate'], meta: { name: 'PDFTemplate' } }
    /**
     * Find zero or one PDFTemplate that matches the filter.
     * @param {PDFTemplateFindUniqueArgs} args - Arguments to find a PDFTemplate
     * @example
     * // Get one PDFTemplate
     * const pDFTemplate = await prisma.pDFTemplate.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PDFTemplateFindUniqueArgs>(args: SelectSubset<T, PDFTemplateFindUniqueArgs<ExtArgs>>): Prisma__PDFTemplateClient<$Result.GetResult<Prisma.$PDFTemplatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PDFTemplate that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PDFTemplateFindUniqueOrThrowArgs} args - Arguments to find a PDFTemplate
     * @example
     * // Get one PDFTemplate
     * const pDFTemplate = await prisma.pDFTemplate.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PDFTemplateFindUniqueOrThrowArgs>(args: SelectSubset<T, PDFTemplateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PDFTemplateClient<$Result.GetResult<Prisma.$PDFTemplatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PDFTemplate that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PDFTemplateFindFirstArgs} args - Arguments to find a PDFTemplate
     * @example
     * // Get one PDFTemplate
     * const pDFTemplate = await prisma.pDFTemplate.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PDFTemplateFindFirstArgs>(args?: SelectSubset<T, PDFTemplateFindFirstArgs<ExtArgs>>): Prisma__PDFTemplateClient<$Result.GetResult<Prisma.$PDFTemplatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PDFTemplate that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PDFTemplateFindFirstOrThrowArgs} args - Arguments to find a PDFTemplate
     * @example
     * // Get one PDFTemplate
     * const pDFTemplate = await prisma.pDFTemplate.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PDFTemplateFindFirstOrThrowArgs>(args?: SelectSubset<T, PDFTemplateFindFirstOrThrowArgs<ExtArgs>>): Prisma__PDFTemplateClient<$Result.GetResult<Prisma.$PDFTemplatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PDFTemplates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PDFTemplateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PDFTemplates
     * const pDFTemplates = await prisma.pDFTemplate.findMany()
     * 
     * // Get first 10 PDFTemplates
     * const pDFTemplates = await prisma.pDFTemplate.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const pDFTemplateWithIdOnly = await prisma.pDFTemplate.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PDFTemplateFindManyArgs>(args?: SelectSubset<T, PDFTemplateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PDFTemplatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PDFTemplate.
     * @param {PDFTemplateCreateArgs} args - Arguments to create a PDFTemplate.
     * @example
     * // Create one PDFTemplate
     * const PDFTemplate = await prisma.pDFTemplate.create({
     *   data: {
     *     // ... data to create a PDFTemplate
     *   }
     * })
     * 
     */
    create<T extends PDFTemplateCreateArgs>(args: SelectSubset<T, PDFTemplateCreateArgs<ExtArgs>>): Prisma__PDFTemplateClient<$Result.GetResult<Prisma.$PDFTemplatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PDFTemplates.
     * @param {PDFTemplateCreateManyArgs} args - Arguments to create many PDFTemplates.
     * @example
     * // Create many PDFTemplates
     * const pDFTemplate = await prisma.pDFTemplate.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PDFTemplateCreateManyArgs>(args?: SelectSubset<T, PDFTemplateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PDFTemplates and returns the data saved in the database.
     * @param {PDFTemplateCreateManyAndReturnArgs} args - Arguments to create many PDFTemplates.
     * @example
     * // Create many PDFTemplates
     * const pDFTemplate = await prisma.pDFTemplate.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PDFTemplates and only return the `id`
     * const pDFTemplateWithIdOnly = await prisma.pDFTemplate.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PDFTemplateCreateManyAndReturnArgs>(args?: SelectSubset<T, PDFTemplateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PDFTemplatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PDFTemplate.
     * @param {PDFTemplateDeleteArgs} args - Arguments to delete one PDFTemplate.
     * @example
     * // Delete one PDFTemplate
     * const PDFTemplate = await prisma.pDFTemplate.delete({
     *   where: {
     *     // ... filter to delete one PDFTemplate
     *   }
     * })
     * 
     */
    delete<T extends PDFTemplateDeleteArgs>(args: SelectSubset<T, PDFTemplateDeleteArgs<ExtArgs>>): Prisma__PDFTemplateClient<$Result.GetResult<Prisma.$PDFTemplatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PDFTemplate.
     * @param {PDFTemplateUpdateArgs} args - Arguments to update one PDFTemplate.
     * @example
     * // Update one PDFTemplate
     * const pDFTemplate = await prisma.pDFTemplate.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PDFTemplateUpdateArgs>(args: SelectSubset<T, PDFTemplateUpdateArgs<ExtArgs>>): Prisma__PDFTemplateClient<$Result.GetResult<Prisma.$PDFTemplatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PDFTemplates.
     * @param {PDFTemplateDeleteManyArgs} args - Arguments to filter PDFTemplates to delete.
     * @example
     * // Delete a few PDFTemplates
     * const { count } = await prisma.pDFTemplate.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PDFTemplateDeleteManyArgs>(args?: SelectSubset<T, PDFTemplateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PDFTemplates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PDFTemplateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PDFTemplates
     * const pDFTemplate = await prisma.pDFTemplate.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PDFTemplateUpdateManyArgs>(args: SelectSubset<T, PDFTemplateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PDFTemplates and returns the data updated in the database.
     * @param {PDFTemplateUpdateManyAndReturnArgs} args - Arguments to update many PDFTemplates.
     * @example
     * // Update many PDFTemplates
     * const pDFTemplate = await prisma.pDFTemplate.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PDFTemplates and only return the `id`
     * const pDFTemplateWithIdOnly = await prisma.pDFTemplate.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PDFTemplateUpdateManyAndReturnArgs>(args: SelectSubset<T, PDFTemplateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PDFTemplatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PDFTemplate.
     * @param {PDFTemplateUpsertArgs} args - Arguments to update or create a PDFTemplate.
     * @example
     * // Update or create a PDFTemplate
     * const pDFTemplate = await prisma.pDFTemplate.upsert({
     *   create: {
     *     // ... data to create a PDFTemplate
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PDFTemplate we want to update
     *   }
     * })
     */
    upsert<T extends PDFTemplateUpsertArgs>(args: SelectSubset<T, PDFTemplateUpsertArgs<ExtArgs>>): Prisma__PDFTemplateClient<$Result.GetResult<Prisma.$PDFTemplatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PDFTemplates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PDFTemplateCountArgs} args - Arguments to filter PDFTemplates to count.
     * @example
     * // Count the number of PDFTemplates
     * const count = await prisma.pDFTemplate.count({
     *   where: {
     *     // ... the filter for the PDFTemplates we want to count
     *   }
     * })
    **/
    count<T extends PDFTemplateCountArgs>(
      args?: Subset<T, PDFTemplateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PDFTemplateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PDFTemplate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PDFTemplateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PDFTemplateAggregateArgs>(args: Subset<T, PDFTemplateAggregateArgs>): Prisma.PrismaPromise<GetPDFTemplateAggregateType<T>>

    /**
     * Group by PDFTemplate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PDFTemplateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PDFTemplateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PDFTemplateGroupByArgs['orderBy'] }
        : { orderBy?: PDFTemplateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PDFTemplateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPDFTemplateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PDFTemplate model
   */
  readonly fields: PDFTemplateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PDFTemplate.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PDFTemplateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PDFTemplate model
   */
  interface PDFTemplateFieldRefs {
    readonly id: FieldRef<"PDFTemplate", 'String'>
    readonly name: FieldRef<"PDFTemplate", 'String'>
    readonly description: FieldRef<"PDFTemplate", 'String'>
    readonly config: FieldRef<"PDFTemplate", 'Json'>
    readonly createdAt: FieldRef<"PDFTemplate", 'DateTime'>
    readonly updatedAt: FieldRef<"PDFTemplate", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PDFTemplate findUnique
   */
  export type PDFTemplateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PDFTemplate
     */
    select?: PDFTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PDFTemplate
     */
    omit?: PDFTemplateOmit<ExtArgs> | null
    /**
     * Filter, which PDFTemplate to fetch.
     */
    where: PDFTemplateWhereUniqueInput
  }

  /**
   * PDFTemplate findUniqueOrThrow
   */
  export type PDFTemplateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PDFTemplate
     */
    select?: PDFTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PDFTemplate
     */
    omit?: PDFTemplateOmit<ExtArgs> | null
    /**
     * Filter, which PDFTemplate to fetch.
     */
    where: PDFTemplateWhereUniqueInput
  }

  /**
   * PDFTemplate findFirst
   */
  export type PDFTemplateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PDFTemplate
     */
    select?: PDFTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PDFTemplate
     */
    omit?: PDFTemplateOmit<ExtArgs> | null
    /**
     * Filter, which PDFTemplate to fetch.
     */
    where?: PDFTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PDFTemplates to fetch.
     */
    orderBy?: PDFTemplateOrderByWithRelationInput | PDFTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PDFTemplates.
     */
    cursor?: PDFTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PDFTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PDFTemplates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PDFTemplates.
     */
    distinct?: PDFTemplateScalarFieldEnum | PDFTemplateScalarFieldEnum[]
  }

  /**
   * PDFTemplate findFirstOrThrow
   */
  export type PDFTemplateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PDFTemplate
     */
    select?: PDFTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PDFTemplate
     */
    omit?: PDFTemplateOmit<ExtArgs> | null
    /**
     * Filter, which PDFTemplate to fetch.
     */
    where?: PDFTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PDFTemplates to fetch.
     */
    orderBy?: PDFTemplateOrderByWithRelationInput | PDFTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PDFTemplates.
     */
    cursor?: PDFTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PDFTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PDFTemplates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PDFTemplates.
     */
    distinct?: PDFTemplateScalarFieldEnum | PDFTemplateScalarFieldEnum[]
  }

  /**
   * PDFTemplate findMany
   */
  export type PDFTemplateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PDFTemplate
     */
    select?: PDFTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PDFTemplate
     */
    omit?: PDFTemplateOmit<ExtArgs> | null
    /**
     * Filter, which PDFTemplates to fetch.
     */
    where?: PDFTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PDFTemplates to fetch.
     */
    orderBy?: PDFTemplateOrderByWithRelationInput | PDFTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PDFTemplates.
     */
    cursor?: PDFTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PDFTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PDFTemplates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PDFTemplates.
     */
    distinct?: PDFTemplateScalarFieldEnum | PDFTemplateScalarFieldEnum[]
  }

  /**
   * PDFTemplate create
   */
  export type PDFTemplateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PDFTemplate
     */
    select?: PDFTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PDFTemplate
     */
    omit?: PDFTemplateOmit<ExtArgs> | null
    /**
     * The data needed to create a PDFTemplate.
     */
    data: XOR<PDFTemplateCreateInput, PDFTemplateUncheckedCreateInput>
  }

  /**
   * PDFTemplate createMany
   */
  export type PDFTemplateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PDFTemplates.
     */
    data: PDFTemplateCreateManyInput | PDFTemplateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PDFTemplate createManyAndReturn
   */
  export type PDFTemplateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PDFTemplate
     */
    select?: PDFTemplateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PDFTemplate
     */
    omit?: PDFTemplateOmit<ExtArgs> | null
    /**
     * The data used to create many PDFTemplates.
     */
    data: PDFTemplateCreateManyInput | PDFTemplateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PDFTemplate update
   */
  export type PDFTemplateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PDFTemplate
     */
    select?: PDFTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PDFTemplate
     */
    omit?: PDFTemplateOmit<ExtArgs> | null
    /**
     * The data needed to update a PDFTemplate.
     */
    data: XOR<PDFTemplateUpdateInput, PDFTemplateUncheckedUpdateInput>
    /**
     * Choose, which PDFTemplate to update.
     */
    where: PDFTemplateWhereUniqueInput
  }

  /**
   * PDFTemplate updateMany
   */
  export type PDFTemplateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PDFTemplates.
     */
    data: XOR<PDFTemplateUpdateManyMutationInput, PDFTemplateUncheckedUpdateManyInput>
    /**
     * Filter which PDFTemplates to update
     */
    where?: PDFTemplateWhereInput
    /**
     * Limit how many PDFTemplates to update.
     */
    limit?: number
  }

  /**
   * PDFTemplate updateManyAndReturn
   */
  export type PDFTemplateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PDFTemplate
     */
    select?: PDFTemplateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PDFTemplate
     */
    omit?: PDFTemplateOmit<ExtArgs> | null
    /**
     * The data used to update PDFTemplates.
     */
    data: XOR<PDFTemplateUpdateManyMutationInput, PDFTemplateUncheckedUpdateManyInput>
    /**
     * Filter which PDFTemplates to update
     */
    where?: PDFTemplateWhereInput
    /**
     * Limit how many PDFTemplates to update.
     */
    limit?: number
  }

  /**
   * PDFTemplate upsert
   */
  export type PDFTemplateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PDFTemplate
     */
    select?: PDFTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PDFTemplate
     */
    omit?: PDFTemplateOmit<ExtArgs> | null
    /**
     * The filter to search for the PDFTemplate to update in case it exists.
     */
    where: PDFTemplateWhereUniqueInput
    /**
     * In case the PDFTemplate found by the `where` argument doesn't exist, create a new PDFTemplate with this data.
     */
    create: XOR<PDFTemplateCreateInput, PDFTemplateUncheckedCreateInput>
    /**
     * In case the PDFTemplate was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PDFTemplateUpdateInput, PDFTemplateUncheckedUpdateInput>
  }

  /**
   * PDFTemplate delete
   */
  export type PDFTemplateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PDFTemplate
     */
    select?: PDFTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PDFTemplate
     */
    omit?: PDFTemplateOmit<ExtArgs> | null
    /**
     * Filter which PDFTemplate to delete.
     */
    where: PDFTemplateWhereUniqueInput
  }

  /**
   * PDFTemplate deleteMany
   */
  export type PDFTemplateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PDFTemplates to delete
     */
    where?: PDFTemplateWhereInput
    /**
     * Limit how many PDFTemplates to delete.
     */
    limit?: number
  }

  /**
   * PDFTemplate without action
   */
  export type PDFTemplateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PDFTemplate
     */
    select?: PDFTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PDFTemplate
     */
    omit?: PDFTemplateOmit<ExtArgs> | null
  }


  /**
   * Model Conversation
   */

  export type AggregateConversation = {
    _count: ConversationCountAggregateOutputType | null
    _min: ConversationMinAggregateOutputType | null
    _max: ConversationMaxAggregateOutputType | null
  }

  export type ConversationMinAggregateOutputType = {
    id: string | null
    userId: string | null
    title: string | null
    courseCode: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ConversationMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    title: string | null
    courseCode: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ConversationCountAggregateOutputType = {
    id: number
    userId: number
    title: number
    courseCode: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ConversationMinAggregateInputType = {
    id?: true
    userId?: true
    title?: true
    courseCode?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ConversationMaxAggregateInputType = {
    id?: true
    userId?: true
    title?: true
    courseCode?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ConversationCountAggregateInputType = {
    id?: true
    userId?: true
    title?: true
    courseCode?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ConversationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Conversation to aggregate.
     */
    where?: ConversationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Conversations to fetch.
     */
    orderBy?: ConversationOrderByWithRelationInput | ConversationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ConversationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Conversations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Conversations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Conversations
    **/
    _count?: true | ConversationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ConversationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ConversationMaxAggregateInputType
  }

  export type GetConversationAggregateType<T extends ConversationAggregateArgs> = {
        [P in keyof T & keyof AggregateConversation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateConversation[P]>
      : GetScalarType<T[P], AggregateConversation[P]>
  }




  export type ConversationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ConversationWhereInput
    orderBy?: ConversationOrderByWithAggregationInput | ConversationOrderByWithAggregationInput[]
    by: ConversationScalarFieldEnum[] | ConversationScalarFieldEnum
    having?: ConversationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ConversationCountAggregateInputType | true
    _min?: ConversationMinAggregateInputType
    _max?: ConversationMaxAggregateInputType
  }

  export type ConversationGroupByOutputType = {
    id: string
    userId: string
    title: string | null
    courseCode: string | null
    createdAt: Date
    updatedAt: Date
    _count: ConversationCountAggregateOutputType | null
    _min: ConversationMinAggregateOutputType | null
    _max: ConversationMaxAggregateOutputType | null
  }

  type GetConversationGroupByPayload<T extends ConversationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ConversationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ConversationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ConversationGroupByOutputType[P]>
            : GetScalarType<T[P], ConversationGroupByOutputType[P]>
        }
      >
    >


  export type ConversationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    title?: boolean
    courseCode?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    messages?: boolean | Conversation$messagesArgs<ExtArgs>
    _count?: boolean | ConversationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["conversation"]>

  export type ConversationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    title?: boolean
    courseCode?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["conversation"]>

  export type ConversationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    title?: boolean
    courseCode?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["conversation"]>

  export type ConversationSelectScalar = {
    id?: boolean
    userId?: boolean
    title?: boolean
    courseCode?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ConversationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "title" | "courseCode" | "createdAt" | "updatedAt", ExtArgs["result"]["conversation"]>
  export type ConversationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    messages?: boolean | Conversation$messagesArgs<ExtArgs>
    _count?: boolean | ConversationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ConversationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ConversationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ConversationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Conversation"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      messages: Prisma.$MessagePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      title: string | null
      courseCode: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["conversation"]>
    composites: {}
  }

  type ConversationGetPayload<S extends boolean | null | undefined | ConversationDefaultArgs> = $Result.GetResult<Prisma.$ConversationPayload, S>

  type ConversationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ConversationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ConversationCountAggregateInputType | true
    }

  export interface ConversationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Conversation'], meta: { name: 'Conversation' } }
    /**
     * Find zero or one Conversation that matches the filter.
     * @param {ConversationFindUniqueArgs} args - Arguments to find a Conversation
     * @example
     * // Get one Conversation
     * const conversation = await prisma.conversation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ConversationFindUniqueArgs>(args: SelectSubset<T, ConversationFindUniqueArgs<ExtArgs>>): Prisma__ConversationClient<$Result.GetResult<Prisma.$ConversationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Conversation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ConversationFindUniqueOrThrowArgs} args - Arguments to find a Conversation
     * @example
     * // Get one Conversation
     * const conversation = await prisma.conversation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ConversationFindUniqueOrThrowArgs>(args: SelectSubset<T, ConversationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ConversationClient<$Result.GetResult<Prisma.$ConversationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Conversation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConversationFindFirstArgs} args - Arguments to find a Conversation
     * @example
     * // Get one Conversation
     * const conversation = await prisma.conversation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ConversationFindFirstArgs>(args?: SelectSubset<T, ConversationFindFirstArgs<ExtArgs>>): Prisma__ConversationClient<$Result.GetResult<Prisma.$ConversationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Conversation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConversationFindFirstOrThrowArgs} args - Arguments to find a Conversation
     * @example
     * // Get one Conversation
     * const conversation = await prisma.conversation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ConversationFindFirstOrThrowArgs>(args?: SelectSubset<T, ConversationFindFirstOrThrowArgs<ExtArgs>>): Prisma__ConversationClient<$Result.GetResult<Prisma.$ConversationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Conversations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConversationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Conversations
     * const conversations = await prisma.conversation.findMany()
     * 
     * // Get first 10 Conversations
     * const conversations = await prisma.conversation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const conversationWithIdOnly = await prisma.conversation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ConversationFindManyArgs>(args?: SelectSubset<T, ConversationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConversationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Conversation.
     * @param {ConversationCreateArgs} args - Arguments to create a Conversation.
     * @example
     * // Create one Conversation
     * const Conversation = await prisma.conversation.create({
     *   data: {
     *     // ... data to create a Conversation
     *   }
     * })
     * 
     */
    create<T extends ConversationCreateArgs>(args: SelectSubset<T, ConversationCreateArgs<ExtArgs>>): Prisma__ConversationClient<$Result.GetResult<Prisma.$ConversationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Conversations.
     * @param {ConversationCreateManyArgs} args - Arguments to create many Conversations.
     * @example
     * // Create many Conversations
     * const conversation = await prisma.conversation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ConversationCreateManyArgs>(args?: SelectSubset<T, ConversationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Conversations and returns the data saved in the database.
     * @param {ConversationCreateManyAndReturnArgs} args - Arguments to create many Conversations.
     * @example
     * // Create many Conversations
     * const conversation = await prisma.conversation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Conversations and only return the `id`
     * const conversationWithIdOnly = await prisma.conversation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ConversationCreateManyAndReturnArgs>(args?: SelectSubset<T, ConversationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConversationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Conversation.
     * @param {ConversationDeleteArgs} args - Arguments to delete one Conversation.
     * @example
     * // Delete one Conversation
     * const Conversation = await prisma.conversation.delete({
     *   where: {
     *     // ... filter to delete one Conversation
     *   }
     * })
     * 
     */
    delete<T extends ConversationDeleteArgs>(args: SelectSubset<T, ConversationDeleteArgs<ExtArgs>>): Prisma__ConversationClient<$Result.GetResult<Prisma.$ConversationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Conversation.
     * @param {ConversationUpdateArgs} args - Arguments to update one Conversation.
     * @example
     * // Update one Conversation
     * const conversation = await prisma.conversation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ConversationUpdateArgs>(args: SelectSubset<T, ConversationUpdateArgs<ExtArgs>>): Prisma__ConversationClient<$Result.GetResult<Prisma.$ConversationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Conversations.
     * @param {ConversationDeleteManyArgs} args - Arguments to filter Conversations to delete.
     * @example
     * // Delete a few Conversations
     * const { count } = await prisma.conversation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ConversationDeleteManyArgs>(args?: SelectSubset<T, ConversationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Conversations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConversationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Conversations
     * const conversation = await prisma.conversation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ConversationUpdateManyArgs>(args: SelectSubset<T, ConversationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Conversations and returns the data updated in the database.
     * @param {ConversationUpdateManyAndReturnArgs} args - Arguments to update many Conversations.
     * @example
     * // Update many Conversations
     * const conversation = await prisma.conversation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Conversations and only return the `id`
     * const conversationWithIdOnly = await prisma.conversation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ConversationUpdateManyAndReturnArgs>(args: SelectSubset<T, ConversationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConversationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Conversation.
     * @param {ConversationUpsertArgs} args - Arguments to update or create a Conversation.
     * @example
     * // Update or create a Conversation
     * const conversation = await prisma.conversation.upsert({
     *   create: {
     *     // ... data to create a Conversation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Conversation we want to update
     *   }
     * })
     */
    upsert<T extends ConversationUpsertArgs>(args: SelectSubset<T, ConversationUpsertArgs<ExtArgs>>): Prisma__ConversationClient<$Result.GetResult<Prisma.$ConversationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Conversations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConversationCountArgs} args - Arguments to filter Conversations to count.
     * @example
     * // Count the number of Conversations
     * const count = await prisma.conversation.count({
     *   where: {
     *     // ... the filter for the Conversations we want to count
     *   }
     * })
    **/
    count<T extends ConversationCountArgs>(
      args?: Subset<T, ConversationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ConversationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Conversation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConversationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ConversationAggregateArgs>(args: Subset<T, ConversationAggregateArgs>): Prisma.PrismaPromise<GetConversationAggregateType<T>>

    /**
     * Group by Conversation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConversationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ConversationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ConversationGroupByArgs['orderBy'] }
        : { orderBy?: ConversationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ConversationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetConversationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Conversation model
   */
  readonly fields: ConversationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Conversation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ConversationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    messages<T extends Conversation$messagesArgs<ExtArgs> = {}>(args?: Subset<T, Conversation$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Conversation model
   */
  interface ConversationFieldRefs {
    readonly id: FieldRef<"Conversation", 'String'>
    readonly userId: FieldRef<"Conversation", 'String'>
    readonly title: FieldRef<"Conversation", 'String'>
    readonly courseCode: FieldRef<"Conversation", 'String'>
    readonly createdAt: FieldRef<"Conversation", 'DateTime'>
    readonly updatedAt: FieldRef<"Conversation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Conversation findUnique
   */
  export type ConversationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Conversation
     */
    select?: ConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Conversation
     */
    omit?: ConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConversationInclude<ExtArgs> | null
    /**
     * Filter, which Conversation to fetch.
     */
    where: ConversationWhereUniqueInput
  }

  /**
   * Conversation findUniqueOrThrow
   */
  export type ConversationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Conversation
     */
    select?: ConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Conversation
     */
    omit?: ConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConversationInclude<ExtArgs> | null
    /**
     * Filter, which Conversation to fetch.
     */
    where: ConversationWhereUniqueInput
  }

  /**
   * Conversation findFirst
   */
  export type ConversationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Conversation
     */
    select?: ConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Conversation
     */
    omit?: ConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConversationInclude<ExtArgs> | null
    /**
     * Filter, which Conversation to fetch.
     */
    where?: ConversationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Conversations to fetch.
     */
    orderBy?: ConversationOrderByWithRelationInput | ConversationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Conversations.
     */
    cursor?: ConversationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Conversations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Conversations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Conversations.
     */
    distinct?: ConversationScalarFieldEnum | ConversationScalarFieldEnum[]
  }

  /**
   * Conversation findFirstOrThrow
   */
  export type ConversationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Conversation
     */
    select?: ConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Conversation
     */
    omit?: ConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConversationInclude<ExtArgs> | null
    /**
     * Filter, which Conversation to fetch.
     */
    where?: ConversationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Conversations to fetch.
     */
    orderBy?: ConversationOrderByWithRelationInput | ConversationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Conversations.
     */
    cursor?: ConversationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Conversations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Conversations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Conversations.
     */
    distinct?: ConversationScalarFieldEnum | ConversationScalarFieldEnum[]
  }

  /**
   * Conversation findMany
   */
  export type ConversationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Conversation
     */
    select?: ConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Conversation
     */
    omit?: ConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConversationInclude<ExtArgs> | null
    /**
     * Filter, which Conversations to fetch.
     */
    where?: ConversationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Conversations to fetch.
     */
    orderBy?: ConversationOrderByWithRelationInput | ConversationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Conversations.
     */
    cursor?: ConversationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Conversations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Conversations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Conversations.
     */
    distinct?: ConversationScalarFieldEnum | ConversationScalarFieldEnum[]
  }

  /**
   * Conversation create
   */
  export type ConversationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Conversation
     */
    select?: ConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Conversation
     */
    omit?: ConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConversationInclude<ExtArgs> | null
    /**
     * The data needed to create a Conversation.
     */
    data: XOR<ConversationCreateInput, ConversationUncheckedCreateInput>
  }

  /**
   * Conversation createMany
   */
  export type ConversationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Conversations.
     */
    data: ConversationCreateManyInput | ConversationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Conversation createManyAndReturn
   */
  export type ConversationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Conversation
     */
    select?: ConversationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Conversation
     */
    omit?: ConversationOmit<ExtArgs> | null
    /**
     * The data used to create many Conversations.
     */
    data: ConversationCreateManyInput | ConversationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConversationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Conversation update
   */
  export type ConversationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Conversation
     */
    select?: ConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Conversation
     */
    omit?: ConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConversationInclude<ExtArgs> | null
    /**
     * The data needed to update a Conversation.
     */
    data: XOR<ConversationUpdateInput, ConversationUncheckedUpdateInput>
    /**
     * Choose, which Conversation to update.
     */
    where: ConversationWhereUniqueInput
  }

  /**
   * Conversation updateMany
   */
  export type ConversationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Conversations.
     */
    data: XOR<ConversationUpdateManyMutationInput, ConversationUncheckedUpdateManyInput>
    /**
     * Filter which Conversations to update
     */
    where?: ConversationWhereInput
    /**
     * Limit how many Conversations to update.
     */
    limit?: number
  }

  /**
   * Conversation updateManyAndReturn
   */
  export type ConversationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Conversation
     */
    select?: ConversationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Conversation
     */
    omit?: ConversationOmit<ExtArgs> | null
    /**
     * The data used to update Conversations.
     */
    data: XOR<ConversationUpdateManyMutationInput, ConversationUncheckedUpdateManyInput>
    /**
     * Filter which Conversations to update
     */
    where?: ConversationWhereInput
    /**
     * Limit how many Conversations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConversationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Conversation upsert
   */
  export type ConversationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Conversation
     */
    select?: ConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Conversation
     */
    omit?: ConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConversationInclude<ExtArgs> | null
    /**
     * The filter to search for the Conversation to update in case it exists.
     */
    where: ConversationWhereUniqueInput
    /**
     * In case the Conversation found by the `where` argument doesn't exist, create a new Conversation with this data.
     */
    create: XOR<ConversationCreateInput, ConversationUncheckedCreateInput>
    /**
     * In case the Conversation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ConversationUpdateInput, ConversationUncheckedUpdateInput>
  }

  /**
   * Conversation delete
   */
  export type ConversationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Conversation
     */
    select?: ConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Conversation
     */
    omit?: ConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConversationInclude<ExtArgs> | null
    /**
     * Filter which Conversation to delete.
     */
    where: ConversationWhereUniqueInput
  }

  /**
   * Conversation deleteMany
   */
  export type ConversationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Conversations to delete
     */
    where?: ConversationWhereInput
    /**
     * Limit how many Conversations to delete.
     */
    limit?: number
  }

  /**
   * Conversation.messages
   */
  export type Conversation$messagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Message
     */
    omit?: MessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    where?: MessageWhereInput
    orderBy?: MessageOrderByWithRelationInput | MessageOrderByWithRelationInput[]
    cursor?: MessageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MessageScalarFieldEnum | MessageScalarFieldEnum[]
  }

  /**
   * Conversation without action
   */
  export type ConversationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Conversation
     */
    select?: ConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Conversation
     */
    omit?: ConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConversationInclude<ExtArgs> | null
  }


  /**
   * Model Message
   */

  export type AggregateMessage = {
    _count: MessageCountAggregateOutputType | null
    _avg: MessageAvgAggregateOutputType | null
    _sum: MessageSumAggregateOutputType | null
    _min: MessageMinAggregateOutputType | null
    _max: MessageMaxAggregateOutputType | null
  }

  export type MessageAvgAggregateOutputType = {
    inputTokens: number | null
    outputTokens: number | null
    costUsd: Decimal | null
  }

  export type MessageSumAggregateOutputType = {
    inputTokens: number | null
    outputTokens: number | null
    costUsd: Decimal | null
  }

  export type MessageMinAggregateOutputType = {
    id: string | null
    conversationId: string | null
    role: string | null
    content: string | null
    status: $Enums.Status | null
    evidenceState: string | null
    modelId: string | null
    inputTokens: number | null
    outputTokens: number | null
    costUsd: Decimal | null
    createdAt: Date | null
  }

  export type MessageMaxAggregateOutputType = {
    id: string | null
    conversationId: string | null
    role: string | null
    content: string | null
    status: $Enums.Status | null
    evidenceState: string | null
    modelId: string | null
    inputTokens: number | null
    outputTokens: number | null
    costUsd: Decimal | null
    createdAt: Date | null
  }

  export type MessageCountAggregateOutputType = {
    id: number
    conversationId: number
    role: number
    content: number
    status: number
    evidenceState: number
    modelId: number
    inputTokens: number
    outputTokens: number
    costUsd: number
    createdAt: number
    _all: number
  }


  export type MessageAvgAggregateInputType = {
    inputTokens?: true
    outputTokens?: true
    costUsd?: true
  }

  export type MessageSumAggregateInputType = {
    inputTokens?: true
    outputTokens?: true
    costUsd?: true
  }

  export type MessageMinAggregateInputType = {
    id?: true
    conversationId?: true
    role?: true
    content?: true
    status?: true
    evidenceState?: true
    modelId?: true
    inputTokens?: true
    outputTokens?: true
    costUsd?: true
    createdAt?: true
  }

  export type MessageMaxAggregateInputType = {
    id?: true
    conversationId?: true
    role?: true
    content?: true
    status?: true
    evidenceState?: true
    modelId?: true
    inputTokens?: true
    outputTokens?: true
    costUsd?: true
    createdAt?: true
  }

  export type MessageCountAggregateInputType = {
    id?: true
    conversationId?: true
    role?: true
    content?: true
    status?: true
    evidenceState?: true
    modelId?: true
    inputTokens?: true
    outputTokens?: true
    costUsd?: true
    createdAt?: true
    _all?: true
  }

  export type MessageAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Message to aggregate.
     */
    where?: MessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Messages to fetch.
     */
    orderBy?: MessageOrderByWithRelationInput | MessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Messages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Messages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Messages
    **/
    _count?: true | MessageCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MessageAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MessageSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MessageMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MessageMaxAggregateInputType
  }

  export type GetMessageAggregateType<T extends MessageAggregateArgs> = {
        [P in keyof T & keyof AggregateMessage]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMessage[P]>
      : GetScalarType<T[P], AggregateMessage[P]>
  }




  export type MessageGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MessageWhereInput
    orderBy?: MessageOrderByWithAggregationInput | MessageOrderByWithAggregationInput[]
    by: MessageScalarFieldEnum[] | MessageScalarFieldEnum
    having?: MessageScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MessageCountAggregateInputType | true
    _avg?: MessageAvgAggregateInputType
    _sum?: MessageSumAggregateInputType
    _min?: MessageMinAggregateInputType
    _max?: MessageMaxAggregateInputType
  }

  export type MessageGroupByOutputType = {
    id: string
    conversationId: string
    role: string
    content: string
    status: $Enums.Status
    evidenceState: string | null
    modelId: string | null
    inputTokens: number | null
    outputTokens: number | null
    costUsd: Decimal | null
    createdAt: Date
    _count: MessageCountAggregateOutputType | null
    _avg: MessageAvgAggregateOutputType | null
    _sum: MessageSumAggregateOutputType | null
    _min: MessageMinAggregateOutputType | null
    _max: MessageMaxAggregateOutputType | null
  }

  type GetMessageGroupByPayload<T extends MessageGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MessageGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MessageGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MessageGroupByOutputType[P]>
            : GetScalarType<T[P], MessageGroupByOutputType[P]>
        }
      >
    >


  export type MessageSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    conversationId?: boolean
    role?: boolean
    content?: boolean
    status?: boolean
    evidenceState?: boolean
    modelId?: boolean
    inputTokens?: boolean
    outputTokens?: boolean
    costUsd?: boolean
    createdAt?: boolean
    conversation?: boolean | ConversationDefaultArgs<ExtArgs>
    provenance?: boolean | Message$provenanceArgs<ExtArgs>
    _count?: boolean | MessageCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["message"]>

  export type MessageSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    conversationId?: boolean
    role?: boolean
    content?: boolean
    status?: boolean
    evidenceState?: boolean
    modelId?: boolean
    inputTokens?: boolean
    outputTokens?: boolean
    costUsd?: boolean
    createdAt?: boolean
    conversation?: boolean | ConversationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["message"]>

  export type MessageSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    conversationId?: boolean
    role?: boolean
    content?: boolean
    status?: boolean
    evidenceState?: boolean
    modelId?: boolean
    inputTokens?: boolean
    outputTokens?: boolean
    costUsd?: boolean
    createdAt?: boolean
    conversation?: boolean | ConversationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["message"]>

  export type MessageSelectScalar = {
    id?: boolean
    conversationId?: boolean
    role?: boolean
    content?: boolean
    status?: boolean
    evidenceState?: boolean
    modelId?: boolean
    inputTokens?: boolean
    outputTokens?: boolean
    costUsd?: boolean
    createdAt?: boolean
  }

  export type MessageOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "conversationId" | "role" | "content" | "status" | "evidenceState" | "modelId" | "inputTokens" | "outputTokens" | "costUsd" | "createdAt", ExtArgs["result"]["message"]>
  export type MessageInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    conversation?: boolean | ConversationDefaultArgs<ExtArgs>
    provenance?: boolean | Message$provenanceArgs<ExtArgs>
    _count?: boolean | MessageCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MessageIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    conversation?: boolean | ConversationDefaultArgs<ExtArgs>
  }
  export type MessageIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    conversation?: boolean | ConversationDefaultArgs<ExtArgs>
  }

  export type $MessagePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Message"
    objects: {
      conversation: Prisma.$ConversationPayload<ExtArgs>
      provenance: Prisma.$ResponseProvenancePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      conversationId: string
      role: string
      content: string
      status: $Enums.Status
      evidenceState: string | null
      modelId: string | null
      inputTokens: number | null
      outputTokens: number | null
      costUsd: Prisma.Decimal | null
      createdAt: Date
    }, ExtArgs["result"]["message"]>
    composites: {}
  }

  type MessageGetPayload<S extends boolean | null | undefined | MessageDefaultArgs> = $Result.GetResult<Prisma.$MessagePayload, S>

  type MessageCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MessageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MessageCountAggregateInputType | true
    }

  export interface MessageDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Message'], meta: { name: 'Message' } }
    /**
     * Find zero or one Message that matches the filter.
     * @param {MessageFindUniqueArgs} args - Arguments to find a Message
     * @example
     * // Get one Message
     * const message = await prisma.message.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MessageFindUniqueArgs>(args: SelectSubset<T, MessageFindUniqueArgs<ExtArgs>>): Prisma__MessageClient<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Message that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MessageFindUniqueOrThrowArgs} args - Arguments to find a Message
     * @example
     * // Get one Message
     * const message = await prisma.message.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MessageFindUniqueOrThrowArgs>(args: SelectSubset<T, MessageFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MessageClient<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Message that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageFindFirstArgs} args - Arguments to find a Message
     * @example
     * // Get one Message
     * const message = await prisma.message.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MessageFindFirstArgs>(args?: SelectSubset<T, MessageFindFirstArgs<ExtArgs>>): Prisma__MessageClient<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Message that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageFindFirstOrThrowArgs} args - Arguments to find a Message
     * @example
     * // Get one Message
     * const message = await prisma.message.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MessageFindFirstOrThrowArgs>(args?: SelectSubset<T, MessageFindFirstOrThrowArgs<ExtArgs>>): Prisma__MessageClient<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Messages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Messages
     * const messages = await prisma.message.findMany()
     * 
     * // Get first 10 Messages
     * const messages = await prisma.message.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const messageWithIdOnly = await prisma.message.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MessageFindManyArgs>(args?: SelectSubset<T, MessageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Message.
     * @param {MessageCreateArgs} args - Arguments to create a Message.
     * @example
     * // Create one Message
     * const Message = await prisma.message.create({
     *   data: {
     *     // ... data to create a Message
     *   }
     * })
     * 
     */
    create<T extends MessageCreateArgs>(args: SelectSubset<T, MessageCreateArgs<ExtArgs>>): Prisma__MessageClient<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Messages.
     * @param {MessageCreateManyArgs} args - Arguments to create many Messages.
     * @example
     * // Create many Messages
     * const message = await prisma.message.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MessageCreateManyArgs>(args?: SelectSubset<T, MessageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Messages and returns the data saved in the database.
     * @param {MessageCreateManyAndReturnArgs} args - Arguments to create many Messages.
     * @example
     * // Create many Messages
     * const message = await prisma.message.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Messages and only return the `id`
     * const messageWithIdOnly = await prisma.message.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MessageCreateManyAndReturnArgs>(args?: SelectSubset<T, MessageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Message.
     * @param {MessageDeleteArgs} args - Arguments to delete one Message.
     * @example
     * // Delete one Message
     * const Message = await prisma.message.delete({
     *   where: {
     *     // ... filter to delete one Message
     *   }
     * })
     * 
     */
    delete<T extends MessageDeleteArgs>(args: SelectSubset<T, MessageDeleteArgs<ExtArgs>>): Prisma__MessageClient<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Message.
     * @param {MessageUpdateArgs} args - Arguments to update one Message.
     * @example
     * // Update one Message
     * const message = await prisma.message.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MessageUpdateArgs>(args: SelectSubset<T, MessageUpdateArgs<ExtArgs>>): Prisma__MessageClient<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Messages.
     * @param {MessageDeleteManyArgs} args - Arguments to filter Messages to delete.
     * @example
     * // Delete a few Messages
     * const { count } = await prisma.message.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MessageDeleteManyArgs>(args?: SelectSubset<T, MessageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Messages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Messages
     * const message = await prisma.message.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MessageUpdateManyArgs>(args: SelectSubset<T, MessageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Messages and returns the data updated in the database.
     * @param {MessageUpdateManyAndReturnArgs} args - Arguments to update many Messages.
     * @example
     * // Update many Messages
     * const message = await prisma.message.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Messages and only return the `id`
     * const messageWithIdOnly = await prisma.message.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MessageUpdateManyAndReturnArgs>(args: SelectSubset<T, MessageUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Message.
     * @param {MessageUpsertArgs} args - Arguments to update or create a Message.
     * @example
     * // Update or create a Message
     * const message = await prisma.message.upsert({
     *   create: {
     *     // ... data to create a Message
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Message we want to update
     *   }
     * })
     */
    upsert<T extends MessageUpsertArgs>(args: SelectSubset<T, MessageUpsertArgs<ExtArgs>>): Prisma__MessageClient<$Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Messages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageCountArgs} args - Arguments to filter Messages to count.
     * @example
     * // Count the number of Messages
     * const count = await prisma.message.count({
     *   where: {
     *     // ... the filter for the Messages we want to count
     *   }
     * })
    **/
    count<T extends MessageCountArgs>(
      args?: Subset<T, MessageCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MessageCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Message.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MessageAggregateArgs>(args: Subset<T, MessageAggregateArgs>): Prisma.PrismaPromise<GetMessageAggregateType<T>>

    /**
     * Group by Message.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MessageGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MessageGroupByArgs['orderBy'] }
        : { orderBy?: MessageGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MessageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMessageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Message model
   */
  readonly fields: MessageFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Message.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MessageClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    conversation<T extends ConversationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ConversationDefaultArgs<ExtArgs>>): Prisma__ConversationClient<$Result.GetResult<Prisma.$ConversationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    provenance<T extends Message$provenanceArgs<ExtArgs> = {}>(args?: Subset<T, Message$provenanceArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResponseProvenancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Message model
   */
  interface MessageFieldRefs {
    readonly id: FieldRef<"Message", 'String'>
    readonly conversationId: FieldRef<"Message", 'String'>
    readonly role: FieldRef<"Message", 'String'>
    readonly content: FieldRef<"Message", 'String'>
    readonly status: FieldRef<"Message", 'Status'>
    readonly evidenceState: FieldRef<"Message", 'String'>
    readonly modelId: FieldRef<"Message", 'String'>
    readonly inputTokens: FieldRef<"Message", 'Int'>
    readonly outputTokens: FieldRef<"Message", 'Int'>
    readonly costUsd: FieldRef<"Message", 'Decimal'>
    readonly createdAt: FieldRef<"Message", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Message findUnique
   */
  export type MessageFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Message
     */
    omit?: MessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * Filter, which Message to fetch.
     */
    where: MessageWhereUniqueInput
  }

  /**
   * Message findUniqueOrThrow
   */
  export type MessageFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Message
     */
    omit?: MessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * Filter, which Message to fetch.
     */
    where: MessageWhereUniqueInput
  }

  /**
   * Message findFirst
   */
  export type MessageFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Message
     */
    omit?: MessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * Filter, which Message to fetch.
     */
    where?: MessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Messages to fetch.
     */
    orderBy?: MessageOrderByWithRelationInput | MessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Messages.
     */
    cursor?: MessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Messages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Messages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Messages.
     */
    distinct?: MessageScalarFieldEnum | MessageScalarFieldEnum[]
  }

  /**
   * Message findFirstOrThrow
   */
  export type MessageFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Message
     */
    omit?: MessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * Filter, which Message to fetch.
     */
    where?: MessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Messages to fetch.
     */
    orderBy?: MessageOrderByWithRelationInput | MessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Messages.
     */
    cursor?: MessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Messages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Messages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Messages.
     */
    distinct?: MessageScalarFieldEnum | MessageScalarFieldEnum[]
  }

  /**
   * Message findMany
   */
  export type MessageFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Message
     */
    omit?: MessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * Filter, which Messages to fetch.
     */
    where?: MessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Messages to fetch.
     */
    orderBy?: MessageOrderByWithRelationInput | MessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Messages.
     */
    cursor?: MessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Messages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Messages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Messages.
     */
    distinct?: MessageScalarFieldEnum | MessageScalarFieldEnum[]
  }

  /**
   * Message create
   */
  export type MessageCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Message
     */
    omit?: MessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * The data needed to create a Message.
     */
    data: XOR<MessageCreateInput, MessageUncheckedCreateInput>
  }

  /**
   * Message createMany
   */
  export type MessageCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Messages.
     */
    data: MessageCreateManyInput | MessageCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Message createManyAndReturn
   */
  export type MessageCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Message
     */
    omit?: MessageOmit<ExtArgs> | null
    /**
     * The data used to create many Messages.
     */
    data: MessageCreateManyInput | MessageCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Message update
   */
  export type MessageUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Message
     */
    omit?: MessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * The data needed to update a Message.
     */
    data: XOR<MessageUpdateInput, MessageUncheckedUpdateInput>
    /**
     * Choose, which Message to update.
     */
    where: MessageWhereUniqueInput
  }

  /**
   * Message updateMany
   */
  export type MessageUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Messages.
     */
    data: XOR<MessageUpdateManyMutationInput, MessageUncheckedUpdateManyInput>
    /**
     * Filter which Messages to update
     */
    where?: MessageWhereInput
    /**
     * Limit how many Messages to update.
     */
    limit?: number
  }

  /**
   * Message updateManyAndReturn
   */
  export type MessageUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Message
     */
    omit?: MessageOmit<ExtArgs> | null
    /**
     * The data used to update Messages.
     */
    data: XOR<MessageUpdateManyMutationInput, MessageUncheckedUpdateManyInput>
    /**
     * Filter which Messages to update
     */
    where?: MessageWhereInput
    /**
     * Limit how many Messages to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Message upsert
   */
  export type MessageUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Message
     */
    omit?: MessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * The filter to search for the Message to update in case it exists.
     */
    where: MessageWhereUniqueInput
    /**
     * In case the Message found by the `where` argument doesn't exist, create a new Message with this data.
     */
    create: XOR<MessageCreateInput, MessageUncheckedCreateInput>
    /**
     * In case the Message was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MessageUpdateInput, MessageUncheckedUpdateInput>
  }

  /**
   * Message delete
   */
  export type MessageDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Message
     */
    omit?: MessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
    /**
     * Filter which Message to delete.
     */
    where: MessageWhereUniqueInput
  }

  /**
   * Message deleteMany
   */
  export type MessageDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Messages to delete
     */
    where?: MessageWhereInput
    /**
     * Limit how many Messages to delete.
     */
    limit?: number
  }

  /**
   * Message.provenance
   */
  export type Message$provenanceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResponseProvenance
     */
    select?: ResponseProvenanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResponseProvenance
     */
    omit?: ResponseProvenanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResponseProvenanceInclude<ExtArgs> | null
    where?: ResponseProvenanceWhereInput
    orderBy?: ResponseProvenanceOrderByWithRelationInput | ResponseProvenanceOrderByWithRelationInput[]
    cursor?: ResponseProvenanceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ResponseProvenanceScalarFieldEnum | ResponseProvenanceScalarFieldEnum[]
  }

  /**
   * Message without action
   */
  export type MessageDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: MessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Message
     */
    omit?: MessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const AcademicSessionScalarFieldEnum: {
    id: 'id',
    label: 'label',
    startsOn: 'startsOn',
    endsOn: 'endsOn',
    isCurrent: 'isCurrent'
  };

  export type AcademicSessionScalarFieldEnum = (typeof AcademicSessionScalarFieldEnum)[keyof typeof AcademicSessionScalarFieldEnum]


  export const UserScalarFieldEnum: {
    clerkId: 'clerkId',
    email: 'email',
    username: 'username',
    university: 'university',
    department: 'department',
    level: 'level',
    levelSessionId: 'levelSessionId',
    levelConfirmedAt: 'levelConfirmedAt',
    dateOfBirth: 'dateOfBirth',
    ageCategory: 'ageCategory',
    guardianRequired: 'guardianRequired',
    planTier: 'planTier',
    generationsUsed: 'generationsUsed',
    isWaitlisted: 'isWaitlisted',
    createdAt: 'createdAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const GuardianConsentScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    guardianEmail: 'guardianEmail',
    status: 'status',
    tokenHash: 'tokenHash',
    requestedAt: 'requestedAt',
    respondedAt: 'respondedAt'
  };

  export type GuardianConsentScalarFieldEnum = (typeof GuardianConsentScalarFieldEnum)[keyof typeof GuardianConsentScalarFieldEnum]


  export const ConsentRecordScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    anonymousId: 'anonymousId',
    document: 'document',
    version: 'version',
    accepted: 'accepted',
    acceptedAt: 'acceptedAt',
    ipHash: 'ipHash',
    userAgent: 'userAgent'
  };

  export type ConsentRecordScalarFieldEnum = (typeof ConsentRecordScalarFieldEnum)[keyof typeof ConsentRecordScalarFieldEnum]


  export const GenerationScalarFieldEnum: {
    id: 'id',
    studentId: 'studentId',
    title: 'title',
    prompt: 'prompt',
    intent: 'intent',
    relateToDepartment: 'relateToDepartment',
    formatting: 'formatting',
    refinementCount: 'refinementCount',
    maxRefinements: 'maxRefinements',
    isCurrent: 'isCurrent',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    generatedContent: 'generatedContent',
    status: 'status',
    modelId: 'modelId',
    evidenceState: 'evidenceState',
    inputTokens: 'inputTokens',
    outputTokens: 'outputTokens',
    costUsd: 'costUsd'
  };

  export type GenerationScalarFieldEnum = (typeof GenerationScalarFieldEnum)[keyof typeof GenerationScalarFieldEnum]


  export const SourceScalarFieldEnum: {
    id: 'id',
    ownerId: 'ownerId',
    title: 'title',
    origin: 'origin',
    authorityClass: 'authorityClass',
    reviewStatus: 'reviewStatus',
    reviewedBy: 'reviewedBy',
    reviewedAt: 'reviewedAt',
    courseCode: 'courseCode',
    instructorName: 'instructorName',
    lectureTitle: 'lectureTitle',
    weekNumber: 'weekNumber',
    academicSession: 'academicSession',
    r2Key: 'r2Key',
    checksum: 'checksum',
    version: 'version',
    supersededById: 'supersededById',
    indexedAt: 'indexedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SourceScalarFieldEnum = (typeof SourceScalarFieldEnum)[keyof typeof SourceScalarFieldEnum]


  export const ResponseProvenanceScalarFieldEnum: {
    id: 'id',
    generationId: 'generationId',
    sectionPath: 'sectionPath',
    claim: 'claim',
    authorityClass: 'authorityClass',
    sourceId: 'sourceId',
    chunkRef: 'chunkRef',
    supportingQuote: 'supportingQuote',
    verification: 'verification',
    overlapScore: 'overlapScore',
    conflictGroupId: 'conflictGroupId',
    userVisibleLabel: 'userVisibleLabel',
    createdAt: 'createdAt',
    messageId: 'messageId'
  };

  export type ResponseProvenanceScalarFieldEnum = (typeof ResponseProvenanceScalarFieldEnum)[keyof typeof ResponseProvenanceScalarFieldEnum]


  export const DemandSignalScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    reason: 'reason',
    createdAt: 'createdAt'
  };

  export type DemandSignalScalarFieldEnum = (typeof DemandSignalScalarFieldEnum)[keyof typeof DemandSignalScalarFieldEnum]


  export const WaitlistScalarFieldEnum: {
    id: 'id',
    email: 'email',
    isClaimed: 'isClaimed',
    createdAt: 'createdAt'
  };

  export type WaitlistScalarFieldEnum = (typeof WaitlistScalarFieldEnum)[keyof typeof WaitlistScalarFieldEnum]


  export const PDFTemplateScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    config: 'config',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type PDFTemplateScalarFieldEnum = (typeof PDFTemplateScalarFieldEnum)[keyof typeof PDFTemplateScalarFieldEnum]


  export const ConversationScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    title: 'title',
    courseCode: 'courseCode',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ConversationScalarFieldEnum = (typeof ConversationScalarFieldEnum)[keyof typeof ConversationScalarFieldEnum]


  export const MessageScalarFieldEnum: {
    id: 'id',
    conversationId: 'conversationId',
    role: 'role',
    content: 'content',
    status: 'status',
    evidenceState: 'evidenceState',
    modelId: 'modelId',
    inputTokens: 'inputTokens',
    outputTokens: 'outputTokens',
    costUsd: 'costUsd',
    createdAt: 'createdAt'
  };

  export type MessageScalarFieldEnum = (typeof MessageScalarFieldEnum)[keyof typeof MessageScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'AcademicLevel'
   */
  export type EnumAcademicLevelFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AcademicLevel'>
    


  /**
   * Reference to a field of type 'AcademicLevel[]'
   */
  export type ListEnumAcademicLevelFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AcademicLevel[]'>
    


  /**
   * Reference to a field of type 'AgeCategory'
   */
  export type EnumAgeCategoryFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AgeCategory'>
    


  /**
   * Reference to a field of type 'AgeCategory[]'
   */
  export type ListEnumAgeCategoryFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AgeCategory[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'GuardianStatus'
   */
  export type EnumGuardianStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GuardianStatus'>
    


  /**
   * Reference to a field of type 'GuardianStatus[]'
   */
  export type ListEnumGuardianStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GuardianStatus[]'>
    


  /**
   * Reference to a field of type 'ConsentDocument'
   */
  export type EnumConsentDocumentFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ConsentDocument'>
    


  /**
   * Reference to a field of type 'ConsentDocument[]'
   */
  export type ListEnumConsentDocumentFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ConsentDocument[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Status'
   */
  export type EnumStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Status'>
    


  /**
   * Reference to a field of type 'Status[]'
   */
  export type ListEnumStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Status[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'SourceOrigin'
   */
  export type EnumSourceOriginFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SourceOrigin'>
    


  /**
   * Reference to a field of type 'SourceOrigin[]'
   */
  export type ListEnumSourceOriginFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SourceOrigin[]'>
    


  /**
   * Reference to a field of type 'AuthorityClass'
   */
  export type EnumAuthorityClassFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AuthorityClass'>
    


  /**
   * Reference to a field of type 'AuthorityClass[]'
   */
  export type ListEnumAuthorityClassFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AuthorityClass[]'>
    


  /**
   * Reference to a field of type 'ReviewStatus'
   */
  export type EnumReviewStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReviewStatus'>
    


  /**
   * Reference to a field of type 'ReviewStatus[]'
   */
  export type ListEnumReviewStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReviewStatus[]'>
    


  /**
   * Reference to a field of type 'VerificationStatus'
   */
  export type EnumVerificationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'VerificationStatus'>
    


  /**
   * Reference to a field of type 'VerificationStatus[]'
   */
  export type ListEnumVerificationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'VerificationStatus[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type AcademicSessionWhereInput = {
    AND?: AcademicSessionWhereInput | AcademicSessionWhereInput[]
    OR?: AcademicSessionWhereInput[]
    NOT?: AcademicSessionWhereInput | AcademicSessionWhereInput[]
    id?: StringFilter<"AcademicSession"> | string
    label?: StringFilter<"AcademicSession"> | string
    startsOn?: DateTimeFilter<"AcademicSession"> | Date | string
    endsOn?: DateTimeFilter<"AcademicSession"> | Date | string
    isCurrent?: BoolFilter<"AcademicSession"> | boolean
    users?: UserListRelationFilter
  }

  export type AcademicSessionOrderByWithRelationInput = {
    id?: SortOrder
    label?: SortOrder
    startsOn?: SortOrder
    endsOn?: SortOrder
    isCurrent?: SortOrder
    users?: UserOrderByRelationAggregateInput
  }

  export type AcademicSessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    label?: string
    AND?: AcademicSessionWhereInput | AcademicSessionWhereInput[]
    OR?: AcademicSessionWhereInput[]
    NOT?: AcademicSessionWhereInput | AcademicSessionWhereInput[]
    startsOn?: DateTimeFilter<"AcademicSession"> | Date | string
    endsOn?: DateTimeFilter<"AcademicSession"> | Date | string
    isCurrent?: BoolFilter<"AcademicSession"> | boolean
    users?: UserListRelationFilter
  }, "id" | "label">

  export type AcademicSessionOrderByWithAggregationInput = {
    id?: SortOrder
    label?: SortOrder
    startsOn?: SortOrder
    endsOn?: SortOrder
    isCurrent?: SortOrder
    _count?: AcademicSessionCountOrderByAggregateInput
    _max?: AcademicSessionMaxOrderByAggregateInput
    _min?: AcademicSessionMinOrderByAggregateInput
  }

  export type AcademicSessionScalarWhereWithAggregatesInput = {
    AND?: AcademicSessionScalarWhereWithAggregatesInput | AcademicSessionScalarWhereWithAggregatesInput[]
    OR?: AcademicSessionScalarWhereWithAggregatesInput[]
    NOT?: AcademicSessionScalarWhereWithAggregatesInput | AcademicSessionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AcademicSession"> | string
    label?: StringWithAggregatesFilter<"AcademicSession"> | string
    startsOn?: DateTimeWithAggregatesFilter<"AcademicSession"> | Date | string
    endsOn?: DateTimeWithAggregatesFilter<"AcademicSession"> | Date | string
    isCurrent?: BoolWithAggregatesFilter<"AcademicSession"> | boolean
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    clerkId?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    username?: StringFilter<"User"> | string
    university?: StringNullableFilter<"User"> | string | null
    department?: StringFilter<"User"> | string
    level?: EnumAcademicLevelFilter<"User"> | $Enums.AcademicLevel
    levelSessionId?: StringNullableFilter<"User"> | string | null
    levelConfirmedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    dateOfBirth?: DateTimeFilter<"User"> | Date | string
    ageCategory?: EnumAgeCategoryFilter<"User"> | $Enums.AgeCategory
    guardianRequired?: BoolFilter<"User"> | boolean
    planTier?: StringNullableFilter<"User"> | string | null
    generationsUsed?: IntFilter<"User"> | number
    isWaitlisted?: BoolFilter<"User"> | boolean
    createdAt?: DateTimeNullableFilter<"User"> | Date | string | null
    levelSession?: XOR<AcademicSessionNullableScalarRelationFilter, AcademicSessionWhereInput> | null
    generations?: GenerationListRelationFilter
    consents?: ConsentRecordListRelationFilter
    guardian?: XOR<GuardianConsentNullableScalarRelationFilter, GuardianConsentWhereInput> | null
    sources?: SourceListRelationFilter
    conversations?: ConversationListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    clerkId?: SortOrder
    email?: SortOrder
    username?: SortOrder
    university?: SortOrderInput | SortOrder
    department?: SortOrder
    level?: SortOrder
    levelSessionId?: SortOrderInput | SortOrder
    levelConfirmedAt?: SortOrderInput | SortOrder
    dateOfBirth?: SortOrder
    ageCategory?: SortOrder
    guardianRequired?: SortOrder
    planTier?: SortOrderInput | SortOrder
    generationsUsed?: SortOrder
    isWaitlisted?: SortOrder
    createdAt?: SortOrderInput | SortOrder
    levelSession?: AcademicSessionOrderByWithRelationInput
    generations?: GenerationOrderByRelationAggregateInput
    consents?: ConsentRecordOrderByRelationAggregateInput
    guardian?: GuardianConsentOrderByWithRelationInput
    sources?: SourceOrderByRelationAggregateInput
    conversations?: ConversationOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    clerkId?: string
    email?: string
    username?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    university?: StringNullableFilter<"User"> | string | null
    department?: StringFilter<"User"> | string
    level?: EnumAcademicLevelFilter<"User"> | $Enums.AcademicLevel
    levelSessionId?: StringNullableFilter<"User"> | string | null
    levelConfirmedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    dateOfBirth?: DateTimeFilter<"User"> | Date | string
    ageCategory?: EnumAgeCategoryFilter<"User"> | $Enums.AgeCategory
    guardianRequired?: BoolFilter<"User"> | boolean
    planTier?: StringNullableFilter<"User"> | string | null
    generationsUsed?: IntFilter<"User"> | number
    isWaitlisted?: BoolFilter<"User"> | boolean
    createdAt?: DateTimeNullableFilter<"User"> | Date | string | null
    levelSession?: XOR<AcademicSessionNullableScalarRelationFilter, AcademicSessionWhereInput> | null
    generations?: GenerationListRelationFilter
    consents?: ConsentRecordListRelationFilter
    guardian?: XOR<GuardianConsentNullableScalarRelationFilter, GuardianConsentWhereInput> | null
    sources?: SourceListRelationFilter
    conversations?: ConversationListRelationFilter
  }, "clerkId" | "email" | "username">

  export type UserOrderByWithAggregationInput = {
    clerkId?: SortOrder
    email?: SortOrder
    username?: SortOrder
    university?: SortOrderInput | SortOrder
    department?: SortOrder
    level?: SortOrder
    levelSessionId?: SortOrderInput | SortOrder
    levelConfirmedAt?: SortOrderInput | SortOrder
    dateOfBirth?: SortOrder
    ageCategory?: SortOrder
    guardianRequired?: SortOrder
    planTier?: SortOrderInput | SortOrder
    generationsUsed?: SortOrder
    isWaitlisted?: SortOrder
    createdAt?: SortOrderInput | SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    clerkId?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    username?: StringWithAggregatesFilter<"User"> | string
    university?: StringNullableWithAggregatesFilter<"User"> | string | null
    department?: StringWithAggregatesFilter<"User"> | string
    level?: EnumAcademicLevelWithAggregatesFilter<"User"> | $Enums.AcademicLevel
    levelSessionId?: StringNullableWithAggregatesFilter<"User"> | string | null
    levelConfirmedAt?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
    dateOfBirth?: DateTimeWithAggregatesFilter<"User"> | Date | string
    ageCategory?: EnumAgeCategoryWithAggregatesFilter<"User"> | $Enums.AgeCategory
    guardianRequired?: BoolWithAggregatesFilter<"User"> | boolean
    planTier?: StringNullableWithAggregatesFilter<"User"> | string | null
    generationsUsed?: IntWithAggregatesFilter<"User"> | number
    isWaitlisted?: BoolWithAggregatesFilter<"User"> | boolean
    createdAt?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
  }

  export type GuardianConsentWhereInput = {
    AND?: GuardianConsentWhereInput | GuardianConsentWhereInput[]
    OR?: GuardianConsentWhereInput[]
    NOT?: GuardianConsentWhereInput | GuardianConsentWhereInput[]
    id?: StringFilter<"GuardianConsent"> | string
    userId?: StringFilter<"GuardianConsent"> | string
    guardianEmail?: StringFilter<"GuardianConsent"> | string
    status?: EnumGuardianStatusFilter<"GuardianConsent"> | $Enums.GuardianStatus
    tokenHash?: StringFilter<"GuardianConsent"> | string
    requestedAt?: DateTimeFilter<"GuardianConsent"> | Date | string
    respondedAt?: DateTimeNullableFilter<"GuardianConsent"> | Date | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type GuardianConsentOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    guardianEmail?: SortOrder
    status?: SortOrder
    tokenHash?: SortOrder
    requestedAt?: SortOrder
    respondedAt?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type GuardianConsentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId?: string
    AND?: GuardianConsentWhereInput | GuardianConsentWhereInput[]
    OR?: GuardianConsentWhereInput[]
    NOT?: GuardianConsentWhereInput | GuardianConsentWhereInput[]
    guardianEmail?: StringFilter<"GuardianConsent"> | string
    status?: EnumGuardianStatusFilter<"GuardianConsent"> | $Enums.GuardianStatus
    tokenHash?: StringFilter<"GuardianConsent"> | string
    requestedAt?: DateTimeFilter<"GuardianConsent"> | Date | string
    respondedAt?: DateTimeNullableFilter<"GuardianConsent"> | Date | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "userId">

  export type GuardianConsentOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    guardianEmail?: SortOrder
    status?: SortOrder
    tokenHash?: SortOrder
    requestedAt?: SortOrder
    respondedAt?: SortOrderInput | SortOrder
    _count?: GuardianConsentCountOrderByAggregateInput
    _max?: GuardianConsentMaxOrderByAggregateInput
    _min?: GuardianConsentMinOrderByAggregateInput
  }

  export type GuardianConsentScalarWhereWithAggregatesInput = {
    AND?: GuardianConsentScalarWhereWithAggregatesInput | GuardianConsentScalarWhereWithAggregatesInput[]
    OR?: GuardianConsentScalarWhereWithAggregatesInput[]
    NOT?: GuardianConsentScalarWhereWithAggregatesInput | GuardianConsentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"GuardianConsent"> | string
    userId?: StringWithAggregatesFilter<"GuardianConsent"> | string
    guardianEmail?: StringWithAggregatesFilter<"GuardianConsent"> | string
    status?: EnumGuardianStatusWithAggregatesFilter<"GuardianConsent"> | $Enums.GuardianStatus
    tokenHash?: StringWithAggregatesFilter<"GuardianConsent"> | string
    requestedAt?: DateTimeWithAggregatesFilter<"GuardianConsent"> | Date | string
    respondedAt?: DateTimeNullableWithAggregatesFilter<"GuardianConsent"> | Date | string | null
  }

  export type ConsentRecordWhereInput = {
    AND?: ConsentRecordWhereInput | ConsentRecordWhereInput[]
    OR?: ConsentRecordWhereInput[]
    NOT?: ConsentRecordWhereInput | ConsentRecordWhereInput[]
    id?: StringFilter<"ConsentRecord"> | string
    userId?: StringNullableFilter<"ConsentRecord"> | string | null
    anonymousId?: StringNullableFilter<"ConsentRecord"> | string | null
    document?: EnumConsentDocumentFilter<"ConsentRecord"> | $Enums.ConsentDocument
    version?: StringFilter<"ConsentRecord"> | string
    accepted?: BoolFilter<"ConsentRecord"> | boolean
    acceptedAt?: DateTimeFilter<"ConsentRecord"> | Date | string
    ipHash?: StringNullableFilter<"ConsentRecord"> | string | null
    userAgent?: StringNullableFilter<"ConsentRecord"> | string | null
    user?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
  }

  export type ConsentRecordOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    anonymousId?: SortOrderInput | SortOrder
    document?: SortOrder
    version?: SortOrder
    accepted?: SortOrder
    acceptedAt?: SortOrder
    ipHash?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type ConsentRecordWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ConsentRecordWhereInput | ConsentRecordWhereInput[]
    OR?: ConsentRecordWhereInput[]
    NOT?: ConsentRecordWhereInput | ConsentRecordWhereInput[]
    userId?: StringNullableFilter<"ConsentRecord"> | string | null
    anonymousId?: StringNullableFilter<"ConsentRecord"> | string | null
    document?: EnumConsentDocumentFilter<"ConsentRecord"> | $Enums.ConsentDocument
    version?: StringFilter<"ConsentRecord"> | string
    accepted?: BoolFilter<"ConsentRecord"> | boolean
    acceptedAt?: DateTimeFilter<"ConsentRecord"> | Date | string
    ipHash?: StringNullableFilter<"ConsentRecord"> | string | null
    userAgent?: StringNullableFilter<"ConsentRecord"> | string | null
    user?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
  }, "id">

  export type ConsentRecordOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    anonymousId?: SortOrderInput | SortOrder
    document?: SortOrder
    version?: SortOrder
    accepted?: SortOrder
    acceptedAt?: SortOrder
    ipHash?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    _count?: ConsentRecordCountOrderByAggregateInput
    _max?: ConsentRecordMaxOrderByAggregateInput
    _min?: ConsentRecordMinOrderByAggregateInput
  }

  export type ConsentRecordScalarWhereWithAggregatesInput = {
    AND?: ConsentRecordScalarWhereWithAggregatesInput | ConsentRecordScalarWhereWithAggregatesInput[]
    OR?: ConsentRecordScalarWhereWithAggregatesInput[]
    NOT?: ConsentRecordScalarWhereWithAggregatesInput | ConsentRecordScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ConsentRecord"> | string
    userId?: StringNullableWithAggregatesFilter<"ConsentRecord"> | string | null
    anonymousId?: StringNullableWithAggregatesFilter<"ConsentRecord"> | string | null
    document?: EnumConsentDocumentWithAggregatesFilter<"ConsentRecord"> | $Enums.ConsentDocument
    version?: StringWithAggregatesFilter<"ConsentRecord"> | string
    accepted?: BoolWithAggregatesFilter<"ConsentRecord"> | boolean
    acceptedAt?: DateTimeWithAggregatesFilter<"ConsentRecord"> | Date | string
    ipHash?: StringNullableWithAggregatesFilter<"ConsentRecord"> | string | null
    userAgent?: StringNullableWithAggregatesFilter<"ConsentRecord"> | string | null
  }

  export type GenerationWhereInput = {
    AND?: GenerationWhereInput | GenerationWhereInput[]
    OR?: GenerationWhereInput[]
    NOT?: GenerationWhereInput | GenerationWhereInput[]
    id?: UuidFilter<"Generation"> | string
    studentId?: StringNullableFilter<"Generation"> | string | null
    title?: StringNullableFilter<"Generation"> | string | null
    prompt?: StringFilter<"Generation"> | string
    intent?: StringFilter<"Generation"> | string
    relateToDepartment?: BoolNullableFilter<"Generation"> | boolean | null
    formatting?: JsonFilter<"Generation">
    refinementCount?: IntNullableFilter<"Generation"> | number | null
    maxRefinements?: IntNullableFilter<"Generation"> | number | null
    isCurrent?: BoolNullableFilter<"Generation"> | boolean | null
    createdAt?: DateTimeNullableFilter<"Generation"> | Date | string | null
    updatedAt?: DateTimeNullableFilter<"Generation"> | Date | string | null
    generatedContent?: StringFilter<"Generation"> | string
    status?: EnumStatusFilter<"Generation"> | $Enums.Status
    modelId?: StringNullableFilter<"Generation"> | string | null
    evidenceState?: StringNullableFilter<"Generation"> | string | null
    inputTokens?: IntNullableFilter<"Generation"> | number | null
    outputTokens?: IntNullableFilter<"Generation"> | number | null
    costUsd?: DecimalNullableFilter<"Generation"> | Decimal | DecimalJsLike | number | string | null
    user?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    provenance?: ResponseProvenanceListRelationFilter
  }

  export type GenerationOrderByWithRelationInput = {
    id?: SortOrder
    studentId?: SortOrderInput | SortOrder
    title?: SortOrderInput | SortOrder
    prompt?: SortOrder
    intent?: SortOrder
    relateToDepartment?: SortOrderInput | SortOrder
    formatting?: SortOrder
    refinementCount?: SortOrderInput | SortOrder
    maxRefinements?: SortOrderInput | SortOrder
    isCurrent?: SortOrderInput | SortOrder
    createdAt?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    generatedContent?: SortOrder
    status?: SortOrder
    modelId?: SortOrderInput | SortOrder
    evidenceState?: SortOrderInput | SortOrder
    inputTokens?: SortOrderInput | SortOrder
    outputTokens?: SortOrderInput | SortOrder
    costUsd?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
    provenance?: ResponseProvenanceOrderByRelationAggregateInput
  }

  export type GenerationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: GenerationWhereInput | GenerationWhereInput[]
    OR?: GenerationWhereInput[]
    NOT?: GenerationWhereInput | GenerationWhereInput[]
    studentId?: StringNullableFilter<"Generation"> | string | null
    title?: StringNullableFilter<"Generation"> | string | null
    prompt?: StringFilter<"Generation"> | string
    intent?: StringFilter<"Generation"> | string
    relateToDepartment?: BoolNullableFilter<"Generation"> | boolean | null
    formatting?: JsonFilter<"Generation">
    refinementCount?: IntNullableFilter<"Generation"> | number | null
    maxRefinements?: IntNullableFilter<"Generation"> | number | null
    isCurrent?: BoolNullableFilter<"Generation"> | boolean | null
    createdAt?: DateTimeNullableFilter<"Generation"> | Date | string | null
    updatedAt?: DateTimeNullableFilter<"Generation"> | Date | string | null
    generatedContent?: StringFilter<"Generation"> | string
    status?: EnumStatusFilter<"Generation"> | $Enums.Status
    modelId?: StringNullableFilter<"Generation"> | string | null
    evidenceState?: StringNullableFilter<"Generation"> | string | null
    inputTokens?: IntNullableFilter<"Generation"> | number | null
    outputTokens?: IntNullableFilter<"Generation"> | number | null
    costUsd?: DecimalNullableFilter<"Generation"> | Decimal | DecimalJsLike | number | string | null
    user?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    provenance?: ResponseProvenanceListRelationFilter
  }, "id">

  export type GenerationOrderByWithAggregationInput = {
    id?: SortOrder
    studentId?: SortOrderInput | SortOrder
    title?: SortOrderInput | SortOrder
    prompt?: SortOrder
    intent?: SortOrder
    relateToDepartment?: SortOrderInput | SortOrder
    formatting?: SortOrder
    refinementCount?: SortOrderInput | SortOrder
    maxRefinements?: SortOrderInput | SortOrder
    isCurrent?: SortOrderInput | SortOrder
    createdAt?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    generatedContent?: SortOrder
    status?: SortOrder
    modelId?: SortOrderInput | SortOrder
    evidenceState?: SortOrderInput | SortOrder
    inputTokens?: SortOrderInput | SortOrder
    outputTokens?: SortOrderInput | SortOrder
    costUsd?: SortOrderInput | SortOrder
    _count?: GenerationCountOrderByAggregateInput
    _avg?: GenerationAvgOrderByAggregateInput
    _max?: GenerationMaxOrderByAggregateInput
    _min?: GenerationMinOrderByAggregateInput
    _sum?: GenerationSumOrderByAggregateInput
  }

  export type GenerationScalarWhereWithAggregatesInput = {
    AND?: GenerationScalarWhereWithAggregatesInput | GenerationScalarWhereWithAggregatesInput[]
    OR?: GenerationScalarWhereWithAggregatesInput[]
    NOT?: GenerationScalarWhereWithAggregatesInput | GenerationScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Generation"> | string
    studentId?: StringNullableWithAggregatesFilter<"Generation"> | string | null
    title?: StringNullableWithAggregatesFilter<"Generation"> | string | null
    prompt?: StringWithAggregatesFilter<"Generation"> | string
    intent?: StringWithAggregatesFilter<"Generation"> | string
    relateToDepartment?: BoolNullableWithAggregatesFilter<"Generation"> | boolean | null
    formatting?: JsonWithAggregatesFilter<"Generation">
    refinementCount?: IntNullableWithAggregatesFilter<"Generation"> | number | null
    maxRefinements?: IntNullableWithAggregatesFilter<"Generation"> | number | null
    isCurrent?: BoolNullableWithAggregatesFilter<"Generation"> | boolean | null
    createdAt?: DateTimeNullableWithAggregatesFilter<"Generation"> | Date | string | null
    updatedAt?: DateTimeNullableWithAggregatesFilter<"Generation"> | Date | string | null
    generatedContent?: StringWithAggregatesFilter<"Generation"> | string
    status?: EnumStatusWithAggregatesFilter<"Generation"> | $Enums.Status
    modelId?: StringNullableWithAggregatesFilter<"Generation"> | string | null
    evidenceState?: StringNullableWithAggregatesFilter<"Generation"> | string | null
    inputTokens?: IntNullableWithAggregatesFilter<"Generation"> | number | null
    outputTokens?: IntNullableWithAggregatesFilter<"Generation"> | number | null
    costUsd?: DecimalNullableWithAggregatesFilter<"Generation"> | Decimal | DecimalJsLike | number | string | null
  }

  export type SourceWhereInput = {
    AND?: SourceWhereInput | SourceWhereInput[]
    OR?: SourceWhereInput[]
    NOT?: SourceWhereInput | SourceWhereInput[]
    id?: StringFilter<"Source"> | string
    ownerId?: StringNullableFilter<"Source"> | string | null
    title?: StringFilter<"Source"> | string
    origin?: EnumSourceOriginFilter<"Source"> | $Enums.SourceOrigin
    authorityClass?: EnumAuthorityClassFilter<"Source"> | $Enums.AuthorityClass
    reviewStatus?: EnumReviewStatusFilter<"Source"> | $Enums.ReviewStatus
    reviewedBy?: StringNullableFilter<"Source"> | string | null
    reviewedAt?: DateTimeNullableFilter<"Source"> | Date | string | null
    courseCode?: StringNullableFilter<"Source"> | string | null
    instructorName?: StringNullableFilter<"Source"> | string | null
    lectureTitle?: StringNullableFilter<"Source"> | string | null
    weekNumber?: IntNullableFilter<"Source"> | number | null
    academicSession?: StringNullableFilter<"Source"> | string | null
    r2Key?: StringFilter<"Source"> | string
    checksum?: StringFilter<"Source"> | string
    version?: IntFilter<"Source"> | number
    supersededById?: StringNullableFilter<"Source"> | string | null
    indexedAt?: DateTimeNullableFilter<"Source"> | Date | string | null
    createdAt?: DateTimeFilter<"Source"> | Date | string
    updatedAt?: DateTimeFilter<"Source"> | Date | string
    owner?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    provenance?: ResponseProvenanceListRelationFilter
  }

  export type SourceOrderByWithRelationInput = {
    id?: SortOrder
    ownerId?: SortOrderInput | SortOrder
    title?: SortOrder
    origin?: SortOrder
    authorityClass?: SortOrder
    reviewStatus?: SortOrder
    reviewedBy?: SortOrderInput | SortOrder
    reviewedAt?: SortOrderInput | SortOrder
    courseCode?: SortOrderInput | SortOrder
    instructorName?: SortOrderInput | SortOrder
    lectureTitle?: SortOrderInput | SortOrder
    weekNumber?: SortOrderInput | SortOrder
    academicSession?: SortOrderInput | SortOrder
    r2Key?: SortOrder
    checksum?: SortOrder
    version?: SortOrder
    supersededById?: SortOrderInput | SortOrder
    indexedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    owner?: UserOrderByWithRelationInput
    provenance?: ResponseProvenanceOrderByRelationAggregateInput
  }

  export type SourceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    r2Key?: string
    ownerId_checksum?: SourceOwnerIdChecksumCompoundUniqueInput
    AND?: SourceWhereInput | SourceWhereInput[]
    OR?: SourceWhereInput[]
    NOT?: SourceWhereInput | SourceWhereInput[]
    ownerId?: StringNullableFilter<"Source"> | string | null
    title?: StringFilter<"Source"> | string
    origin?: EnumSourceOriginFilter<"Source"> | $Enums.SourceOrigin
    authorityClass?: EnumAuthorityClassFilter<"Source"> | $Enums.AuthorityClass
    reviewStatus?: EnumReviewStatusFilter<"Source"> | $Enums.ReviewStatus
    reviewedBy?: StringNullableFilter<"Source"> | string | null
    reviewedAt?: DateTimeNullableFilter<"Source"> | Date | string | null
    courseCode?: StringNullableFilter<"Source"> | string | null
    instructorName?: StringNullableFilter<"Source"> | string | null
    lectureTitle?: StringNullableFilter<"Source"> | string | null
    weekNumber?: IntNullableFilter<"Source"> | number | null
    academicSession?: StringNullableFilter<"Source"> | string | null
    checksum?: StringFilter<"Source"> | string
    version?: IntFilter<"Source"> | number
    supersededById?: StringNullableFilter<"Source"> | string | null
    indexedAt?: DateTimeNullableFilter<"Source"> | Date | string | null
    createdAt?: DateTimeFilter<"Source"> | Date | string
    updatedAt?: DateTimeFilter<"Source"> | Date | string
    owner?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    provenance?: ResponseProvenanceListRelationFilter
  }, "id" | "r2Key" | "ownerId_checksum">

  export type SourceOrderByWithAggregationInput = {
    id?: SortOrder
    ownerId?: SortOrderInput | SortOrder
    title?: SortOrder
    origin?: SortOrder
    authorityClass?: SortOrder
    reviewStatus?: SortOrder
    reviewedBy?: SortOrderInput | SortOrder
    reviewedAt?: SortOrderInput | SortOrder
    courseCode?: SortOrderInput | SortOrder
    instructorName?: SortOrderInput | SortOrder
    lectureTitle?: SortOrderInput | SortOrder
    weekNumber?: SortOrderInput | SortOrder
    academicSession?: SortOrderInput | SortOrder
    r2Key?: SortOrder
    checksum?: SortOrder
    version?: SortOrder
    supersededById?: SortOrderInput | SortOrder
    indexedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: SourceCountOrderByAggregateInput
    _avg?: SourceAvgOrderByAggregateInput
    _max?: SourceMaxOrderByAggregateInput
    _min?: SourceMinOrderByAggregateInput
    _sum?: SourceSumOrderByAggregateInput
  }

  export type SourceScalarWhereWithAggregatesInput = {
    AND?: SourceScalarWhereWithAggregatesInput | SourceScalarWhereWithAggregatesInput[]
    OR?: SourceScalarWhereWithAggregatesInput[]
    NOT?: SourceScalarWhereWithAggregatesInput | SourceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Source"> | string
    ownerId?: StringNullableWithAggregatesFilter<"Source"> | string | null
    title?: StringWithAggregatesFilter<"Source"> | string
    origin?: EnumSourceOriginWithAggregatesFilter<"Source"> | $Enums.SourceOrigin
    authorityClass?: EnumAuthorityClassWithAggregatesFilter<"Source"> | $Enums.AuthorityClass
    reviewStatus?: EnumReviewStatusWithAggregatesFilter<"Source"> | $Enums.ReviewStatus
    reviewedBy?: StringNullableWithAggregatesFilter<"Source"> | string | null
    reviewedAt?: DateTimeNullableWithAggregatesFilter<"Source"> | Date | string | null
    courseCode?: StringNullableWithAggregatesFilter<"Source"> | string | null
    instructorName?: StringNullableWithAggregatesFilter<"Source"> | string | null
    lectureTitle?: StringNullableWithAggregatesFilter<"Source"> | string | null
    weekNumber?: IntNullableWithAggregatesFilter<"Source"> | number | null
    academicSession?: StringNullableWithAggregatesFilter<"Source"> | string | null
    r2Key?: StringWithAggregatesFilter<"Source"> | string
    checksum?: StringWithAggregatesFilter<"Source"> | string
    version?: IntWithAggregatesFilter<"Source"> | number
    supersededById?: StringNullableWithAggregatesFilter<"Source"> | string | null
    indexedAt?: DateTimeNullableWithAggregatesFilter<"Source"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Source"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Source"> | Date | string
  }

  export type ResponseProvenanceWhereInput = {
    AND?: ResponseProvenanceWhereInput | ResponseProvenanceWhereInput[]
    OR?: ResponseProvenanceWhereInput[]
    NOT?: ResponseProvenanceWhereInput | ResponseProvenanceWhereInput[]
    id?: StringFilter<"ResponseProvenance"> | string
    generationId?: UuidFilter<"ResponseProvenance"> | string
    sectionPath?: StringNullableFilter<"ResponseProvenance"> | string | null
    claim?: StringFilter<"ResponseProvenance"> | string
    authorityClass?: EnumAuthorityClassFilter<"ResponseProvenance"> | $Enums.AuthorityClass
    sourceId?: StringNullableFilter<"ResponseProvenance"> | string | null
    chunkRef?: StringNullableFilter<"ResponseProvenance"> | string | null
    supportingQuote?: StringNullableFilter<"ResponseProvenance"> | string | null
    verification?: EnumVerificationStatusFilter<"ResponseProvenance"> | $Enums.VerificationStatus
    overlapScore?: FloatNullableFilter<"ResponseProvenance"> | number | null
    conflictGroupId?: StringNullableFilter<"ResponseProvenance"> | string | null
    userVisibleLabel?: StringFilter<"ResponseProvenance"> | string
    createdAt?: DateTimeFilter<"ResponseProvenance"> | Date | string
    messageId?: StringNullableFilter<"ResponseProvenance"> | string | null
    generation?: XOR<GenerationScalarRelationFilter, GenerationWhereInput>
    source?: XOR<SourceNullableScalarRelationFilter, SourceWhereInput> | null
    message?: XOR<MessageNullableScalarRelationFilter, MessageWhereInput> | null
  }

  export type ResponseProvenanceOrderByWithRelationInput = {
    id?: SortOrder
    generationId?: SortOrder
    sectionPath?: SortOrderInput | SortOrder
    claim?: SortOrder
    authorityClass?: SortOrder
    sourceId?: SortOrderInput | SortOrder
    chunkRef?: SortOrderInput | SortOrder
    supportingQuote?: SortOrderInput | SortOrder
    verification?: SortOrder
    overlapScore?: SortOrderInput | SortOrder
    conflictGroupId?: SortOrderInput | SortOrder
    userVisibleLabel?: SortOrder
    createdAt?: SortOrder
    messageId?: SortOrderInput | SortOrder
    generation?: GenerationOrderByWithRelationInput
    source?: SourceOrderByWithRelationInput
    message?: MessageOrderByWithRelationInput
  }

  export type ResponseProvenanceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ResponseProvenanceWhereInput | ResponseProvenanceWhereInput[]
    OR?: ResponseProvenanceWhereInput[]
    NOT?: ResponseProvenanceWhereInput | ResponseProvenanceWhereInput[]
    generationId?: UuidFilter<"ResponseProvenance"> | string
    sectionPath?: StringNullableFilter<"ResponseProvenance"> | string | null
    claim?: StringFilter<"ResponseProvenance"> | string
    authorityClass?: EnumAuthorityClassFilter<"ResponseProvenance"> | $Enums.AuthorityClass
    sourceId?: StringNullableFilter<"ResponseProvenance"> | string | null
    chunkRef?: StringNullableFilter<"ResponseProvenance"> | string | null
    supportingQuote?: StringNullableFilter<"ResponseProvenance"> | string | null
    verification?: EnumVerificationStatusFilter<"ResponseProvenance"> | $Enums.VerificationStatus
    overlapScore?: FloatNullableFilter<"ResponseProvenance"> | number | null
    conflictGroupId?: StringNullableFilter<"ResponseProvenance"> | string | null
    userVisibleLabel?: StringFilter<"ResponseProvenance"> | string
    createdAt?: DateTimeFilter<"ResponseProvenance"> | Date | string
    messageId?: StringNullableFilter<"ResponseProvenance"> | string | null
    generation?: XOR<GenerationScalarRelationFilter, GenerationWhereInput>
    source?: XOR<SourceNullableScalarRelationFilter, SourceWhereInput> | null
    message?: XOR<MessageNullableScalarRelationFilter, MessageWhereInput> | null
  }, "id">

  export type ResponseProvenanceOrderByWithAggregationInput = {
    id?: SortOrder
    generationId?: SortOrder
    sectionPath?: SortOrderInput | SortOrder
    claim?: SortOrder
    authorityClass?: SortOrder
    sourceId?: SortOrderInput | SortOrder
    chunkRef?: SortOrderInput | SortOrder
    supportingQuote?: SortOrderInput | SortOrder
    verification?: SortOrder
    overlapScore?: SortOrderInput | SortOrder
    conflictGroupId?: SortOrderInput | SortOrder
    userVisibleLabel?: SortOrder
    createdAt?: SortOrder
    messageId?: SortOrderInput | SortOrder
    _count?: ResponseProvenanceCountOrderByAggregateInput
    _avg?: ResponseProvenanceAvgOrderByAggregateInput
    _max?: ResponseProvenanceMaxOrderByAggregateInput
    _min?: ResponseProvenanceMinOrderByAggregateInput
    _sum?: ResponseProvenanceSumOrderByAggregateInput
  }

  export type ResponseProvenanceScalarWhereWithAggregatesInput = {
    AND?: ResponseProvenanceScalarWhereWithAggregatesInput | ResponseProvenanceScalarWhereWithAggregatesInput[]
    OR?: ResponseProvenanceScalarWhereWithAggregatesInput[]
    NOT?: ResponseProvenanceScalarWhereWithAggregatesInput | ResponseProvenanceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ResponseProvenance"> | string
    generationId?: UuidWithAggregatesFilter<"ResponseProvenance"> | string
    sectionPath?: StringNullableWithAggregatesFilter<"ResponseProvenance"> | string | null
    claim?: StringWithAggregatesFilter<"ResponseProvenance"> | string
    authorityClass?: EnumAuthorityClassWithAggregatesFilter<"ResponseProvenance"> | $Enums.AuthorityClass
    sourceId?: StringNullableWithAggregatesFilter<"ResponseProvenance"> | string | null
    chunkRef?: StringNullableWithAggregatesFilter<"ResponseProvenance"> | string | null
    supportingQuote?: StringNullableWithAggregatesFilter<"ResponseProvenance"> | string | null
    verification?: EnumVerificationStatusWithAggregatesFilter<"ResponseProvenance"> | $Enums.VerificationStatus
    overlapScore?: FloatNullableWithAggregatesFilter<"ResponseProvenance"> | number | null
    conflictGroupId?: StringNullableWithAggregatesFilter<"ResponseProvenance"> | string | null
    userVisibleLabel?: StringWithAggregatesFilter<"ResponseProvenance"> | string
    createdAt?: DateTimeWithAggregatesFilter<"ResponseProvenance"> | Date | string
    messageId?: StringNullableWithAggregatesFilter<"ResponseProvenance"> | string | null
  }

  export type DemandSignalWhereInput = {
    AND?: DemandSignalWhereInput | DemandSignalWhereInput[]
    OR?: DemandSignalWhereInput[]
    NOT?: DemandSignalWhereInput | DemandSignalWhereInput[]
    id?: StringFilter<"DemandSignal"> | string
    userId?: StringNullableFilter<"DemandSignal"> | string | null
    reason?: StringFilter<"DemandSignal"> | string
    createdAt?: DateTimeFilter<"DemandSignal"> | Date | string
  }

  export type DemandSignalOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    reason?: SortOrder
    createdAt?: SortOrder
  }

  export type DemandSignalWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DemandSignalWhereInput | DemandSignalWhereInput[]
    OR?: DemandSignalWhereInput[]
    NOT?: DemandSignalWhereInput | DemandSignalWhereInput[]
    userId?: StringNullableFilter<"DemandSignal"> | string | null
    reason?: StringFilter<"DemandSignal"> | string
    createdAt?: DateTimeFilter<"DemandSignal"> | Date | string
  }, "id">

  export type DemandSignalOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    reason?: SortOrder
    createdAt?: SortOrder
    _count?: DemandSignalCountOrderByAggregateInput
    _max?: DemandSignalMaxOrderByAggregateInput
    _min?: DemandSignalMinOrderByAggregateInput
  }

  export type DemandSignalScalarWhereWithAggregatesInput = {
    AND?: DemandSignalScalarWhereWithAggregatesInput | DemandSignalScalarWhereWithAggregatesInput[]
    OR?: DemandSignalScalarWhereWithAggregatesInput[]
    NOT?: DemandSignalScalarWhereWithAggregatesInput | DemandSignalScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DemandSignal"> | string
    userId?: StringNullableWithAggregatesFilter<"DemandSignal"> | string | null
    reason?: StringWithAggregatesFilter<"DemandSignal"> | string
    createdAt?: DateTimeWithAggregatesFilter<"DemandSignal"> | Date | string
  }

  export type WaitlistWhereInput = {
    AND?: WaitlistWhereInput | WaitlistWhereInput[]
    OR?: WaitlistWhereInput[]
    NOT?: WaitlistWhereInput | WaitlistWhereInput[]
    id?: UuidFilter<"Waitlist"> | string
    email?: StringFilter<"Waitlist"> | string
    isClaimed?: BoolNullableFilter<"Waitlist"> | boolean | null
    createdAt?: DateTimeNullableFilter<"Waitlist"> | Date | string | null
  }

  export type WaitlistOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    isClaimed?: SortOrderInput | SortOrder
    createdAt?: SortOrderInput | SortOrder
  }

  export type WaitlistWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: WaitlistWhereInput | WaitlistWhereInput[]
    OR?: WaitlistWhereInput[]
    NOT?: WaitlistWhereInput | WaitlistWhereInput[]
    isClaimed?: BoolNullableFilter<"Waitlist"> | boolean | null
    createdAt?: DateTimeNullableFilter<"Waitlist"> | Date | string | null
  }, "id" | "email">

  export type WaitlistOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    isClaimed?: SortOrderInput | SortOrder
    createdAt?: SortOrderInput | SortOrder
    _count?: WaitlistCountOrderByAggregateInput
    _max?: WaitlistMaxOrderByAggregateInput
    _min?: WaitlistMinOrderByAggregateInput
  }

  export type WaitlistScalarWhereWithAggregatesInput = {
    AND?: WaitlistScalarWhereWithAggregatesInput | WaitlistScalarWhereWithAggregatesInput[]
    OR?: WaitlistScalarWhereWithAggregatesInput[]
    NOT?: WaitlistScalarWhereWithAggregatesInput | WaitlistScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Waitlist"> | string
    email?: StringWithAggregatesFilter<"Waitlist"> | string
    isClaimed?: BoolNullableWithAggregatesFilter<"Waitlist"> | boolean | null
    createdAt?: DateTimeNullableWithAggregatesFilter<"Waitlist"> | Date | string | null
  }

  export type PDFTemplateWhereInput = {
    AND?: PDFTemplateWhereInput | PDFTemplateWhereInput[]
    OR?: PDFTemplateWhereInput[]
    NOT?: PDFTemplateWhereInput | PDFTemplateWhereInput[]
    id?: StringFilter<"PDFTemplate"> | string
    name?: StringFilter<"PDFTemplate"> | string
    description?: StringNullableFilter<"PDFTemplate"> | string | null
    config?: JsonFilter<"PDFTemplate">
    createdAt?: DateTimeFilter<"PDFTemplate"> | Date | string
    updatedAt?: DateTimeFilter<"PDFTemplate"> | Date | string
  }

  export type PDFTemplateOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    config?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PDFTemplateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: string
    AND?: PDFTemplateWhereInput | PDFTemplateWhereInput[]
    OR?: PDFTemplateWhereInput[]
    NOT?: PDFTemplateWhereInput | PDFTemplateWhereInput[]
    description?: StringNullableFilter<"PDFTemplate"> | string | null
    config?: JsonFilter<"PDFTemplate">
    createdAt?: DateTimeFilter<"PDFTemplate"> | Date | string
    updatedAt?: DateTimeFilter<"PDFTemplate"> | Date | string
  }, "id" | "name">

  export type PDFTemplateOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    config?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: PDFTemplateCountOrderByAggregateInput
    _max?: PDFTemplateMaxOrderByAggregateInput
    _min?: PDFTemplateMinOrderByAggregateInput
  }

  export type PDFTemplateScalarWhereWithAggregatesInput = {
    AND?: PDFTemplateScalarWhereWithAggregatesInput | PDFTemplateScalarWhereWithAggregatesInput[]
    OR?: PDFTemplateScalarWhereWithAggregatesInput[]
    NOT?: PDFTemplateScalarWhereWithAggregatesInput | PDFTemplateScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PDFTemplate"> | string
    name?: StringWithAggregatesFilter<"PDFTemplate"> | string
    description?: StringNullableWithAggregatesFilter<"PDFTemplate"> | string | null
    config?: JsonWithAggregatesFilter<"PDFTemplate">
    createdAt?: DateTimeWithAggregatesFilter<"PDFTemplate"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"PDFTemplate"> | Date | string
  }

  export type ConversationWhereInput = {
    AND?: ConversationWhereInput | ConversationWhereInput[]
    OR?: ConversationWhereInput[]
    NOT?: ConversationWhereInput | ConversationWhereInput[]
    id?: StringFilter<"Conversation"> | string
    userId?: StringFilter<"Conversation"> | string
    title?: StringNullableFilter<"Conversation"> | string | null
    courseCode?: StringNullableFilter<"Conversation"> | string | null
    createdAt?: DateTimeFilter<"Conversation"> | Date | string
    updatedAt?: DateTimeFilter<"Conversation"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    messages?: MessageListRelationFilter
  }

  export type ConversationOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrderInput | SortOrder
    courseCode?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    messages?: MessageOrderByRelationAggregateInput
  }

  export type ConversationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ConversationWhereInput | ConversationWhereInput[]
    OR?: ConversationWhereInput[]
    NOT?: ConversationWhereInput | ConversationWhereInput[]
    userId?: StringFilter<"Conversation"> | string
    title?: StringNullableFilter<"Conversation"> | string | null
    courseCode?: StringNullableFilter<"Conversation"> | string | null
    createdAt?: DateTimeFilter<"Conversation"> | Date | string
    updatedAt?: DateTimeFilter<"Conversation"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    messages?: MessageListRelationFilter
  }, "id">

  export type ConversationOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrderInput | SortOrder
    courseCode?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ConversationCountOrderByAggregateInput
    _max?: ConversationMaxOrderByAggregateInput
    _min?: ConversationMinOrderByAggregateInput
  }

  export type ConversationScalarWhereWithAggregatesInput = {
    AND?: ConversationScalarWhereWithAggregatesInput | ConversationScalarWhereWithAggregatesInput[]
    OR?: ConversationScalarWhereWithAggregatesInput[]
    NOT?: ConversationScalarWhereWithAggregatesInput | ConversationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Conversation"> | string
    userId?: StringWithAggregatesFilter<"Conversation"> | string
    title?: StringNullableWithAggregatesFilter<"Conversation"> | string | null
    courseCode?: StringNullableWithAggregatesFilter<"Conversation"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Conversation"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Conversation"> | Date | string
  }

  export type MessageWhereInput = {
    AND?: MessageWhereInput | MessageWhereInput[]
    OR?: MessageWhereInput[]
    NOT?: MessageWhereInput | MessageWhereInput[]
    id?: StringFilter<"Message"> | string
    conversationId?: StringFilter<"Message"> | string
    role?: StringFilter<"Message"> | string
    content?: StringFilter<"Message"> | string
    status?: EnumStatusFilter<"Message"> | $Enums.Status
    evidenceState?: StringNullableFilter<"Message"> | string | null
    modelId?: StringNullableFilter<"Message"> | string | null
    inputTokens?: IntNullableFilter<"Message"> | number | null
    outputTokens?: IntNullableFilter<"Message"> | number | null
    costUsd?: DecimalNullableFilter<"Message"> | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFilter<"Message"> | Date | string
    conversation?: XOR<ConversationScalarRelationFilter, ConversationWhereInput>
    provenance?: ResponseProvenanceListRelationFilter
  }

  export type MessageOrderByWithRelationInput = {
    id?: SortOrder
    conversationId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    status?: SortOrder
    evidenceState?: SortOrderInput | SortOrder
    modelId?: SortOrderInput | SortOrder
    inputTokens?: SortOrderInput | SortOrder
    outputTokens?: SortOrderInput | SortOrder
    costUsd?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    conversation?: ConversationOrderByWithRelationInput
    provenance?: ResponseProvenanceOrderByRelationAggregateInput
  }

  export type MessageWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MessageWhereInput | MessageWhereInput[]
    OR?: MessageWhereInput[]
    NOT?: MessageWhereInput | MessageWhereInput[]
    conversationId?: StringFilter<"Message"> | string
    role?: StringFilter<"Message"> | string
    content?: StringFilter<"Message"> | string
    status?: EnumStatusFilter<"Message"> | $Enums.Status
    evidenceState?: StringNullableFilter<"Message"> | string | null
    modelId?: StringNullableFilter<"Message"> | string | null
    inputTokens?: IntNullableFilter<"Message"> | number | null
    outputTokens?: IntNullableFilter<"Message"> | number | null
    costUsd?: DecimalNullableFilter<"Message"> | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFilter<"Message"> | Date | string
    conversation?: XOR<ConversationScalarRelationFilter, ConversationWhereInput>
    provenance?: ResponseProvenanceListRelationFilter
  }, "id">

  export type MessageOrderByWithAggregationInput = {
    id?: SortOrder
    conversationId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    status?: SortOrder
    evidenceState?: SortOrderInput | SortOrder
    modelId?: SortOrderInput | SortOrder
    inputTokens?: SortOrderInput | SortOrder
    outputTokens?: SortOrderInput | SortOrder
    costUsd?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: MessageCountOrderByAggregateInput
    _avg?: MessageAvgOrderByAggregateInput
    _max?: MessageMaxOrderByAggregateInput
    _min?: MessageMinOrderByAggregateInput
    _sum?: MessageSumOrderByAggregateInput
  }

  export type MessageScalarWhereWithAggregatesInput = {
    AND?: MessageScalarWhereWithAggregatesInput | MessageScalarWhereWithAggregatesInput[]
    OR?: MessageScalarWhereWithAggregatesInput[]
    NOT?: MessageScalarWhereWithAggregatesInput | MessageScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Message"> | string
    conversationId?: StringWithAggregatesFilter<"Message"> | string
    role?: StringWithAggregatesFilter<"Message"> | string
    content?: StringWithAggregatesFilter<"Message"> | string
    status?: EnumStatusWithAggregatesFilter<"Message"> | $Enums.Status
    evidenceState?: StringNullableWithAggregatesFilter<"Message"> | string | null
    modelId?: StringNullableWithAggregatesFilter<"Message"> | string | null
    inputTokens?: IntNullableWithAggregatesFilter<"Message"> | number | null
    outputTokens?: IntNullableWithAggregatesFilter<"Message"> | number | null
    costUsd?: DecimalNullableWithAggregatesFilter<"Message"> | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Message"> | Date | string
  }

  export type AcademicSessionCreateInput = {
    id?: string
    label: string
    startsOn: Date | string
    endsOn: Date | string
    isCurrent?: boolean
    users?: UserCreateNestedManyWithoutLevelSessionInput
  }

  export type AcademicSessionUncheckedCreateInput = {
    id?: string
    label: string
    startsOn: Date | string
    endsOn: Date | string
    isCurrent?: boolean
    users?: UserUncheckedCreateNestedManyWithoutLevelSessionInput
  }

  export type AcademicSessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    startsOn?: DateTimeFieldUpdateOperationsInput | Date | string
    endsOn?: DateTimeFieldUpdateOperationsInput | Date | string
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    users?: UserUpdateManyWithoutLevelSessionNestedInput
  }

  export type AcademicSessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    startsOn?: DateTimeFieldUpdateOperationsInput | Date | string
    endsOn?: DateTimeFieldUpdateOperationsInput | Date | string
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
    users?: UserUncheckedUpdateManyWithoutLevelSessionNestedInput
  }

  export type AcademicSessionCreateManyInput = {
    id?: string
    label: string
    startsOn: Date | string
    endsOn: Date | string
    isCurrent?: boolean
  }

  export type AcademicSessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    startsOn?: DateTimeFieldUpdateOperationsInput | Date | string
    endsOn?: DateTimeFieldUpdateOperationsInput | Date | string
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
  }

  export type AcademicSessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    startsOn?: DateTimeFieldUpdateOperationsInput | Date | string
    endsOn?: DateTimeFieldUpdateOperationsInput | Date | string
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
  }

  export type UserCreateInput = {
    clerkId: string
    email: string
    username: string
    university?: string | null
    department: string
    level: $Enums.AcademicLevel
    levelConfirmedAt?: Date | string | null
    dateOfBirth: Date | string
    ageCategory: $Enums.AgeCategory
    guardianRequired?: boolean
    planTier?: string | null
    generationsUsed?: number
    isWaitlisted?: boolean
    createdAt?: Date | string | null
    levelSession?: AcademicSessionCreateNestedOneWithoutUsersInput
    generations?: GenerationCreateNestedManyWithoutUserInput
    consents?: ConsentRecordCreateNestedManyWithoutUserInput
    guardian?: GuardianConsentCreateNestedOneWithoutUserInput
    sources?: SourceCreateNestedManyWithoutOwnerInput
    conversations?: ConversationCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    clerkId: string
    email: string
    username: string
    university?: string | null
    department: string
    level: $Enums.AcademicLevel
    levelSessionId?: string | null
    levelConfirmedAt?: Date | string | null
    dateOfBirth: Date | string
    ageCategory: $Enums.AgeCategory
    guardianRequired?: boolean
    planTier?: string | null
    generationsUsed?: number
    isWaitlisted?: boolean
    createdAt?: Date | string | null
    generations?: GenerationUncheckedCreateNestedManyWithoutUserInput
    consents?: ConsentRecordUncheckedCreateNestedManyWithoutUserInput
    guardian?: GuardianConsentUncheckedCreateNestedOneWithoutUserInput
    sources?: SourceUncheckedCreateNestedManyWithoutOwnerInput
    conversations?: ConversationUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    clerkId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    university?: NullableStringFieldUpdateOperationsInput | string | null
    department?: StringFieldUpdateOperationsInput | string
    level?: EnumAcademicLevelFieldUpdateOperationsInput | $Enums.AcademicLevel
    levelConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    ageCategory?: EnumAgeCategoryFieldUpdateOperationsInput | $Enums.AgeCategory
    guardianRequired?: BoolFieldUpdateOperationsInput | boolean
    planTier?: NullableStringFieldUpdateOperationsInput | string | null
    generationsUsed?: IntFieldUpdateOperationsInput | number
    isWaitlisted?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    levelSession?: AcademicSessionUpdateOneWithoutUsersNestedInput
    generations?: GenerationUpdateManyWithoutUserNestedInput
    consents?: ConsentRecordUpdateManyWithoutUserNestedInput
    guardian?: GuardianConsentUpdateOneWithoutUserNestedInput
    sources?: SourceUpdateManyWithoutOwnerNestedInput
    conversations?: ConversationUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    clerkId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    university?: NullableStringFieldUpdateOperationsInput | string | null
    department?: StringFieldUpdateOperationsInput | string
    level?: EnumAcademicLevelFieldUpdateOperationsInput | $Enums.AcademicLevel
    levelSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    levelConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    ageCategory?: EnumAgeCategoryFieldUpdateOperationsInput | $Enums.AgeCategory
    guardianRequired?: BoolFieldUpdateOperationsInput | boolean
    planTier?: NullableStringFieldUpdateOperationsInput | string | null
    generationsUsed?: IntFieldUpdateOperationsInput | number
    isWaitlisted?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    generations?: GenerationUncheckedUpdateManyWithoutUserNestedInput
    consents?: ConsentRecordUncheckedUpdateManyWithoutUserNestedInput
    guardian?: GuardianConsentUncheckedUpdateOneWithoutUserNestedInput
    sources?: SourceUncheckedUpdateManyWithoutOwnerNestedInput
    conversations?: ConversationUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    clerkId: string
    email: string
    username: string
    university?: string | null
    department: string
    level: $Enums.AcademicLevel
    levelSessionId?: string | null
    levelConfirmedAt?: Date | string | null
    dateOfBirth: Date | string
    ageCategory: $Enums.AgeCategory
    guardianRequired?: boolean
    planTier?: string | null
    generationsUsed?: number
    isWaitlisted?: boolean
    createdAt?: Date | string | null
  }

  export type UserUpdateManyMutationInput = {
    clerkId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    university?: NullableStringFieldUpdateOperationsInput | string | null
    department?: StringFieldUpdateOperationsInput | string
    level?: EnumAcademicLevelFieldUpdateOperationsInput | $Enums.AcademicLevel
    levelConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    ageCategory?: EnumAgeCategoryFieldUpdateOperationsInput | $Enums.AgeCategory
    guardianRequired?: BoolFieldUpdateOperationsInput | boolean
    planTier?: NullableStringFieldUpdateOperationsInput | string | null
    generationsUsed?: IntFieldUpdateOperationsInput | number
    isWaitlisted?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserUncheckedUpdateManyInput = {
    clerkId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    university?: NullableStringFieldUpdateOperationsInput | string | null
    department?: StringFieldUpdateOperationsInput | string
    level?: EnumAcademicLevelFieldUpdateOperationsInput | $Enums.AcademicLevel
    levelSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    levelConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    ageCategory?: EnumAgeCategoryFieldUpdateOperationsInput | $Enums.AgeCategory
    guardianRequired?: BoolFieldUpdateOperationsInput | boolean
    planTier?: NullableStringFieldUpdateOperationsInput | string | null
    generationsUsed?: IntFieldUpdateOperationsInput | number
    isWaitlisted?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type GuardianConsentCreateInput = {
    id?: string
    guardianEmail: string
    status?: $Enums.GuardianStatus
    tokenHash: string
    requestedAt?: Date | string
    respondedAt?: Date | string | null
    user: UserCreateNestedOneWithoutGuardianInput
  }

  export type GuardianConsentUncheckedCreateInput = {
    id?: string
    userId: string
    guardianEmail: string
    status?: $Enums.GuardianStatus
    tokenHash: string
    requestedAt?: Date | string
    respondedAt?: Date | string | null
  }

  export type GuardianConsentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    guardianEmail?: StringFieldUpdateOperationsInput | string
    status?: EnumGuardianStatusFieldUpdateOperationsInput | $Enums.GuardianStatus
    tokenHash?: StringFieldUpdateOperationsInput | string
    requestedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    respondedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    user?: UserUpdateOneRequiredWithoutGuardianNestedInput
  }

  export type GuardianConsentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    guardianEmail?: StringFieldUpdateOperationsInput | string
    status?: EnumGuardianStatusFieldUpdateOperationsInput | $Enums.GuardianStatus
    tokenHash?: StringFieldUpdateOperationsInput | string
    requestedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    respondedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type GuardianConsentCreateManyInput = {
    id?: string
    userId: string
    guardianEmail: string
    status?: $Enums.GuardianStatus
    tokenHash: string
    requestedAt?: Date | string
    respondedAt?: Date | string | null
  }

  export type GuardianConsentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    guardianEmail?: StringFieldUpdateOperationsInput | string
    status?: EnumGuardianStatusFieldUpdateOperationsInput | $Enums.GuardianStatus
    tokenHash?: StringFieldUpdateOperationsInput | string
    requestedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    respondedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type GuardianConsentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    guardianEmail?: StringFieldUpdateOperationsInput | string
    status?: EnumGuardianStatusFieldUpdateOperationsInput | $Enums.GuardianStatus
    tokenHash?: StringFieldUpdateOperationsInput | string
    requestedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    respondedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ConsentRecordCreateInput = {
    id?: string
    anonymousId?: string | null
    document: $Enums.ConsentDocument
    version: string
    accepted: boolean
    acceptedAt?: Date | string
    ipHash?: string | null
    userAgent?: string | null
    user?: UserCreateNestedOneWithoutConsentsInput
  }

  export type ConsentRecordUncheckedCreateInput = {
    id?: string
    userId?: string | null
    anonymousId?: string | null
    document: $Enums.ConsentDocument
    version: string
    accepted: boolean
    acceptedAt?: Date | string
    ipHash?: string | null
    userAgent?: string | null
  }

  export type ConsentRecordUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    anonymousId?: NullableStringFieldUpdateOperationsInput | string | null
    document?: EnumConsentDocumentFieldUpdateOperationsInput | $Enums.ConsentDocument
    version?: StringFieldUpdateOperationsInput | string
    accepted?: BoolFieldUpdateOperationsInput | boolean
    acceptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipHash?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    user?: UserUpdateOneWithoutConsentsNestedInput
  }

  export type ConsentRecordUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    anonymousId?: NullableStringFieldUpdateOperationsInput | string | null
    document?: EnumConsentDocumentFieldUpdateOperationsInput | $Enums.ConsentDocument
    version?: StringFieldUpdateOperationsInput | string
    accepted?: BoolFieldUpdateOperationsInput | boolean
    acceptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipHash?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ConsentRecordCreateManyInput = {
    id?: string
    userId?: string | null
    anonymousId?: string | null
    document: $Enums.ConsentDocument
    version: string
    accepted: boolean
    acceptedAt?: Date | string
    ipHash?: string | null
    userAgent?: string | null
  }

  export type ConsentRecordUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    anonymousId?: NullableStringFieldUpdateOperationsInput | string | null
    document?: EnumConsentDocumentFieldUpdateOperationsInput | $Enums.ConsentDocument
    version?: StringFieldUpdateOperationsInput | string
    accepted?: BoolFieldUpdateOperationsInput | boolean
    acceptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipHash?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ConsentRecordUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    anonymousId?: NullableStringFieldUpdateOperationsInput | string | null
    document?: EnumConsentDocumentFieldUpdateOperationsInput | $Enums.ConsentDocument
    version?: StringFieldUpdateOperationsInput | string
    accepted?: BoolFieldUpdateOperationsInput | boolean
    acceptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipHash?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type GenerationCreateInput = {
    id?: string
    title?: string | null
    prompt: string
    intent: string
    relateToDepartment?: boolean | null
    formatting: JsonNullValueInput | InputJsonValue
    refinementCount?: number | null
    maxRefinements?: number | null
    isCurrent?: boolean | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    generatedContent: string
    status?: $Enums.Status
    modelId?: string | null
    evidenceState?: string | null
    inputTokens?: number | null
    outputTokens?: number | null
    costUsd?: Decimal | DecimalJsLike | number | string | null
    user?: UserCreateNestedOneWithoutGenerationsInput
    provenance?: ResponseProvenanceCreateNestedManyWithoutGenerationInput
  }

  export type GenerationUncheckedCreateInput = {
    id?: string
    studentId?: string | null
    title?: string | null
    prompt: string
    intent: string
    relateToDepartment?: boolean | null
    formatting: JsonNullValueInput | InputJsonValue
    refinementCount?: number | null
    maxRefinements?: number | null
    isCurrent?: boolean | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    generatedContent: string
    status?: $Enums.Status
    modelId?: string | null
    evidenceState?: string | null
    inputTokens?: number | null
    outputTokens?: number | null
    costUsd?: Decimal | DecimalJsLike | number | string | null
    provenance?: ResponseProvenanceUncheckedCreateNestedManyWithoutGenerationInput
  }

  export type GenerationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    prompt?: StringFieldUpdateOperationsInput | string
    intent?: StringFieldUpdateOperationsInput | string
    relateToDepartment?: NullableBoolFieldUpdateOperationsInput | boolean | null
    formatting?: JsonNullValueInput | InputJsonValue
    refinementCount?: NullableIntFieldUpdateOperationsInput | number | null
    maxRefinements?: NullableIntFieldUpdateOperationsInput | number | null
    isCurrent?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    generatedContent?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    user?: UserUpdateOneWithoutGenerationsNestedInput
    provenance?: ResponseProvenanceUpdateManyWithoutGenerationNestedInput
  }

  export type GenerationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    studentId?: NullableStringFieldUpdateOperationsInput | string | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    prompt?: StringFieldUpdateOperationsInput | string
    intent?: StringFieldUpdateOperationsInput | string
    relateToDepartment?: NullableBoolFieldUpdateOperationsInput | boolean | null
    formatting?: JsonNullValueInput | InputJsonValue
    refinementCount?: NullableIntFieldUpdateOperationsInput | number | null
    maxRefinements?: NullableIntFieldUpdateOperationsInput | number | null
    isCurrent?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    generatedContent?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    provenance?: ResponseProvenanceUncheckedUpdateManyWithoutGenerationNestedInput
  }

  export type GenerationCreateManyInput = {
    id?: string
    studentId?: string | null
    title?: string | null
    prompt: string
    intent: string
    relateToDepartment?: boolean | null
    formatting: JsonNullValueInput | InputJsonValue
    refinementCount?: number | null
    maxRefinements?: number | null
    isCurrent?: boolean | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    generatedContent: string
    status?: $Enums.Status
    modelId?: string | null
    evidenceState?: string | null
    inputTokens?: number | null
    outputTokens?: number | null
    costUsd?: Decimal | DecimalJsLike | number | string | null
  }

  export type GenerationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    prompt?: StringFieldUpdateOperationsInput | string
    intent?: StringFieldUpdateOperationsInput | string
    relateToDepartment?: NullableBoolFieldUpdateOperationsInput | boolean | null
    formatting?: JsonNullValueInput | InputJsonValue
    refinementCount?: NullableIntFieldUpdateOperationsInput | number | null
    maxRefinements?: NullableIntFieldUpdateOperationsInput | number | null
    isCurrent?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    generatedContent?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type GenerationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    studentId?: NullableStringFieldUpdateOperationsInput | string | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    prompt?: StringFieldUpdateOperationsInput | string
    intent?: StringFieldUpdateOperationsInput | string
    relateToDepartment?: NullableBoolFieldUpdateOperationsInput | boolean | null
    formatting?: JsonNullValueInput | InputJsonValue
    refinementCount?: NullableIntFieldUpdateOperationsInput | number | null
    maxRefinements?: NullableIntFieldUpdateOperationsInput | number | null
    isCurrent?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    generatedContent?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type SourceCreateInput = {
    id?: string
    title: string
    origin: $Enums.SourceOrigin
    authorityClass?: $Enums.AuthorityClass
    reviewStatus?: $Enums.ReviewStatus
    reviewedBy?: string | null
    reviewedAt?: Date | string | null
    courseCode?: string | null
    instructorName?: string | null
    lectureTitle?: string | null
    weekNumber?: number | null
    academicSession?: string | null
    r2Key: string
    checksum: string
    version?: number
    supersededById?: string | null
    indexedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    owner?: UserCreateNestedOneWithoutSourcesInput
    provenance?: ResponseProvenanceCreateNestedManyWithoutSourceInput
  }

  export type SourceUncheckedCreateInput = {
    id?: string
    ownerId?: string | null
    title: string
    origin: $Enums.SourceOrigin
    authorityClass?: $Enums.AuthorityClass
    reviewStatus?: $Enums.ReviewStatus
    reviewedBy?: string | null
    reviewedAt?: Date | string | null
    courseCode?: string | null
    instructorName?: string | null
    lectureTitle?: string | null
    weekNumber?: number | null
    academicSession?: string | null
    r2Key: string
    checksum: string
    version?: number
    supersededById?: string | null
    indexedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    provenance?: ResponseProvenanceUncheckedCreateNestedManyWithoutSourceInput
  }

  export type SourceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    origin?: EnumSourceOriginFieldUpdateOperationsInput | $Enums.SourceOrigin
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    reviewStatus?: EnumReviewStatusFieldUpdateOperationsInput | $Enums.ReviewStatus
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    instructorName?: NullableStringFieldUpdateOperationsInput | string | null
    lectureTitle?: NullableStringFieldUpdateOperationsInput | string | null
    weekNumber?: NullableIntFieldUpdateOperationsInput | number | null
    academicSession?: NullableStringFieldUpdateOperationsInput | string | null
    r2Key?: StringFieldUpdateOperationsInput | string
    checksum?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    supersededById?: NullableStringFieldUpdateOperationsInput | string | null
    indexedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    owner?: UserUpdateOneWithoutSourcesNestedInput
    provenance?: ResponseProvenanceUpdateManyWithoutSourceNestedInput
  }

  export type SourceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerId?: NullableStringFieldUpdateOperationsInput | string | null
    title?: StringFieldUpdateOperationsInput | string
    origin?: EnumSourceOriginFieldUpdateOperationsInput | $Enums.SourceOrigin
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    reviewStatus?: EnumReviewStatusFieldUpdateOperationsInput | $Enums.ReviewStatus
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    instructorName?: NullableStringFieldUpdateOperationsInput | string | null
    lectureTitle?: NullableStringFieldUpdateOperationsInput | string | null
    weekNumber?: NullableIntFieldUpdateOperationsInput | number | null
    academicSession?: NullableStringFieldUpdateOperationsInput | string | null
    r2Key?: StringFieldUpdateOperationsInput | string
    checksum?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    supersededById?: NullableStringFieldUpdateOperationsInput | string | null
    indexedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    provenance?: ResponseProvenanceUncheckedUpdateManyWithoutSourceNestedInput
  }

  export type SourceCreateManyInput = {
    id?: string
    ownerId?: string | null
    title: string
    origin: $Enums.SourceOrigin
    authorityClass?: $Enums.AuthorityClass
    reviewStatus?: $Enums.ReviewStatus
    reviewedBy?: string | null
    reviewedAt?: Date | string | null
    courseCode?: string | null
    instructorName?: string | null
    lectureTitle?: string | null
    weekNumber?: number | null
    academicSession?: string | null
    r2Key: string
    checksum: string
    version?: number
    supersededById?: string | null
    indexedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SourceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    origin?: EnumSourceOriginFieldUpdateOperationsInput | $Enums.SourceOrigin
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    reviewStatus?: EnumReviewStatusFieldUpdateOperationsInput | $Enums.ReviewStatus
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    instructorName?: NullableStringFieldUpdateOperationsInput | string | null
    lectureTitle?: NullableStringFieldUpdateOperationsInput | string | null
    weekNumber?: NullableIntFieldUpdateOperationsInput | number | null
    academicSession?: NullableStringFieldUpdateOperationsInput | string | null
    r2Key?: StringFieldUpdateOperationsInput | string
    checksum?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    supersededById?: NullableStringFieldUpdateOperationsInput | string | null
    indexedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SourceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerId?: NullableStringFieldUpdateOperationsInput | string | null
    title?: StringFieldUpdateOperationsInput | string
    origin?: EnumSourceOriginFieldUpdateOperationsInput | $Enums.SourceOrigin
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    reviewStatus?: EnumReviewStatusFieldUpdateOperationsInput | $Enums.ReviewStatus
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    instructorName?: NullableStringFieldUpdateOperationsInput | string | null
    lectureTitle?: NullableStringFieldUpdateOperationsInput | string | null
    weekNumber?: NullableIntFieldUpdateOperationsInput | number | null
    academicSession?: NullableStringFieldUpdateOperationsInput | string | null
    r2Key?: StringFieldUpdateOperationsInput | string
    checksum?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    supersededById?: NullableStringFieldUpdateOperationsInput | string | null
    indexedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResponseProvenanceCreateInput = {
    id?: string
    sectionPath?: string | null
    claim: string
    authorityClass: $Enums.AuthorityClass
    chunkRef?: string | null
    supportingQuote?: string | null
    verification?: $Enums.VerificationStatus
    overlapScore?: number | null
    conflictGroupId?: string | null
    userVisibleLabel: string
    createdAt?: Date | string
    generation: GenerationCreateNestedOneWithoutProvenanceInput
    source?: SourceCreateNestedOneWithoutProvenanceInput
    message?: MessageCreateNestedOneWithoutProvenanceInput
  }

  export type ResponseProvenanceUncheckedCreateInput = {
    id?: string
    generationId: string
    sectionPath?: string | null
    claim: string
    authorityClass: $Enums.AuthorityClass
    sourceId?: string | null
    chunkRef?: string | null
    supportingQuote?: string | null
    verification?: $Enums.VerificationStatus
    overlapScore?: number | null
    conflictGroupId?: string | null
    userVisibleLabel: string
    createdAt?: Date | string
    messageId?: string | null
  }

  export type ResponseProvenanceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sectionPath?: NullableStringFieldUpdateOperationsInput | string | null
    claim?: StringFieldUpdateOperationsInput | string
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    chunkRef?: NullableStringFieldUpdateOperationsInput | string | null
    supportingQuote?: NullableStringFieldUpdateOperationsInput | string | null
    verification?: EnumVerificationStatusFieldUpdateOperationsInput | $Enums.VerificationStatus
    overlapScore?: NullableFloatFieldUpdateOperationsInput | number | null
    conflictGroupId?: NullableStringFieldUpdateOperationsInput | string | null
    userVisibleLabel?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generation?: GenerationUpdateOneRequiredWithoutProvenanceNestedInput
    source?: SourceUpdateOneWithoutProvenanceNestedInput
    message?: MessageUpdateOneWithoutProvenanceNestedInput
  }

  export type ResponseProvenanceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    generationId?: StringFieldUpdateOperationsInput | string
    sectionPath?: NullableStringFieldUpdateOperationsInput | string | null
    claim?: StringFieldUpdateOperationsInput | string
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    sourceId?: NullableStringFieldUpdateOperationsInput | string | null
    chunkRef?: NullableStringFieldUpdateOperationsInput | string | null
    supportingQuote?: NullableStringFieldUpdateOperationsInput | string | null
    verification?: EnumVerificationStatusFieldUpdateOperationsInput | $Enums.VerificationStatus
    overlapScore?: NullableFloatFieldUpdateOperationsInput | number | null
    conflictGroupId?: NullableStringFieldUpdateOperationsInput | string | null
    userVisibleLabel?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ResponseProvenanceCreateManyInput = {
    id?: string
    generationId: string
    sectionPath?: string | null
    claim: string
    authorityClass: $Enums.AuthorityClass
    sourceId?: string | null
    chunkRef?: string | null
    supportingQuote?: string | null
    verification?: $Enums.VerificationStatus
    overlapScore?: number | null
    conflictGroupId?: string | null
    userVisibleLabel: string
    createdAt?: Date | string
    messageId?: string | null
  }

  export type ResponseProvenanceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    sectionPath?: NullableStringFieldUpdateOperationsInput | string | null
    claim?: StringFieldUpdateOperationsInput | string
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    chunkRef?: NullableStringFieldUpdateOperationsInput | string | null
    supportingQuote?: NullableStringFieldUpdateOperationsInput | string | null
    verification?: EnumVerificationStatusFieldUpdateOperationsInput | $Enums.VerificationStatus
    overlapScore?: NullableFloatFieldUpdateOperationsInput | number | null
    conflictGroupId?: NullableStringFieldUpdateOperationsInput | string | null
    userVisibleLabel?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResponseProvenanceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    generationId?: StringFieldUpdateOperationsInput | string
    sectionPath?: NullableStringFieldUpdateOperationsInput | string | null
    claim?: StringFieldUpdateOperationsInput | string
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    sourceId?: NullableStringFieldUpdateOperationsInput | string | null
    chunkRef?: NullableStringFieldUpdateOperationsInput | string | null
    supportingQuote?: NullableStringFieldUpdateOperationsInput | string | null
    verification?: EnumVerificationStatusFieldUpdateOperationsInput | $Enums.VerificationStatus
    overlapScore?: NullableFloatFieldUpdateOperationsInput | number | null
    conflictGroupId?: NullableStringFieldUpdateOperationsInput | string | null
    userVisibleLabel?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DemandSignalCreateInput = {
    id?: string
    userId?: string | null
    reason: string
    createdAt?: Date | string
  }

  export type DemandSignalUncheckedCreateInput = {
    id?: string
    userId?: string | null
    reason: string
    createdAt?: Date | string
  }

  export type DemandSignalUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    reason?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DemandSignalUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    reason?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DemandSignalCreateManyInput = {
    id?: string
    userId?: string | null
    reason: string
    createdAt?: Date | string
  }

  export type DemandSignalUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    reason?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DemandSignalUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    reason?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaitlistCreateInput = {
    id?: string
    email: string
    isClaimed?: boolean | null
    createdAt?: Date | string | null
  }

  export type WaitlistUncheckedCreateInput = {
    id?: string
    email: string
    isClaimed?: boolean | null
    createdAt?: Date | string | null
  }

  export type WaitlistUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    isClaimed?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type WaitlistUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    isClaimed?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type WaitlistCreateManyInput = {
    id?: string
    email: string
    isClaimed?: boolean | null
    createdAt?: Date | string | null
  }

  export type WaitlistUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    isClaimed?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type WaitlistUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    isClaimed?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PDFTemplateCreateInput = {
    id?: string
    name: string
    description?: string | null
    config: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PDFTemplateUncheckedCreateInput = {
    id?: string
    name: string
    description?: string | null
    config: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PDFTemplateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    config?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PDFTemplateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    config?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PDFTemplateCreateManyInput = {
    id?: string
    name: string
    description?: string | null
    config: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PDFTemplateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    config?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PDFTemplateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    config?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ConversationCreateInput = {
    id?: string
    title?: string | null
    courseCode?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutConversationsInput
    messages?: MessageCreateNestedManyWithoutConversationInput
  }

  export type ConversationUncheckedCreateInput = {
    id?: string
    userId: string
    title?: string | null
    courseCode?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    messages?: MessageUncheckedCreateNestedManyWithoutConversationInput
  }

  export type ConversationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutConversationsNestedInput
    messages?: MessageUpdateManyWithoutConversationNestedInput
  }

  export type ConversationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: MessageUncheckedUpdateManyWithoutConversationNestedInput
  }

  export type ConversationCreateManyInput = {
    id?: string
    userId: string
    title?: string | null
    courseCode?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ConversationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ConversationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MessageCreateInput = {
    id?: string
    role: string
    content: string
    status?: $Enums.Status
    evidenceState?: string | null
    modelId?: string | null
    inputTokens?: number | null
    outputTokens?: number | null
    costUsd?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    conversation: ConversationCreateNestedOneWithoutMessagesInput
    provenance?: ResponseProvenanceCreateNestedManyWithoutMessageInput
  }

  export type MessageUncheckedCreateInput = {
    id?: string
    conversationId: string
    role: string
    content: string
    status?: $Enums.Status
    evidenceState?: string | null
    modelId?: string | null
    inputTokens?: number | null
    outputTokens?: number | null
    costUsd?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    provenance?: ResponseProvenanceUncheckedCreateNestedManyWithoutMessageInput
  }

  export type MessageUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    conversation?: ConversationUpdateOneRequiredWithoutMessagesNestedInput
    provenance?: ResponseProvenanceUpdateManyWithoutMessageNestedInput
  }

  export type MessageUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    conversationId?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    provenance?: ResponseProvenanceUncheckedUpdateManyWithoutMessageNestedInput
  }

  export type MessageCreateManyInput = {
    id?: string
    conversationId: string
    role: string
    content: string
    status?: $Enums.Status
    evidenceState?: string | null
    modelId?: string | null
    inputTokens?: number | null
    outputTokens?: number | null
    costUsd?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
  }

  export type MessageUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MessageUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    conversationId?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type UserListRelationFilter = {
    every?: UserWhereInput
    some?: UserWhereInput
    none?: UserWhereInput
  }

  export type UserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AcademicSessionCountOrderByAggregateInput = {
    id?: SortOrder
    label?: SortOrder
    startsOn?: SortOrder
    endsOn?: SortOrder
    isCurrent?: SortOrder
  }

  export type AcademicSessionMaxOrderByAggregateInput = {
    id?: SortOrder
    label?: SortOrder
    startsOn?: SortOrder
    endsOn?: SortOrder
    isCurrent?: SortOrder
  }

  export type AcademicSessionMinOrderByAggregateInput = {
    id?: SortOrder
    label?: SortOrder
    startsOn?: SortOrder
    endsOn?: SortOrder
    isCurrent?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumAcademicLevelFilter<$PrismaModel = never> = {
    equals?: $Enums.AcademicLevel | EnumAcademicLevelFieldRefInput<$PrismaModel>
    in?: $Enums.AcademicLevel[] | ListEnumAcademicLevelFieldRefInput<$PrismaModel>
    notIn?: $Enums.AcademicLevel[] | ListEnumAcademicLevelFieldRefInput<$PrismaModel>
    not?: NestedEnumAcademicLevelFilter<$PrismaModel> | $Enums.AcademicLevel
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type EnumAgeCategoryFilter<$PrismaModel = never> = {
    equals?: $Enums.AgeCategory | EnumAgeCategoryFieldRefInput<$PrismaModel>
    in?: $Enums.AgeCategory[] | ListEnumAgeCategoryFieldRefInput<$PrismaModel>
    notIn?: $Enums.AgeCategory[] | ListEnumAgeCategoryFieldRefInput<$PrismaModel>
    not?: NestedEnumAgeCategoryFilter<$PrismaModel> | $Enums.AgeCategory
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type AcademicSessionNullableScalarRelationFilter = {
    is?: AcademicSessionWhereInput | null
    isNot?: AcademicSessionWhereInput | null
  }

  export type GenerationListRelationFilter = {
    every?: GenerationWhereInput
    some?: GenerationWhereInput
    none?: GenerationWhereInput
  }

  export type ConsentRecordListRelationFilter = {
    every?: ConsentRecordWhereInput
    some?: ConsentRecordWhereInput
    none?: ConsentRecordWhereInput
  }

  export type GuardianConsentNullableScalarRelationFilter = {
    is?: GuardianConsentWhereInput | null
    isNot?: GuardianConsentWhereInput | null
  }

  export type SourceListRelationFilter = {
    every?: SourceWhereInput
    some?: SourceWhereInput
    none?: SourceWhereInput
  }

  export type ConversationListRelationFilter = {
    every?: ConversationWhereInput
    some?: ConversationWhereInput
    none?: ConversationWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type GenerationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ConsentRecordOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SourceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ConversationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    clerkId?: SortOrder
    email?: SortOrder
    username?: SortOrder
    university?: SortOrder
    department?: SortOrder
    level?: SortOrder
    levelSessionId?: SortOrder
    levelConfirmedAt?: SortOrder
    dateOfBirth?: SortOrder
    ageCategory?: SortOrder
    guardianRequired?: SortOrder
    planTier?: SortOrder
    generationsUsed?: SortOrder
    isWaitlisted?: SortOrder
    createdAt?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    generationsUsed?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    clerkId?: SortOrder
    email?: SortOrder
    username?: SortOrder
    university?: SortOrder
    department?: SortOrder
    level?: SortOrder
    levelSessionId?: SortOrder
    levelConfirmedAt?: SortOrder
    dateOfBirth?: SortOrder
    ageCategory?: SortOrder
    guardianRequired?: SortOrder
    planTier?: SortOrder
    generationsUsed?: SortOrder
    isWaitlisted?: SortOrder
    createdAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    clerkId?: SortOrder
    email?: SortOrder
    username?: SortOrder
    university?: SortOrder
    department?: SortOrder
    level?: SortOrder
    levelSessionId?: SortOrder
    levelConfirmedAt?: SortOrder
    dateOfBirth?: SortOrder
    ageCategory?: SortOrder
    guardianRequired?: SortOrder
    planTier?: SortOrder
    generationsUsed?: SortOrder
    isWaitlisted?: SortOrder
    createdAt?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    generationsUsed?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumAcademicLevelWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AcademicLevel | EnumAcademicLevelFieldRefInput<$PrismaModel>
    in?: $Enums.AcademicLevel[] | ListEnumAcademicLevelFieldRefInput<$PrismaModel>
    notIn?: $Enums.AcademicLevel[] | ListEnumAcademicLevelFieldRefInput<$PrismaModel>
    not?: NestedEnumAcademicLevelWithAggregatesFilter<$PrismaModel> | $Enums.AcademicLevel
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAcademicLevelFilter<$PrismaModel>
    _max?: NestedEnumAcademicLevelFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type EnumAgeCategoryWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AgeCategory | EnumAgeCategoryFieldRefInput<$PrismaModel>
    in?: $Enums.AgeCategory[] | ListEnumAgeCategoryFieldRefInput<$PrismaModel>
    notIn?: $Enums.AgeCategory[] | ListEnumAgeCategoryFieldRefInput<$PrismaModel>
    not?: NestedEnumAgeCategoryWithAggregatesFilter<$PrismaModel> | $Enums.AgeCategory
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAgeCategoryFilter<$PrismaModel>
    _max?: NestedEnumAgeCategoryFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type EnumGuardianStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.GuardianStatus | EnumGuardianStatusFieldRefInput<$PrismaModel>
    in?: $Enums.GuardianStatus[] | ListEnumGuardianStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.GuardianStatus[] | ListEnumGuardianStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumGuardianStatusFilter<$PrismaModel> | $Enums.GuardianStatus
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type GuardianConsentCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    guardianEmail?: SortOrder
    status?: SortOrder
    tokenHash?: SortOrder
    requestedAt?: SortOrder
    respondedAt?: SortOrder
  }

  export type GuardianConsentMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    guardianEmail?: SortOrder
    status?: SortOrder
    tokenHash?: SortOrder
    requestedAt?: SortOrder
    respondedAt?: SortOrder
  }

  export type GuardianConsentMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    guardianEmail?: SortOrder
    status?: SortOrder
    tokenHash?: SortOrder
    requestedAt?: SortOrder
    respondedAt?: SortOrder
  }

  export type EnumGuardianStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GuardianStatus | EnumGuardianStatusFieldRefInput<$PrismaModel>
    in?: $Enums.GuardianStatus[] | ListEnumGuardianStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.GuardianStatus[] | ListEnumGuardianStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumGuardianStatusWithAggregatesFilter<$PrismaModel> | $Enums.GuardianStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumGuardianStatusFilter<$PrismaModel>
    _max?: NestedEnumGuardianStatusFilter<$PrismaModel>
  }

  export type EnumConsentDocumentFilter<$PrismaModel = never> = {
    equals?: $Enums.ConsentDocument | EnumConsentDocumentFieldRefInput<$PrismaModel>
    in?: $Enums.ConsentDocument[] | ListEnumConsentDocumentFieldRefInput<$PrismaModel>
    notIn?: $Enums.ConsentDocument[] | ListEnumConsentDocumentFieldRefInput<$PrismaModel>
    not?: NestedEnumConsentDocumentFilter<$PrismaModel> | $Enums.ConsentDocument
  }

  export type UserNullableScalarRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type ConsentRecordCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    anonymousId?: SortOrder
    document?: SortOrder
    version?: SortOrder
    accepted?: SortOrder
    acceptedAt?: SortOrder
    ipHash?: SortOrder
    userAgent?: SortOrder
  }

  export type ConsentRecordMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    anonymousId?: SortOrder
    document?: SortOrder
    version?: SortOrder
    accepted?: SortOrder
    acceptedAt?: SortOrder
    ipHash?: SortOrder
    userAgent?: SortOrder
  }

  export type ConsentRecordMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    anonymousId?: SortOrder
    document?: SortOrder
    version?: SortOrder
    accepted?: SortOrder
    acceptedAt?: SortOrder
    ipHash?: SortOrder
    userAgent?: SortOrder
  }

  export type EnumConsentDocumentWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ConsentDocument | EnumConsentDocumentFieldRefInput<$PrismaModel>
    in?: $Enums.ConsentDocument[] | ListEnumConsentDocumentFieldRefInput<$PrismaModel>
    notIn?: $Enums.ConsentDocument[] | ListEnumConsentDocumentFieldRefInput<$PrismaModel>
    not?: NestedEnumConsentDocumentWithAggregatesFilter<$PrismaModel> | $Enums.ConsentDocument
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumConsentDocumentFilter<$PrismaModel>
    _max?: NestedEnumConsentDocumentFilter<$PrismaModel>
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type BoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type EnumStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.Status | EnumStatusFieldRefInput<$PrismaModel>
    in?: $Enums.Status[] | ListEnumStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.Status[] | ListEnumStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusFilter<$PrismaModel> | $Enums.Status
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type ResponseProvenanceListRelationFilter = {
    every?: ResponseProvenanceWhereInput
    some?: ResponseProvenanceWhereInput
    none?: ResponseProvenanceWhereInput
  }

  export type ResponseProvenanceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type GenerationCountOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    title?: SortOrder
    prompt?: SortOrder
    intent?: SortOrder
    relateToDepartment?: SortOrder
    formatting?: SortOrder
    refinementCount?: SortOrder
    maxRefinements?: SortOrder
    isCurrent?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    generatedContent?: SortOrder
    status?: SortOrder
    modelId?: SortOrder
    evidenceState?: SortOrder
    inputTokens?: SortOrder
    outputTokens?: SortOrder
    costUsd?: SortOrder
  }

  export type GenerationAvgOrderByAggregateInput = {
    refinementCount?: SortOrder
    maxRefinements?: SortOrder
    inputTokens?: SortOrder
    outputTokens?: SortOrder
    costUsd?: SortOrder
  }

  export type GenerationMaxOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    title?: SortOrder
    prompt?: SortOrder
    intent?: SortOrder
    relateToDepartment?: SortOrder
    refinementCount?: SortOrder
    maxRefinements?: SortOrder
    isCurrent?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    generatedContent?: SortOrder
    status?: SortOrder
    modelId?: SortOrder
    evidenceState?: SortOrder
    inputTokens?: SortOrder
    outputTokens?: SortOrder
    costUsd?: SortOrder
  }

  export type GenerationMinOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    title?: SortOrder
    prompt?: SortOrder
    intent?: SortOrder
    relateToDepartment?: SortOrder
    refinementCount?: SortOrder
    maxRefinements?: SortOrder
    isCurrent?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    generatedContent?: SortOrder
    status?: SortOrder
    modelId?: SortOrder
    evidenceState?: SortOrder
    inputTokens?: SortOrder
    outputTokens?: SortOrder
    costUsd?: SortOrder
  }

  export type GenerationSumOrderByAggregateInput = {
    refinementCount?: SortOrder
    maxRefinements?: SortOrder
    inputTokens?: SortOrder
    outputTokens?: SortOrder
    costUsd?: SortOrder
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type BoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type EnumStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Status | EnumStatusFieldRefInput<$PrismaModel>
    in?: $Enums.Status[] | ListEnumStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.Status[] | ListEnumStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusWithAggregatesFilter<$PrismaModel> | $Enums.Status
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusFilter<$PrismaModel>
    _max?: NestedEnumStatusFilter<$PrismaModel>
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type EnumSourceOriginFilter<$PrismaModel = never> = {
    equals?: $Enums.SourceOrigin | EnumSourceOriginFieldRefInput<$PrismaModel>
    in?: $Enums.SourceOrigin[] | ListEnumSourceOriginFieldRefInput<$PrismaModel>
    notIn?: $Enums.SourceOrigin[] | ListEnumSourceOriginFieldRefInput<$PrismaModel>
    not?: NestedEnumSourceOriginFilter<$PrismaModel> | $Enums.SourceOrigin
  }

  export type EnumAuthorityClassFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthorityClass | EnumAuthorityClassFieldRefInput<$PrismaModel>
    in?: $Enums.AuthorityClass[] | ListEnumAuthorityClassFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuthorityClass[] | ListEnumAuthorityClassFieldRefInput<$PrismaModel>
    not?: NestedEnumAuthorityClassFilter<$PrismaModel> | $Enums.AuthorityClass
  }

  export type EnumReviewStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ReviewStatus | EnumReviewStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReviewStatus[] | ListEnumReviewStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReviewStatus[] | ListEnumReviewStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReviewStatusFilter<$PrismaModel> | $Enums.ReviewStatus
  }

  export type SourceOwnerIdChecksumCompoundUniqueInput = {
    ownerId: string
    checksum: string
  }

  export type SourceCountOrderByAggregateInput = {
    id?: SortOrder
    ownerId?: SortOrder
    title?: SortOrder
    origin?: SortOrder
    authorityClass?: SortOrder
    reviewStatus?: SortOrder
    reviewedBy?: SortOrder
    reviewedAt?: SortOrder
    courseCode?: SortOrder
    instructorName?: SortOrder
    lectureTitle?: SortOrder
    weekNumber?: SortOrder
    academicSession?: SortOrder
    r2Key?: SortOrder
    checksum?: SortOrder
    version?: SortOrder
    supersededById?: SortOrder
    indexedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SourceAvgOrderByAggregateInput = {
    weekNumber?: SortOrder
    version?: SortOrder
  }

  export type SourceMaxOrderByAggregateInput = {
    id?: SortOrder
    ownerId?: SortOrder
    title?: SortOrder
    origin?: SortOrder
    authorityClass?: SortOrder
    reviewStatus?: SortOrder
    reviewedBy?: SortOrder
    reviewedAt?: SortOrder
    courseCode?: SortOrder
    instructorName?: SortOrder
    lectureTitle?: SortOrder
    weekNumber?: SortOrder
    academicSession?: SortOrder
    r2Key?: SortOrder
    checksum?: SortOrder
    version?: SortOrder
    supersededById?: SortOrder
    indexedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SourceMinOrderByAggregateInput = {
    id?: SortOrder
    ownerId?: SortOrder
    title?: SortOrder
    origin?: SortOrder
    authorityClass?: SortOrder
    reviewStatus?: SortOrder
    reviewedBy?: SortOrder
    reviewedAt?: SortOrder
    courseCode?: SortOrder
    instructorName?: SortOrder
    lectureTitle?: SortOrder
    weekNumber?: SortOrder
    academicSession?: SortOrder
    r2Key?: SortOrder
    checksum?: SortOrder
    version?: SortOrder
    supersededById?: SortOrder
    indexedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SourceSumOrderByAggregateInput = {
    weekNumber?: SortOrder
    version?: SortOrder
  }

  export type EnumSourceOriginWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SourceOrigin | EnumSourceOriginFieldRefInput<$PrismaModel>
    in?: $Enums.SourceOrigin[] | ListEnumSourceOriginFieldRefInput<$PrismaModel>
    notIn?: $Enums.SourceOrigin[] | ListEnumSourceOriginFieldRefInput<$PrismaModel>
    not?: NestedEnumSourceOriginWithAggregatesFilter<$PrismaModel> | $Enums.SourceOrigin
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSourceOriginFilter<$PrismaModel>
    _max?: NestedEnumSourceOriginFilter<$PrismaModel>
  }

  export type EnumAuthorityClassWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthorityClass | EnumAuthorityClassFieldRefInput<$PrismaModel>
    in?: $Enums.AuthorityClass[] | ListEnumAuthorityClassFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuthorityClass[] | ListEnumAuthorityClassFieldRefInput<$PrismaModel>
    not?: NestedEnumAuthorityClassWithAggregatesFilter<$PrismaModel> | $Enums.AuthorityClass
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAuthorityClassFilter<$PrismaModel>
    _max?: NestedEnumAuthorityClassFilter<$PrismaModel>
  }

  export type EnumReviewStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReviewStatus | EnumReviewStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReviewStatus[] | ListEnumReviewStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReviewStatus[] | ListEnumReviewStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReviewStatusWithAggregatesFilter<$PrismaModel> | $Enums.ReviewStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReviewStatusFilter<$PrismaModel>
    _max?: NestedEnumReviewStatusFilter<$PrismaModel>
  }

  export type EnumVerificationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.VerificationStatus | EnumVerificationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.VerificationStatus[] | ListEnumVerificationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.VerificationStatus[] | ListEnumVerificationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumVerificationStatusFilter<$PrismaModel> | $Enums.VerificationStatus
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type GenerationScalarRelationFilter = {
    is?: GenerationWhereInput
    isNot?: GenerationWhereInput
  }

  export type SourceNullableScalarRelationFilter = {
    is?: SourceWhereInput | null
    isNot?: SourceWhereInput | null
  }

  export type MessageNullableScalarRelationFilter = {
    is?: MessageWhereInput | null
    isNot?: MessageWhereInput | null
  }

  export type ResponseProvenanceCountOrderByAggregateInput = {
    id?: SortOrder
    generationId?: SortOrder
    sectionPath?: SortOrder
    claim?: SortOrder
    authorityClass?: SortOrder
    sourceId?: SortOrder
    chunkRef?: SortOrder
    supportingQuote?: SortOrder
    verification?: SortOrder
    overlapScore?: SortOrder
    conflictGroupId?: SortOrder
    userVisibleLabel?: SortOrder
    createdAt?: SortOrder
    messageId?: SortOrder
  }

  export type ResponseProvenanceAvgOrderByAggregateInput = {
    overlapScore?: SortOrder
  }

  export type ResponseProvenanceMaxOrderByAggregateInput = {
    id?: SortOrder
    generationId?: SortOrder
    sectionPath?: SortOrder
    claim?: SortOrder
    authorityClass?: SortOrder
    sourceId?: SortOrder
    chunkRef?: SortOrder
    supportingQuote?: SortOrder
    verification?: SortOrder
    overlapScore?: SortOrder
    conflictGroupId?: SortOrder
    userVisibleLabel?: SortOrder
    createdAt?: SortOrder
    messageId?: SortOrder
  }

  export type ResponseProvenanceMinOrderByAggregateInput = {
    id?: SortOrder
    generationId?: SortOrder
    sectionPath?: SortOrder
    claim?: SortOrder
    authorityClass?: SortOrder
    sourceId?: SortOrder
    chunkRef?: SortOrder
    supportingQuote?: SortOrder
    verification?: SortOrder
    overlapScore?: SortOrder
    conflictGroupId?: SortOrder
    userVisibleLabel?: SortOrder
    createdAt?: SortOrder
    messageId?: SortOrder
  }

  export type ResponseProvenanceSumOrderByAggregateInput = {
    overlapScore?: SortOrder
  }

  export type EnumVerificationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.VerificationStatus | EnumVerificationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.VerificationStatus[] | ListEnumVerificationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.VerificationStatus[] | ListEnumVerificationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumVerificationStatusWithAggregatesFilter<$PrismaModel> | $Enums.VerificationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumVerificationStatusFilter<$PrismaModel>
    _max?: NestedEnumVerificationStatusFilter<$PrismaModel>
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type DemandSignalCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    reason?: SortOrder
    createdAt?: SortOrder
  }

  export type DemandSignalMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    reason?: SortOrder
    createdAt?: SortOrder
  }

  export type DemandSignalMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    reason?: SortOrder
    createdAt?: SortOrder
  }

  export type WaitlistCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    isClaimed?: SortOrder
    createdAt?: SortOrder
  }

  export type WaitlistMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    isClaimed?: SortOrder
    createdAt?: SortOrder
  }

  export type WaitlistMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    isClaimed?: SortOrder
    createdAt?: SortOrder
  }

  export type PDFTemplateCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    config?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PDFTemplateMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PDFTemplateMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MessageListRelationFilter = {
    every?: MessageWhereInput
    some?: MessageWhereInput
    none?: MessageWhereInput
  }

  export type MessageOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ConversationCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrder
    courseCode?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ConversationMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrder
    courseCode?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ConversationMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrder
    courseCode?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ConversationScalarRelationFilter = {
    is?: ConversationWhereInput
    isNot?: ConversationWhereInput
  }

  export type MessageCountOrderByAggregateInput = {
    id?: SortOrder
    conversationId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    status?: SortOrder
    evidenceState?: SortOrder
    modelId?: SortOrder
    inputTokens?: SortOrder
    outputTokens?: SortOrder
    costUsd?: SortOrder
    createdAt?: SortOrder
  }

  export type MessageAvgOrderByAggregateInput = {
    inputTokens?: SortOrder
    outputTokens?: SortOrder
    costUsd?: SortOrder
  }

  export type MessageMaxOrderByAggregateInput = {
    id?: SortOrder
    conversationId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    status?: SortOrder
    evidenceState?: SortOrder
    modelId?: SortOrder
    inputTokens?: SortOrder
    outputTokens?: SortOrder
    costUsd?: SortOrder
    createdAt?: SortOrder
  }

  export type MessageMinOrderByAggregateInput = {
    id?: SortOrder
    conversationId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    status?: SortOrder
    evidenceState?: SortOrder
    modelId?: SortOrder
    inputTokens?: SortOrder
    outputTokens?: SortOrder
    costUsd?: SortOrder
    createdAt?: SortOrder
  }

  export type MessageSumOrderByAggregateInput = {
    inputTokens?: SortOrder
    outputTokens?: SortOrder
    costUsd?: SortOrder
  }

  export type UserCreateNestedManyWithoutLevelSessionInput = {
    create?: XOR<UserCreateWithoutLevelSessionInput, UserUncheckedCreateWithoutLevelSessionInput> | UserCreateWithoutLevelSessionInput[] | UserUncheckedCreateWithoutLevelSessionInput[]
    connectOrCreate?: UserCreateOrConnectWithoutLevelSessionInput | UserCreateOrConnectWithoutLevelSessionInput[]
    createMany?: UserCreateManyLevelSessionInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutLevelSessionInput = {
    create?: XOR<UserCreateWithoutLevelSessionInput, UserUncheckedCreateWithoutLevelSessionInput> | UserCreateWithoutLevelSessionInput[] | UserUncheckedCreateWithoutLevelSessionInput[]
    connectOrCreate?: UserCreateOrConnectWithoutLevelSessionInput | UserCreateOrConnectWithoutLevelSessionInput[]
    createMany?: UserCreateManyLevelSessionInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type UserUpdateManyWithoutLevelSessionNestedInput = {
    create?: XOR<UserCreateWithoutLevelSessionInput, UserUncheckedCreateWithoutLevelSessionInput> | UserCreateWithoutLevelSessionInput[] | UserUncheckedCreateWithoutLevelSessionInput[]
    connectOrCreate?: UserCreateOrConnectWithoutLevelSessionInput | UserCreateOrConnectWithoutLevelSessionInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutLevelSessionInput | UserUpsertWithWhereUniqueWithoutLevelSessionInput[]
    createMany?: UserCreateManyLevelSessionInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutLevelSessionInput | UserUpdateWithWhereUniqueWithoutLevelSessionInput[]
    updateMany?: UserUpdateManyWithWhereWithoutLevelSessionInput | UserUpdateManyWithWhereWithoutLevelSessionInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutLevelSessionNestedInput = {
    create?: XOR<UserCreateWithoutLevelSessionInput, UserUncheckedCreateWithoutLevelSessionInput> | UserCreateWithoutLevelSessionInput[] | UserUncheckedCreateWithoutLevelSessionInput[]
    connectOrCreate?: UserCreateOrConnectWithoutLevelSessionInput | UserCreateOrConnectWithoutLevelSessionInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutLevelSessionInput | UserUpsertWithWhereUniqueWithoutLevelSessionInput[]
    createMany?: UserCreateManyLevelSessionInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutLevelSessionInput | UserUpdateWithWhereUniqueWithoutLevelSessionInput[]
    updateMany?: UserUpdateManyWithWhereWithoutLevelSessionInput | UserUpdateManyWithWhereWithoutLevelSessionInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type AcademicSessionCreateNestedOneWithoutUsersInput = {
    create?: XOR<AcademicSessionCreateWithoutUsersInput, AcademicSessionUncheckedCreateWithoutUsersInput>
    connectOrCreate?: AcademicSessionCreateOrConnectWithoutUsersInput
    connect?: AcademicSessionWhereUniqueInput
  }

  export type GenerationCreateNestedManyWithoutUserInput = {
    create?: XOR<GenerationCreateWithoutUserInput, GenerationUncheckedCreateWithoutUserInput> | GenerationCreateWithoutUserInput[] | GenerationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: GenerationCreateOrConnectWithoutUserInput | GenerationCreateOrConnectWithoutUserInput[]
    createMany?: GenerationCreateManyUserInputEnvelope
    connect?: GenerationWhereUniqueInput | GenerationWhereUniqueInput[]
  }

  export type ConsentRecordCreateNestedManyWithoutUserInput = {
    create?: XOR<ConsentRecordCreateWithoutUserInput, ConsentRecordUncheckedCreateWithoutUserInput> | ConsentRecordCreateWithoutUserInput[] | ConsentRecordUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ConsentRecordCreateOrConnectWithoutUserInput | ConsentRecordCreateOrConnectWithoutUserInput[]
    createMany?: ConsentRecordCreateManyUserInputEnvelope
    connect?: ConsentRecordWhereUniqueInput | ConsentRecordWhereUniqueInput[]
  }

  export type GuardianConsentCreateNestedOneWithoutUserInput = {
    create?: XOR<GuardianConsentCreateWithoutUserInput, GuardianConsentUncheckedCreateWithoutUserInput>
    connectOrCreate?: GuardianConsentCreateOrConnectWithoutUserInput
    connect?: GuardianConsentWhereUniqueInput
  }

  export type SourceCreateNestedManyWithoutOwnerInput = {
    create?: XOR<SourceCreateWithoutOwnerInput, SourceUncheckedCreateWithoutOwnerInput> | SourceCreateWithoutOwnerInput[] | SourceUncheckedCreateWithoutOwnerInput[]
    connectOrCreate?: SourceCreateOrConnectWithoutOwnerInput | SourceCreateOrConnectWithoutOwnerInput[]
    createMany?: SourceCreateManyOwnerInputEnvelope
    connect?: SourceWhereUniqueInput | SourceWhereUniqueInput[]
  }

  export type ConversationCreateNestedManyWithoutUserInput = {
    create?: XOR<ConversationCreateWithoutUserInput, ConversationUncheckedCreateWithoutUserInput> | ConversationCreateWithoutUserInput[] | ConversationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ConversationCreateOrConnectWithoutUserInput | ConversationCreateOrConnectWithoutUserInput[]
    createMany?: ConversationCreateManyUserInputEnvelope
    connect?: ConversationWhereUniqueInput | ConversationWhereUniqueInput[]
  }

  export type GenerationUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<GenerationCreateWithoutUserInput, GenerationUncheckedCreateWithoutUserInput> | GenerationCreateWithoutUserInput[] | GenerationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: GenerationCreateOrConnectWithoutUserInput | GenerationCreateOrConnectWithoutUserInput[]
    createMany?: GenerationCreateManyUserInputEnvelope
    connect?: GenerationWhereUniqueInput | GenerationWhereUniqueInput[]
  }

  export type ConsentRecordUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ConsentRecordCreateWithoutUserInput, ConsentRecordUncheckedCreateWithoutUserInput> | ConsentRecordCreateWithoutUserInput[] | ConsentRecordUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ConsentRecordCreateOrConnectWithoutUserInput | ConsentRecordCreateOrConnectWithoutUserInput[]
    createMany?: ConsentRecordCreateManyUserInputEnvelope
    connect?: ConsentRecordWhereUniqueInput | ConsentRecordWhereUniqueInput[]
  }

  export type GuardianConsentUncheckedCreateNestedOneWithoutUserInput = {
    create?: XOR<GuardianConsentCreateWithoutUserInput, GuardianConsentUncheckedCreateWithoutUserInput>
    connectOrCreate?: GuardianConsentCreateOrConnectWithoutUserInput
    connect?: GuardianConsentWhereUniqueInput
  }

  export type SourceUncheckedCreateNestedManyWithoutOwnerInput = {
    create?: XOR<SourceCreateWithoutOwnerInput, SourceUncheckedCreateWithoutOwnerInput> | SourceCreateWithoutOwnerInput[] | SourceUncheckedCreateWithoutOwnerInput[]
    connectOrCreate?: SourceCreateOrConnectWithoutOwnerInput | SourceCreateOrConnectWithoutOwnerInput[]
    createMany?: SourceCreateManyOwnerInputEnvelope
    connect?: SourceWhereUniqueInput | SourceWhereUniqueInput[]
  }

  export type ConversationUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ConversationCreateWithoutUserInput, ConversationUncheckedCreateWithoutUserInput> | ConversationCreateWithoutUserInput[] | ConversationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ConversationCreateOrConnectWithoutUserInput | ConversationCreateOrConnectWithoutUserInput[]
    createMany?: ConversationCreateManyUserInputEnvelope
    connect?: ConversationWhereUniqueInput | ConversationWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumAcademicLevelFieldUpdateOperationsInput = {
    set?: $Enums.AcademicLevel
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type EnumAgeCategoryFieldUpdateOperationsInput = {
    set?: $Enums.AgeCategory
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type AcademicSessionUpdateOneWithoutUsersNestedInput = {
    create?: XOR<AcademicSessionCreateWithoutUsersInput, AcademicSessionUncheckedCreateWithoutUsersInput>
    connectOrCreate?: AcademicSessionCreateOrConnectWithoutUsersInput
    upsert?: AcademicSessionUpsertWithoutUsersInput
    disconnect?: AcademicSessionWhereInput | boolean
    delete?: AcademicSessionWhereInput | boolean
    connect?: AcademicSessionWhereUniqueInput
    update?: XOR<XOR<AcademicSessionUpdateToOneWithWhereWithoutUsersInput, AcademicSessionUpdateWithoutUsersInput>, AcademicSessionUncheckedUpdateWithoutUsersInput>
  }

  export type GenerationUpdateManyWithoutUserNestedInput = {
    create?: XOR<GenerationCreateWithoutUserInput, GenerationUncheckedCreateWithoutUserInput> | GenerationCreateWithoutUserInput[] | GenerationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: GenerationCreateOrConnectWithoutUserInput | GenerationCreateOrConnectWithoutUserInput[]
    upsert?: GenerationUpsertWithWhereUniqueWithoutUserInput | GenerationUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: GenerationCreateManyUserInputEnvelope
    set?: GenerationWhereUniqueInput | GenerationWhereUniqueInput[]
    disconnect?: GenerationWhereUniqueInput | GenerationWhereUniqueInput[]
    delete?: GenerationWhereUniqueInput | GenerationWhereUniqueInput[]
    connect?: GenerationWhereUniqueInput | GenerationWhereUniqueInput[]
    update?: GenerationUpdateWithWhereUniqueWithoutUserInput | GenerationUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: GenerationUpdateManyWithWhereWithoutUserInput | GenerationUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: GenerationScalarWhereInput | GenerationScalarWhereInput[]
  }

  export type ConsentRecordUpdateManyWithoutUserNestedInput = {
    create?: XOR<ConsentRecordCreateWithoutUserInput, ConsentRecordUncheckedCreateWithoutUserInput> | ConsentRecordCreateWithoutUserInput[] | ConsentRecordUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ConsentRecordCreateOrConnectWithoutUserInput | ConsentRecordCreateOrConnectWithoutUserInput[]
    upsert?: ConsentRecordUpsertWithWhereUniqueWithoutUserInput | ConsentRecordUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ConsentRecordCreateManyUserInputEnvelope
    set?: ConsentRecordWhereUniqueInput | ConsentRecordWhereUniqueInput[]
    disconnect?: ConsentRecordWhereUniqueInput | ConsentRecordWhereUniqueInput[]
    delete?: ConsentRecordWhereUniqueInput | ConsentRecordWhereUniqueInput[]
    connect?: ConsentRecordWhereUniqueInput | ConsentRecordWhereUniqueInput[]
    update?: ConsentRecordUpdateWithWhereUniqueWithoutUserInput | ConsentRecordUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ConsentRecordUpdateManyWithWhereWithoutUserInput | ConsentRecordUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ConsentRecordScalarWhereInput | ConsentRecordScalarWhereInput[]
  }

  export type GuardianConsentUpdateOneWithoutUserNestedInput = {
    create?: XOR<GuardianConsentCreateWithoutUserInput, GuardianConsentUncheckedCreateWithoutUserInput>
    connectOrCreate?: GuardianConsentCreateOrConnectWithoutUserInput
    upsert?: GuardianConsentUpsertWithoutUserInput
    disconnect?: GuardianConsentWhereInput | boolean
    delete?: GuardianConsentWhereInput | boolean
    connect?: GuardianConsentWhereUniqueInput
    update?: XOR<XOR<GuardianConsentUpdateToOneWithWhereWithoutUserInput, GuardianConsentUpdateWithoutUserInput>, GuardianConsentUncheckedUpdateWithoutUserInput>
  }

  export type SourceUpdateManyWithoutOwnerNestedInput = {
    create?: XOR<SourceCreateWithoutOwnerInput, SourceUncheckedCreateWithoutOwnerInput> | SourceCreateWithoutOwnerInput[] | SourceUncheckedCreateWithoutOwnerInput[]
    connectOrCreate?: SourceCreateOrConnectWithoutOwnerInput | SourceCreateOrConnectWithoutOwnerInput[]
    upsert?: SourceUpsertWithWhereUniqueWithoutOwnerInput | SourceUpsertWithWhereUniqueWithoutOwnerInput[]
    createMany?: SourceCreateManyOwnerInputEnvelope
    set?: SourceWhereUniqueInput | SourceWhereUniqueInput[]
    disconnect?: SourceWhereUniqueInput | SourceWhereUniqueInput[]
    delete?: SourceWhereUniqueInput | SourceWhereUniqueInput[]
    connect?: SourceWhereUniqueInput | SourceWhereUniqueInput[]
    update?: SourceUpdateWithWhereUniqueWithoutOwnerInput | SourceUpdateWithWhereUniqueWithoutOwnerInput[]
    updateMany?: SourceUpdateManyWithWhereWithoutOwnerInput | SourceUpdateManyWithWhereWithoutOwnerInput[]
    deleteMany?: SourceScalarWhereInput | SourceScalarWhereInput[]
  }

  export type ConversationUpdateManyWithoutUserNestedInput = {
    create?: XOR<ConversationCreateWithoutUserInput, ConversationUncheckedCreateWithoutUserInput> | ConversationCreateWithoutUserInput[] | ConversationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ConversationCreateOrConnectWithoutUserInput | ConversationCreateOrConnectWithoutUserInput[]
    upsert?: ConversationUpsertWithWhereUniqueWithoutUserInput | ConversationUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ConversationCreateManyUserInputEnvelope
    set?: ConversationWhereUniqueInput | ConversationWhereUniqueInput[]
    disconnect?: ConversationWhereUniqueInput | ConversationWhereUniqueInput[]
    delete?: ConversationWhereUniqueInput | ConversationWhereUniqueInput[]
    connect?: ConversationWhereUniqueInput | ConversationWhereUniqueInput[]
    update?: ConversationUpdateWithWhereUniqueWithoutUserInput | ConversationUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ConversationUpdateManyWithWhereWithoutUserInput | ConversationUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ConversationScalarWhereInput | ConversationScalarWhereInput[]
  }

  export type GenerationUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<GenerationCreateWithoutUserInput, GenerationUncheckedCreateWithoutUserInput> | GenerationCreateWithoutUserInput[] | GenerationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: GenerationCreateOrConnectWithoutUserInput | GenerationCreateOrConnectWithoutUserInput[]
    upsert?: GenerationUpsertWithWhereUniqueWithoutUserInput | GenerationUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: GenerationCreateManyUserInputEnvelope
    set?: GenerationWhereUniqueInput | GenerationWhereUniqueInput[]
    disconnect?: GenerationWhereUniqueInput | GenerationWhereUniqueInput[]
    delete?: GenerationWhereUniqueInput | GenerationWhereUniqueInput[]
    connect?: GenerationWhereUniqueInput | GenerationWhereUniqueInput[]
    update?: GenerationUpdateWithWhereUniqueWithoutUserInput | GenerationUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: GenerationUpdateManyWithWhereWithoutUserInput | GenerationUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: GenerationScalarWhereInput | GenerationScalarWhereInput[]
  }

  export type ConsentRecordUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ConsentRecordCreateWithoutUserInput, ConsentRecordUncheckedCreateWithoutUserInput> | ConsentRecordCreateWithoutUserInput[] | ConsentRecordUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ConsentRecordCreateOrConnectWithoutUserInput | ConsentRecordCreateOrConnectWithoutUserInput[]
    upsert?: ConsentRecordUpsertWithWhereUniqueWithoutUserInput | ConsentRecordUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ConsentRecordCreateManyUserInputEnvelope
    set?: ConsentRecordWhereUniqueInput | ConsentRecordWhereUniqueInput[]
    disconnect?: ConsentRecordWhereUniqueInput | ConsentRecordWhereUniqueInput[]
    delete?: ConsentRecordWhereUniqueInput | ConsentRecordWhereUniqueInput[]
    connect?: ConsentRecordWhereUniqueInput | ConsentRecordWhereUniqueInput[]
    update?: ConsentRecordUpdateWithWhereUniqueWithoutUserInput | ConsentRecordUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ConsentRecordUpdateManyWithWhereWithoutUserInput | ConsentRecordUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ConsentRecordScalarWhereInput | ConsentRecordScalarWhereInput[]
  }

  export type GuardianConsentUncheckedUpdateOneWithoutUserNestedInput = {
    create?: XOR<GuardianConsentCreateWithoutUserInput, GuardianConsentUncheckedCreateWithoutUserInput>
    connectOrCreate?: GuardianConsentCreateOrConnectWithoutUserInput
    upsert?: GuardianConsentUpsertWithoutUserInput
    disconnect?: GuardianConsentWhereInput | boolean
    delete?: GuardianConsentWhereInput | boolean
    connect?: GuardianConsentWhereUniqueInput
    update?: XOR<XOR<GuardianConsentUpdateToOneWithWhereWithoutUserInput, GuardianConsentUpdateWithoutUserInput>, GuardianConsentUncheckedUpdateWithoutUserInput>
  }

  export type SourceUncheckedUpdateManyWithoutOwnerNestedInput = {
    create?: XOR<SourceCreateWithoutOwnerInput, SourceUncheckedCreateWithoutOwnerInput> | SourceCreateWithoutOwnerInput[] | SourceUncheckedCreateWithoutOwnerInput[]
    connectOrCreate?: SourceCreateOrConnectWithoutOwnerInput | SourceCreateOrConnectWithoutOwnerInput[]
    upsert?: SourceUpsertWithWhereUniqueWithoutOwnerInput | SourceUpsertWithWhereUniqueWithoutOwnerInput[]
    createMany?: SourceCreateManyOwnerInputEnvelope
    set?: SourceWhereUniqueInput | SourceWhereUniqueInput[]
    disconnect?: SourceWhereUniqueInput | SourceWhereUniqueInput[]
    delete?: SourceWhereUniqueInput | SourceWhereUniqueInput[]
    connect?: SourceWhereUniqueInput | SourceWhereUniqueInput[]
    update?: SourceUpdateWithWhereUniqueWithoutOwnerInput | SourceUpdateWithWhereUniqueWithoutOwnerInput[]
    updateMany?: SourceUpdateManyWithWhereWithoutOwnerInput | SourceUpdateManyWithWhereWithoutOwnerInput[]
    deleteMany?: SourceScalarWhereInput | SourceScalarWhereInput[]
  }

  export type ConversationUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ConversationCreateWithoutUserInput, ConversationUncheckedCreateWithoutUserInput> | ConversationCreateWithoutUserInput[] | ConversationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ConversationCreateOrConnectWithoutUserInput | ConversationCreateOrConnectWithoutUserInput[]
    upsert?: ConversationUpsertWithWhereUniqueWithoutUserInput | ConversationUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ConversationCreateManyUserInputEnvelope
    set?: ConversationWhereUniqueInput | ConversationWhereUniqueInput[]
    disconnect?: ConversationWhereUniqueInput | ConversationWhereUniqueInput[]
    delete?: ConversationWhereUniqueInput | ConversationWhereUniqueInput[]
    connect?: ConversationWhereUniqueInput | ConversationWhereUniqueInput[]
    update?: ConversationUpdateWithWhereUniqueWithoutUserInput | ConversationUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ConversationUpdateManyWithWhereWithoutUserInput | ConversationUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ConversationScalarWhereInput | ConversationScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutGuardianInput = {
    create?: XOR<UserCreateWithoutGuardianInput, UserUncheckedCreateWithoutGuardianInput>
    connectOrCreate?: UserCreateOrConnectWithoutGuardianInput
    connect?: UserWhereUniqueInput
  }

  export type EnumGuardianStatusFieldUpdateOperationsInput = {
    set?: $Enums.GuardianStatus
  }

  export type UserUpdateOneRequiredWithoutGuardianNestedInput = {
    create?: XOR<UserCreateWithoutGuardianInput, UserUncheckedCreateWithoutGuardianInput>
    connectOrCreate?: UserCreateOrConnectWithoutGuardianInput
    upsert?: UserUpsertWithoutGuardianInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutGuardianInput, UserUpdateWithoutGuardianInput>, UserUncheckedUpdateWithoutGuardianInput>
  }

  export type UserCreateNestedOneWithoutConsentsInput = {
    create?: XOR<UserCreateWithoutConsentsInput, UserUncheckedCreateWithoutConsentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutConsentsInput
    connect?: UserWhereUniqueInput
  }

  export type EnumConsentDocumentFieldUpdateOperationsInput = {
    set?: $Enums.ConsentDocument
  }

  export type UserUpdateOneWithoutConsentsNestedInput = {
    create?: XOR<UserCreateWithoutConsentsInput, UserUncheckedCreateWithoutConsentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutConsentsInput
    upsert?: UserUpsertWithoutConsentsInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutConsentsInput, UserUpdateWithoutConsentsInput>, UserUncheckedUpdateWithoutConsentsInput>
  }

  export type UserCreateNestedOneWithoutGenerationsInput = {
    create?: XOR<UserCreateWithoutGenerationsInput, UserUncheckedCreateWithoutGenerationsInput>
    connectOrCreate?: UserCreateOrConnectWithoutGenerationsInput
    connect?: UserWhereUniqueInput
  }

  export type ResponseProvenanceCreateNestedManyWithoutGenerationInput = {
    create?: XOR<ResponseProvenanceCreateWithoutGenerationInput, ResponseProvenanceUncheckedCreateWithoutGenerationInput> | ResponseProvenanceCreateWithoutGenerationInput[] | ResponseProvenanceUncheckedCreateWithoutGenerationInput[]
    connectOrCreate?: ResponseProvenanceCreateOrConnectWithoutGenerationInput | ResponseProvenanceCreateOrConnectWithoutGenerationInput[]
    createMany?: ResponseProvenanceCreateManyGenerationInputEnvelope
    connect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
  }

  export type ResponseProvenanceUncheckedCreateNestedManyWithoutGenerationInput = {
    create?: XOR<ResponseProvenanceCreateWithoutGenerationInput, ResponseProvenanceUncheckedCreateWithoutGenerationInput> | ResponseProvenanceCreateWithoutGenerationInput[] | ResponseProvenanceUncheckedCreateWithoutGenerationInput[]
    connectOrCreate?: ResponseProvenanceCreateOrConnectWithoutGenerationInput | ResponseProvenanceCreateOrConnectWithoutGenerationInput[]
    createMany?: ResponseProvenanceCreateManyGenerationInputEnvelope
    connect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
  }

  export type NullableBoolFieldUpdateOperationsInput = {
    set?: boolean | null
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumStatusFieldUpdateOperationsInput = {
    set?: $Enums.Status
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type UserUpdateOneWithoutGenerationsNestedInput = {
    create?: XOR<UserCreateWithoutGenerationsInput, UserUncheckedCreateWithoutGenerationsInput>
    connectOrCreate?: UserCreateOrConnectWithoutGenerationsInput
    upsert?: UserUpsertWithoutGenerationsInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutGenerationsInput, UserUpdateWithoutGenerationsInput>, UserUncheckedUpdateWithoutGenerationsInput>
  }

  export type ResponseProvenanceUpdateManyWithoutGenerationNestedInput = {
    create?: XOR<ResponseProvenanceCreateWithoutGenerationInput, ResponseProvenanceUncheckedCreateWithoutGenerationInput> | ResponseProvenanceCreateWithoutGenerationInput[] | ResponseProvenanceUncheckedCreateWithoutGenerationInput[]
    connectOrCreate?: ResponseProvenanceCreateOrConnectWithoutGenerationInput | ResponseProvenanceCreateOrConnectWithoutGenerationInput[]
    upsert?: ResponseProvenanceUpsertWithWhereUniqueWithoutGenerationInput | ResponseProvenanceUpsertWithWhereUniqueWithoutGenerationInput[]
    createMany?: ResponseProvenanceCreateManyGenerationInputEnvelope
    set?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    disconnect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    delete?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    connect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    update?: ResponseProvenanceUpdateWithWhereUniqueWithoutGenerationInput | ResponseProvenanceUpdateWithWhereUniqueWithoutGenerationInput[]
    updateMany?: ResponseProvenanceUpdateManyWithWhereWithoutGenerationInput | ResponseProvenanceUpdateManyWithWhereWithoutGenerationInput[]
    deleteMany?: ResponseProvenanceScalarWhereInput | ResponseProvenanceScalarWhereInput[]
  }

  export type ResponseProvenanceUncheckedUpdateManyWithoutGenerationNestedInput = {
    create?: XOR<ResponseProvenanceCreateWithoutGenerationInput, ResponseProvenanceUncheckedCreateWithoutGenerationInput> | ResponseProvenanceCreateWithoutGenerationInput[] | ResponseProvenanceUncheckedCreateWithoutGenerationInput[]
    connectOrCreate?: ResponseProvenanceCreateOrConnectWithoutGenerationInput | ResponseProvenanceCreateOrConnectWithoutGenerationInput[]
    upsert?: ResponseProvenanceUpsertWithWhereUniqueWithoutGenerationInput | ResponseProvenanceUpsertWithWhereUniqueWithoutGenerationInput[]
    createMany?: ResponseProvenanceCreateManyGenerationInputEnvelope
    set?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    disconnect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    delete?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    connect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    update?: ResponseProvenanceUpdateWithWhereUniqueWithoutGenerationInput | ResponseProvenanceUpdateWithWhereUniqueWithoutGenerationInput[]
    updateMany?: ResponseProvenanceUpdateManyWithWhereWithoutGenerationInput | ResponseProvenanceUpdateManyWithWhereWithoutGenerationInput[]
    deleteMany?: ResponseProvenanceScalarWhereInput | ResponseProvenanceScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutSourcesInput = {
    create?: XOR<UserCreateWithoutSourcesInput, UserUncheckedCreateWithoutSourcesInput>
    connectOrCreate?: UserCreateOrConnectWithoutSourcesInput
    connect?: UserWhereUniqueInput
  }

  export type ResponseProvenanceCreateNestedManyWithoutSourceInput = {
    create?: XOR<ResponseProvenanceCreateWithoutSourceInput, ResponseProvenanceUncheckedCreateWithoutSourceInput> | ResponseProvenanceCreateWithoutSourceInput[] | ResponseProvenanceUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: ResponseProvenanceCreateOrConnectWithoutSourceInput | ResponseProvenanceCreateOrConnectWithoutSourceInput[]
    createMany?: ResponseProvenanceCreateManySourceInputEnvelope
    connect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
  }

  export type ResponseProvenanceUncheckedCreateNestedManyWithoutSourceInput = {
    create?: XOR<ResponseProvenanceCreateWithoutSourceInput, ResponseProvenanceUncheckedCreateWithoutSourceInput> | ResponseProvenanceCreateWithoutSourceInput[] | ResponseProvenanceUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: ResponseProvenanceCreateOrConnectWithoutSourceInput | ResponseProvenanceCreateOrConnectWithoutSourceInput[]
    createMany?: ResponseProvenanceCreateManySourceInputEnvelope
    connect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
  }

  export type EnumSourceOriginFieldUpdateOperationsInput = {
    set?: $Enums.SourceOrigin
  }

  export type EnumAuthorityClassFieldUpdateOperationsInput = {
    set?: $Enums.AuthorityClass
  }

  export type EnumReviewStatusFieldUpdateOperationsInput = {
    set?: $Enums.ReviewStatus
  }

  export type UserUpdateOneWithoutSourcesNestedInput = {
    create?: XOR<UserCreateWithoutSourcesInput, UserUncheckedCreateWithoutSourcesInput>
    connectOrCreate?: UserCreateOrConnectWithoutSourcesInput
    upsert?: UserUpsertWithoutSourcesInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSourcesInput, UserUpdateWithoutSourcesInput>, UserUncheckedUpdateWithoutSourcesInput>
  }

  export type ResponseProvenanceUpdateManyWithoutSourceNestedInput = {
    create?: XOR<ResponseProvenanceCreateWithoutSourceInput, ResponseProvenanceUncheckedCreateWithoutSourceInput> | ResponseProvenanceCreateWithoutSourceInput[] | ResponseProvenanceUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: ResponseProvenanceCreateOrConnectWithoutSourceInput | ResponseProvenanceCreateOrConnectWithoutSourceInput[]
    upsert?: ResponseProvenanceUpsertWithWhereUniqueWithoutSourceInput | ResponseProvenanceUpsertWithWhereUniqueWithoutSourceInput[]
    createMany?: ResponseProvenanceCreateManySourceInputEnvelope
    set?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    disconnect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    delete?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    connect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    update?: ResponseProvenanceUpdateWithWhereUniqueWithoutSourceInput | ResponseProvenanceUpdateWithWhereUniqueWithoutSourceInput[]
    updateMany?: ResponseProvenanceUpdateManyWithWhereWithoutSourceInput | ResponseProvenanceUpdateManyWithWhereWithoutSourceInput[]
    deleteMany?: ResponseProvenanceScalarWhereInput | ResponseProvenanceScalarWhereInput[]
  }

  export type ResponseProvenanceUncheckedUpdateManyWithoutSourceNestedInput = {
    create?: XOR<ResponseProvenanceCreateWithoutSourceInput, ResponseProvenanceUncheckedCreateWithoutSourceInput> | ResponseProvenanceCreateWithoutSourceInput[] | ResponseProvenanceUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: ResponseProvenanceCreateOrConnectWithoutSourceInput | ResponseProvenanceCreateOrConnectWithoutSourceInput[]
    upsert?: ResponseProvenanceUpsertWithWhereUniqueWithoutSourceInput | ResponseProvenanceUpsertWithWhereUniqueWithoutSourceInput[]
    createMany?: ResponseProvenanceCreateManySourceInputEnvelope
    set?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    disconnect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    delete?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    connect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    update?: ResponseProvenanceUpdateWithWhereUniqueWithoutSourceInput | ResponseProvenanceUpdateWithWhereUniqueWithoutSourceInput[]
    updateMany?: ResponseProvenanceUpdateManyWithWhereWithoutSourceInput | ResponseProvenanceUpdateManyWithWhereWithoutSourceInput[]
    deleteMany?: ResponseProvenanceScalarWhereInput | ResponseProvenanceScalarWhereInput[]
  }

  export type GenerationCreateNestedOneWithoutProvenanceInput = {
    create?: XOR<GenerationCreateWithoutProvenanceInput, GenerationUncheckedCreateWithoutProvenanceInput>
    connectOrCreate?: GenerationCreateOrConnectWithoutProvenanceInput
    connect?: GenerationWhereUniqueInput
  }

  export type SourceCreateNestedOneWithoutProvenanceInput = {
    create?: XOR<SourceCreateWithoutProvenanceInput, SourceUncheckedCreateWithoutProvenanceInput>
    connectOrCreate?: SourceCreateOrConnectWithoutProvenanceInput
    connect?: SourceWhereUniqueInput
  }

  export type MessageCreateNestedOneWithoutProvenanceInput = {
    create?: XOR<MessageCreateWithoutProvenanceInput, MessageUncheckedCreateWithoutProvenanceInput>
    connectOrCreate?: MessageCreateOrConnectWithoutProvenanceInput
    connect?: MessageWhereUniqueInput
  }

  export type EnumVerificationStatusFieldUpdateOperationsInput = {
    set?: $Enums.VerificationStatus
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type GenerationUpdateOneRequiredWithoutProvenanceNestedInput = {
    create?: XOR<GenerationCreateWithoutProvenanceInput, GenerationUncheckedCreateWithoutProvenanceInput>
    connectOrCreate?: GenerationCreateOrConnectWithoutProvenanceInput
    upsert?: GenerationUpsertWithoutProvenanceInput
    connect?: GenerationWhereUniqueInput
    update?: XOR<XOR<GenerationUpdateToOneWithWhereWithoutProvenanceInput, GenerationUpdateWithoutProvenanceInput>, GenerationUncheckedUpdateWithoutProvenanceInput>
  }

  export type SourceUpdateOneWithoutProvenanceNestedInput = {
    create?: XOR<SourceCreateWithoutProvenanceInput, SourceUncheckedCreateWithoutProvenanceInput>
    connectOrCreate?: SourceCreateOrConnectWithoutProvenanceInput
    upsert?: SourceUpsertWithoutProvenanceInput
    disconnect?: SourceWhereInput | boolean
    delete?: SourceWhereInput | boolean
    connect?: SourceWhereUniqueInput
    update?: XOR<XOR<SourceUpdateToOneWithWhereWithoutProvenanceInput, SourceUpdateWithoutProvenanceInput>, SourceUncheckedUpdateWithoutProvenanceInput>
  }

  export type MessageUpdateOneWithoutProvenanceNestedInput = {
    create?: XOR<MessageCreateWithoutProvenanceInput, MessageUncheckedCreateWithoutProvenanceInput>
    connectOrCreate?: MessageCreateOrConnectWithoutProvenanceInput
    upsert?: MessageUpsertWithoutProvenanceInput
    disconnect?: MessageWhereInput | boolean
    delete?: MessageWhereInput | boolean
    connect?: MessageWhereUniqueInput
    update?: XOR<XOR<MessageUpdateToOneWithWhereWithoutProvenanceInput, MessageUpdateWithoutProvenanceInput>, MessageUncheckedUpdateWithoutProvenanceInput>
  }

  export type UserCreateNestedOneWithoutConversationsInput = {
    create?: XOR<UserCreateWithoutConversationsInput, UserUncheckedCreateWithoutConversationsInput>
    connectOrCreate?: UserCreateOrConnectWithoutConversationsInput
    connect?: UserWhereUniqueInput
  }

  export type MessageCreateNestedManyWithoutConversationInput = {
    create?: XOR<MessageCreateWithoutConversationInput, MessageUncheckedCreateWithoutConversationInput> | MessageCreateWithoutConversationInput[] | MessageUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: MessageCreateOrConnectWithoutConversationInput | MessageCreateOrConnectWithoutConversationInput[]
    createMany?: MessageCreateManyConversationInputEnvelope
    connect?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
  }

  export type MessageUncheckedCreateNestedManyWithoutConversationInput = {
    create?: XOR<MessageCreateWithoutConversationInput, MessageUncheckedCreateWithoutConversationInput> | MessageCreateWithoutConversationInput[] | MessageUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: MessageCreateOrConnectWithoutConversationInput | MessageCreateOrConnectWithoutConversationInput[]
    createMany?: MessageCreateManyConversationInputEnvelope
    connect?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
  }

  export type UserUpdateOneRequiredWithoutConversationsNestedInput = {
    create?: XOR<UserCreateWithoutConversationsInput, UserUncheckedCreateWithoutConversationsInput>
    connectOrCreate?: UserCreateOrConnectWithoutConversationsInput
    upsert?: UserUpsertWithoutConversationsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutConversationsInput, UserUpdateWithoutConversationsInput>, UserUncheckedUpdateWithoutConversationsInput>
  }

  export type MessageUpdateManyWithoutConversationNestedInput = {
    create?: XOR<MessageCreateWithoutConversationInput, MessageUncheckedCreateWithoutConversationInput> | MessageCreateWithoutConversationInput[] | MessageUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: MessageCreateOrConnectWithoutConversationInput | MessageCreateOrConnectWithoutConversationInput[]
    upsert?: MessageUpsertWithWhereUniqueWithoutConversationInput | MessageUpsertWithWhereUniqueWithoutConversationInput[]
    createMany?: MessageCreateManyConversationInputEnvelope
    set?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
    disconnect?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
    delete?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
    connect?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
    update?: MessageUpdateWithWhereUniqueWithoutConversationInput | MessageUpdateWithWhereUniqueWithoutConversationInput[]
    updateMany?: MessageUpdateManyWithWhereWithoutConversationInput | MessageUpdateManyWithWhereWithoutConversationInput[]
    deleteMany?: MessageScalarWhereInput | MessageScalarWhereInput[]
  }

  export type MessageUncheckedUpdateManyWithoutConversationNestedInput = {
    create?: XOR<MessageCreateWithoutConversationInput, MessageUncheckedCreateWithoutConversationInput> | MessageCreateWithoutConversationInput[] | MessageUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: MessageCreateOrConnectWithoutConversationInput | MessageCreateOrConnectWithoutConversationInput[]
    upsert?: MessageUpsertWithWhereUniqueWithoutConversationInput | MessageUpsertWithWhereUniqueWithoutConversationInput[]
    createMany?: MessageCreateManyConversationInputEnvelope
    set?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
    disconnect?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
    delete?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
    connect?: MessageWhereUniqueInput | MessageWhereUniqueInput[]
    update?: MessageUpdateWithWhereUniqueWithoutConversationInput | MessageUpdateWithWhereUniqueWithoutConversationInput[]
    updateMany?: MessageUpdateManyWithWhereWithoutConversationInput | MessageUpdateManyWithWhereWithoutConversationInput[]
    deleteMany?: MessageScalarWhereInput | MessageScalarWhereInput[]
  }

  export type ConversationCreateNestedOneWithoutMessagesInput = {
    create?: XOR<ConversationCreateWithoutMessagesInput, ConversationUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: ConversationCreateOrConnectWithoutMessagesInput
    connect?: ConversationWhereUniqueInput
  }

  export type ResponseProvenanceCreateNestedManyWithoutMessageInput = {
    create?: XOR<ResponseProvenanceCreateWithoutMessageInput, ResponseProvenanceUncheckedCreateWithoutMessageInput> | ResponseProvenanceCreateWithoutMessageInput[] | ResponseProvenanceUncheckedCreateWithoutMessageInput[]
    connectOrCreate?: ResponseProvenanceCreateOrConnectWithoutMessageInput | ResponseProvenanceCreateOrConnectWithoutMessageInput[]
    createMany?: ResponseProvenanceCreateManyMessageInputEnvelope
    connect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
  }

  export type ResponseProvenanceUncheckedCreateNestedManyWithoutMessageInput = {
    create?: XOR<ResponseProvenanceCreateWithoutMessageInput, ResponseProvenanceUncheckedCreateWithoutMessageInput> | ResponseProvenanceCreateWithoutMessageInput[] | ResponseProvenanceUncheckedCreateWithoutMessageInput[]
    connectOrCreate?: ResponseProvenanceCreateOrConnectWithoutMessageInput | ResponseProvenanceCreateOrConnectWithoutMessageInput[]
    createMany?: ResponseProvenanceCreateManyMessageInputEnvelope
    connect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
  }

  export type ConversationUpdateOneRequiredWithoutMessagesNestedInput = {
    create?: XOR<ConversationCreateWithoutMessagesInput, ConversationUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: ConversationCreateOrConnectWithoutMessagesInput
    upsert?: ConversationUpsertWithoutMessagesInput
    connect?: ConversationWhereUniqueInput
    update?: XOR<XOR<ConversationUpdateToOneWithWhereWithoutMessagesInput, ConversationUpdateWithoutMessagesInput>, ConversationUncheckedUpdateWithoutMessagesInput>
  }

  export type ResponseProvenanceUpdateManyWithoutMessageNestedInput = {
    create?: XOR<ResponseProvenanceCreateWithoutMessageInput, ResponseProvenanceUncheckedCreateWithoutMessageInput> | ResponseProvenanceCreateWithoutMessageInput[] | ResponseProvenanceUncheckedCreateWithoutMessageInput[]
    connectOrCreate?: ResponseProvenanceCreateOrConnectWithoutMessageInput | ResponseProvenanceCreateOrConnectWithoutMessageInput[]
    upsert?: ResponseProvenanceUpsertWithWhereUniqueWithoutMessageInput | ResponseProvenanceUpsertWithWhereUniqueWithoutMessageInput[]
    createMany?: ResponseProvenanceCreateManyMessageInputEnvelope
    set?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    disconnect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    delete?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    connect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    update?: ResponseProvenanceUpdateWithWhereUniqueWithoutMessageInput | ResponseProvenanceUpdateWithWhereUniqueWithoutMessageInput[]
    updateMany?: ResponseProvenanceUpdateManyWithWhereWithoutMessageInput | ResponseProvenanceUpdateManyWithWhereWithoutMessageInput[]
    deleteMany?: ResponseProvenanceScalarWhereInput | ResponseProvenanceScalarWhereInput[]
  }

  export type ResponseProvenanceUncheckedUpdateManyWithoutMessageNestedInput = {
    create?: XOR<ResponseProvenanceCreateWithoutMessageInput, ResponseProvenanceUncheckedCreateWithoutMessageInput> | ResponseProvenanceCreateWithoutMessageInput[] | ResponseProvenanceUncheckedCreateWithoutMessageInput[]
    connectOrCreate?: ResponseProvenanceCreateOrConnectWithoutMessageInput | ResponseProvenanceCreateOrConnectWithoutMessageInput[]
    upsert?: ResponseProvenanceUpsertWithWhereUniqueWithoutMessageInput | ResponseProvenanceUpsertWithWhereUniqueWithoutMessageInput[]
    createMany?: ResponseProvenanceCreateManyMessageInputEnvelope
    set?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    disconnect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    delete?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    connect?: ResponseProvenanceWhereUniqueInput | ResponseProvenanceWhereUniqueInput[]
    update?: ResponseProvenanceUpdateWithWhereUniqueWithoutMessageInput | ResponseProvenanceUpdateWithWhereUniqueWithoutMessageInput[]
    updateMany?: ResponseProvenanceUpdateManyWithWhereWithoutMessageInput | ResponseProvenanceUpdateManyWithWhereWithoutMessageInput[]
    deleteMany?: ResponseProvenanceScalarWhereInput | ResponseProvenanceScalarWhereInput[]
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumAcademicLevelFilter<$PrismaModel = never> = {
    equals?: $Enums.AcademicLevel | EnumAcademicLevelFieldRefInput<$PrismaModel>
    in?: $Enums.AcademicLevel[] | ListEnumAcademicLevelFieldRefInput<$PrismaModel>
    notIn?: $Enums.AcademicLevel[] | ListEnumAcademicLevelFieldRefInput<$PrismaModel>
    not?: NestedEnumAcademicLevelFilter<$PrismaModel> | $Enums.AcademicLevel
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumAgeCategoryFilter<$PrismaModel = never> = {
    equals?: $Enums.AgeCategory | EnumAgeCategoryFieldRefInput<$PrismaModel>
    in?: $Enums.AgeCategory[] | ListEnumAgeCategoryFieldRefInput<$PrismaModel>
    notIn?: $Enums.AgeCategory[] | ListEnumAgeCategoryFieldRefInput<$PrismaModel>
    not?: NestedEnumAgeCategoryFilter<$PrismaModel> | $Enums.AgeCategory
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumAcademicLevelWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AcademicLevel | EnumAcademicLevelFieldRefInput<$PrismaModel>
    in?: $Enums.AcademicLevel[] | ListEnumAcademicLevelFieldRefInput<$PrismaModel>
    notIn?: $Enums.AcademicLevel[] | ListEnumAcademicLevelFieldRefInput<$PrismaModel>
    not?: NestedEnumAcademicLevelWithAggregatesFilter<$PrismaModel> | $Enums.AcademicLevel
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAcademicLevelFilter<$PrismaModel>
    _max?: NestedEnumAcademicLevelFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumAgeCategoryWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AgeCategory | EnumAgeCategoryFieldRefInput<$PrismaModel>
    in?: $Enums.AgeCategory[] | ListEnumAgeCategoryFieldRefInput<$PrismaModel>
    notIn?: $Enums.AgeCategory[] | ListEnumAgeCategoryFieldRefInput<$PrismaModel>
    not?: NestedEnumAgeCategoryWithAggregatesFilter<$PrismaModel> | $Enums.AgeCategory
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAgeCategoryFilter<$PrismaModel>
    _max?: NestedEnumAgeCategoryFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumGuardianStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.GuardianStatus | EnumGuardianStatusFieldRefInput<$PrismaModel>
    in?: $Enums.GuardianStatus[] | ListEnumGuardianStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.GuardianStatus[] | ListEnumGuardianStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumGuardianStatusFilter<$PrismaModel> | $Enums.GuardianStatus
  }

  export type NestedEnumGuardianStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GuardianStatus | EnumGuardianStatusFieldRefInput<$PrismaModel>
    in?: $Enums.GuardianStatus[] | ListEnumGuardianStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.GuardianStatus[] | ListEnumGuardianStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumGuardianStatusWithAggregatesFilter<$PrismaModel> | $Enums.GuardianStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumGuardianStatusFilter<$PrismaModel>
    _max?: NestedEnumGuardianStatusFilter<$PrismaModel>
  }

  export type NestedEnumConsentDocumentFilter<$PrismaModel = never> = {
    equals?: $Enums.ConsentDocument | EnumConsentDocumentFieldRefInput<$PrismaModel>
    in?: $Enums.ConsentDocument[] | ListEnumConsentDocumentFieldRefInput<$PrismaModel>
    notIn?: $Enums.ConsentDocument[] | ListEnumConsentDocumentFieldRefInput<$PrismaModel>
    not?: NestedEnumConsentDocumentFilter<$PrismaModel> | $Enums.ConsentDocument
  }

  export type NestedEnumConsentDocumentWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ConsentDocument | EnumConsentDocumentFieldRefInput<$PrismaModel>
    in?: $Enums.ConsentDocument[] | ListEnumConsentDocumentFieldRefInput<$PrismaModel>
    notIn?: $Enums.ConsentDocument[] | ListEnumConsentDocumentFieldRefInput<$PrismaModel>
    not?: NestedEnumConsentDocumentWithAggregatesFilter<$PrismaModel> | $Enums.ConsentDocument
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumConsentDocumentFilter<$PrismaModel>
    _max?: NestedEnumConsentDocumentFilter<$PrismaModel>
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedBoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type NestedEnumStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.Status | EnumStatusFieldRefInput<$PrismaModel>
    in?: $Enums.Status[] | ListEnumStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.Status[] | ListEnumStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusFilter<$PrismaModel> | $Enums.Status
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedBoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Status | EnumStatusFieldRefInput<$PrismaModel>
    in?: $Enums.Status[] | ListEnumStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.Status[] | ListEnumStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusWithAggregatesFilter<$PrismaModel> | $Enums.Status
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusFilter<$PrismaModel>
    _max?: NestedEnumStatusFilter<$PrismaModel>
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NestedEnumSourceOriginFilter<$PrismaModel = never> = {
    equals?: $Enums.SourceOrigin | EnumSourceOriginFieldRefInput<$PrismaModel>
    in?: $Enums.SourceOrigin[] | ListEnumSourceOriginFieldRefInput<$PrismaModel>
    notIn?: $Enums.SourceOrigin[] | ListEnumSourceOriginFieldRefInput<$PrismaModel>
    not?: NestedEnumSourceOriginFilter<$PrismaModel> | $Enums.SourceOrigin
  }

  export type NestedEnumAuthorityClassFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthorityClass | EnumAuthorityClassFieldRefInput<$PrismaModel>
    in?: $Enums.AuthorityClass[] | ListEnumAuthorityClassFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuthorityClass[] | ListEnumAuthorityClassFieldRefInput<$PrismaModel>
    not?: NestedEnumAuthorityClassFilter<$PrismaModel> | $Enums.AuthorityClass
  }

  export type NestedEnumReviewStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ReviewStatus | EnumReviewStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReviewStatus[] | ListEnumReviewStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReviewStatus[] | ListEnumReviewStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReviewStatusFilter<$PrismaModel> | $Enums.ReviewStatus
  }

  export type NestedEnumSourceOriginWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SourceOrigin | EnumSourceOriginFieldRefInput<$PrismaModel>
    in?: $Enums.SourceOrigin[] | ListEnumSourceOriginFieldRefInput<$PrismaModel>
    notIn?: $Enums.SourceOrigin[] | ListEnumSourceOriginFieldRefInput<$PrismaModel>
    not?: NestedEnumSourceOriginWithAggregatesFilter<$PrismaModel> | $Enums.SourceOrigin
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSourceOriginFilter<$PrismaModel>
    _max?: NestedEnumSourceOriginFilter<$PrismaModel>
  }

  export type NestedEnumAuthorityClassWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthorityClass | EnumAuthorityClassFieldRefInput<$PrismaModel>
    in?: $Enums.AuthorityClass[] | ListEnumAuthorityClassFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuthorityClass[] | ListEnumAuthorityClassFieldRefInput<$PrismaModel>
    not?: NestedEnumAuthorityClassWithAggregatesFilter<$PrismaModel> | $Enums.AuthorityClass
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAuthorityClassFilter<$PrismaModel>
    _max?: NestedEnumAuthorityClassFilter<$PrismaModel>
  }

  export type NestedEnumReviewStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReviewStatus | EnumReviewStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReviewStatus[] | ListEnumReviewStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReviewStatus[] | ListEnumReviewStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReviewStatusWithAggregatesFilter<$PrismaModel> | $Enums.ReviewStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReviewStatusFilter<$PrismaModel>
    _max?: NestedEnumReviewStatusFilter<$PrismaModel>
  }

  export type NestedEnumVerificationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.VerificationStatus | EnumVerificationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.VerificationStatus[] | ListEnumVerificationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.VerificationStatus[] | ListEnumVerificationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumVerificationStatusFilter<$PrismaModel> | $Enums.VerificationStatus
  }

  export type NestedEnumVerificationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.VerificationStatus | EnumVerificationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.VerificationStatus[] | ListEnumVerificationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.VerificationStatus[] | ListEnumVerificationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumVerificationStatusWithAggregatesFilter<$PrismaModel> | $Enums.VerificationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumVerificationStatusFilter<$PrismaModel>
    _max?: NestedEnumVerificationStatusFilter<$PrismaModel>
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type UserCreateWithoutLevelSessionInput = {
    clerkId: string
    email: string
    username: string
    university?: string | null
    department: string
    level: $Enums.AcademicLevel
    levelConfirmedAt?: Date | string | null
    dateOfBirth: Date | string
    ageCategory: $Enums.AgeCategory
    guardianRequired?: boolean
    planTier?: string | null
    generationsUsed?: number
    isWaitlisted?: boolean
    createdAt?: Date | string | null
    generations?: GenerationCreateNestedManyWithoutUserInput
    consents?: ConsentRecordCreateNestedManyWithoutUserInput
    guardian?: GuardianConsentCreateNestedOneWithoutUserInput
    sources?: SourceCreateNestedManyWithoutOwnerInput
    conversations?: ConversationCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutLevelSessionInput = {
    clerkId: string
    email: string
    username: string
    university?: string | null
    department: string
    level: $Enums.AcademicLevel
    levelConfirmedAt?: Date | string | null
    dateOfBirth: Date | string
    ageCategory: $Enums.AgeCategory
    guardianRequired?: boolean
    planTier?: string | null
    generationsUsed?: number
    isWaitlisted?: boolean
    createdAt?: Date | string | null
    generations?: GenerationUncheckedCreateNestedManyWithoutUserInput
    consents?: ConsentRecordUncheckedCreateNestedManyWithoutUserInput
    guardian?: GuardianConsentUncheckedCreateNestedOneWithoutUserInput
    sources?: SourceUncheckedCreateNestedManyWithoutOwnerInput
    conversations?: ConversationUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutLevelSessionInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutLevelSessionInput, UserUncheckedCreateWithoutLevelSessionInput>
  }

  export type UserCreateManyLevelSessionInputEnvelope = {
    data: UserCreateManyLevelSessionInput | UserCreateManyLevelSessionInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithWhereUniqueWithoutLevelSessionInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutLevelSessionInput, UserUncheckedUpdateWithoutLevelSessionInput>
    create: XOR<UserCreateWithoutLevelSessionInput, UserUncheckedCreateWithoutLevelSessionInput>
  }

  export type UserUpdateWithWhereUniqueWithoutLevelSessionInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutLevelSessionInput, UserUncheckedUpdateWithoutLevelSessionInput>
  }

  export type UserUpdateManyWithWhereWithoutLevelSessionInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutLevelSessionInput>
  }

  export type UserScalarWhereInput = {
    AND?: UserScalarWhereInput | UserScalarWhereInput[]
    OR?: UserScalarWhereInput[]
    NOT?: UserScalarWhereInput | UserScalarWhereInput[]
    clerkId?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    username?: StringFilter<"User"> | string
    university?: StringNullableFilter<"User"> | string | null
    department?: StringFilter<"User"> | string
    level?: EnumAcademicLevelFilter<"User"> | $Enums.AcademicLevel
    levelSessionId?: StringNullableFilter<"User"> | string | null
    levelConfirmedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    dateOfBirth?: DateTimeFilter<"User"> | Date | string
    ageCategory?: EnumAgeCategoryFilter<"User"> | $Enums.AgeCategory
    guardianRequired?: BoolFilter<"User"> | boolean
    planTier?: StringNullableFilter<"User"> | string | null
    generationsUsed?: IntFilter<"User"> | number
    isWaitlisted?: BoolFilter<"User"> | boolean
    createdAt?: DateTimeNullableFilter<"User"> | Date | string | null
  }

  export type AcademicSessionCreateWithoutUsersInput = {
    id?: string
    label: string
    startsOn: Date | string
    endsOn: Date | string
    isCurrent?: boolean
  }

  export type AcademicSessionUncheckedCreateWithoutUsersInput = {
    id?: string
    label: string
    startsOn: Date | string
    endsOn: Date | string
    isCurrent?: boolean
  }

  export type AcademicSessionCreateOrConnectWithoutUsersInput = {
    where: AcademicSessionWhereUniqueInput
    create: XOR<AcademicSessionCreateWithoutUsersInput, AcademicSessionUncheckedCreateWithoutUsersInput>
  }

  export type GenerationCreateWithoutUserInput = {
    id?: string
    title?: string | null
    prompt: string
    intent: string
    relateToDepartment?: boolean | null
    formatting: JsonNullValueInput | InputJsonValue
    refinementCount?: number | null
    maxRefinements?: number | null
    isCurrent?: boolean | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    generatedContent: string
    status?: $Enums.Status
    modelId?: string | null
    evidenceState?: string | null
    inputTokens?: number | null
    outputTokens?: number | null
    costUsd?: Decimal | DecimalJsLike | number | string | null
    provenance?: ResponseProvenanceCreateNestedManyWithoutGenerationInput
  }

  export type GenerationUncheckedCreateWithoutUserInput = {
    id?: string
    title?: string | null
    prompt: string
    intent: string
    relateToDepartment?: boolean | null
    formatting: JsonNullValueInput | InputJsonValue
    refinementCount?: number | null
    maxRefinements?: number | null
    isCurrent?: boolean | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    generatedContent: string
    status?: $Enums.Status
    modelId?: string | null
    evidenceState?: string | null
    inputTokens?: number | null
    outputTokens?: number | null
    costUsd?: Decimal | DecimalJsLike | number | string | null
    provenance?: ResponseProvenanceUncheckedCreateNestedManyWithoutGenerationInput
  }

  export type GenerationCreateOrConnectWithoutUserInput = {
    where: GenerationWhereUniqueInput
    create: XOR<GenerationCreateWithoutUserInput, GenerationUncheckedCreateWithoutUserInput>
  }

  export type GenerationCreateManyUserInputEnvelope = {
    data: GenerationCreateManyUserInput | GenerationCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type ConsentRecordCreateWithoutUserInput = {
    id?: string
    anonymousId?: string | null
    document: $Enums.ConsentDocument
    version: string
    accepted: boolean
    acceptedAt?: Date | string
    ipHash?: string | null
    userAgent?: string | null
  }

  export type ConsentRecordUncheckedCreateWithoutUserInput = {
    id?: string
    anonymousId?: string | null
    document: $Enums.ConsentDocument
    version: string
    accepted: boolean
    acceptedAt?: Date | string
    ipHash?: string | null
    userAgent?: string | null
  }

  export type ConsentRecordCreateOrConnectWithoutUserInput = {
    where: ConsentRecordWhereUniqueInput
    create: XOR<ConsentRecordCreateWithoutUserInput, ConsentRecordUncheckedCreateWithoutUserInput>
  }

  export type ConsentRecordCreateManyUserInputEnvelope = {
    data: ConsentRecordCreateManyUserInput | ConsentRecordCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type GuardianConsentCreateWithoutUserInput = {
    id?: string
    guardianEmail: string
    status?: $Enums.GuardianStatus
    tokenHash: string
    requestedAt?: Date | string
    respondedAt?: Date | string | null
  }

  export type GuardianConsentUncheckedCreateWithoutUserInput = {
    id?: string
    guardianEmail: string
    status?: $Enums.GuardianStatus
    tokenHash: string
    requestedAt?: Date | string
    respondedAt?: Date | string | null
  }

  export type GuardianConsentCreateOrConnectWithoutUserInput = {
    where: GuardianConsentWhereUniqueInput
    create: XOR<GuardianConsentCreateWithoutUserInput, GuardianConsentUncheckedCreateWithoutUserInput>
  }

  export type SourceCreateWithoutOwnerInput = {
    id?: string
    title: string
    origin: $Enums.SourceOrigin
    authorityClass?: $Enums.AuthorityClass
    reviewStatus?: $Enums.ReviewStatus
    reviewedBy?: string | null
    reviewedAt?: Date | string | null
    courseCode?: string | null
    instructorName?: string | null
    lectureTitle?: string | null
    weekNumber?: number | null
    academicSession?: string | null
    r2Key: string
    checksum: string
    version?: number
    supersededById?: string | null
    indexedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    provenance?: ResponseProvenanceCreateNestedManyWithoutSourceInput
  }

  export type SourceUncheckedCreateWithoutOwnerInput = {
    id?: string
    title: string
    origin: $Enums.SourceOrigin
    authorityClass?: $Enums.AuthorityClass
    reviewStatus?: $Enums.ReviewStatus
    reviewedBy?: string | null
    reviewedAt?: Date | string | null
    courseCode?: string | null
    instructorName?: string | null
    lectureTitle?: string | null
    weekNumber?: number | null
    academicSession?: string | null
    r2Key: string
    checksum: string
    version?: number
    supersededById?: string | null
    indexedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    provenance?: ResponseProvenanceUncheckedCreateNestedManyWithoutSourceInput
  }

  export type SourceCreateOrConnectWithoutOwnerInput = {
    where: SourceWhereUniqueInput
    create: XOR<SourceCreateWithoutOwnerInput, SourceUncheckedCreateWithoutOwnerInput>
  }

  export type SourceCreateManyOwnerInputEnvelope = {
    data: SourceCreateManyOwnerInput | SourceCreateManyOwnerInput[]
    skipDuplicates?: boolean
  }

  export type ConversationCreateWithoutUserInput = {
    id?: string
    title?: string | null
    courseCode?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    messages?: MessageCreateNestedManyWithoutConversationInput
  }

  export type ConversationUncheckedCreateWithoutUserInput = {
    id?: string
    title?: string | null
    courseCode?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    messages?: MessageUncheckedCreateNestedManyWithoutConversationInput
  }

  export type ConversationCreateOrConnectWithoutUserInput = {
    where: ConversationWhereUniqueInput
    create: XOR<ConversationCreateWithoutUserInput, ConversationUncheckedCreateWithoutUserInput>
  }

  export type ConversationCreateManyUserInputEnvelope = {
    data: ConversationCreateManyUserInput | ConversationCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type AcademicSessionUpsertWithoutUsersInput = {
    update: XOR<AcademicSessionUpdateWithoutUsersInput, AcademicSessionUncheckedUpdateWithoutUsersInput>
    create: XOR<AcademicSessionCreateWithoutUsersInput, AcademicSessionUncheckedCreateWithoutUsersInput>
    where?: AcademicSessionWhereInput
  }

  export type AcademicSessionUpdateToOneWithWhereWithoutUsersInput = {
    where?: AcademicSessionWhereInput
    data: XOR<AcademicSessionUpdateWithoutUsersInput, AcademicSessionUncheckedUpdateWithoutUsersInput>
  }

  export type AcademicSessionUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    startsOn?: DateTimeFieldUpdateOperationsInput | Date | string
    endsOn?: DateTimeFieldUpdateOperationsInput | Date | string
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
  }

  export type AcademicSessionUncheckedUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    startsOn?: DateTimeFieldUpdateOperationsInput | Date | string
    endsOn?: DateTimeFieldUpdateOperationsInput | Date | string
    isCurrent?: BoolFieldUpdateOperationsInput | boolean
  }

  export type GenerationUpsertWithWhereUniqueWithoutUserInput = {
    where: GenerationWhereUniqueInput
    update: XOR<GenerationUpdateWithoutUserInput, GenerationUncheckedUpdateWithoutUserInput>
    create: XOR<GenerationCreateWithoutUserInput, GenerationUncheckedCreateWithoutUserInput>
  }

  export type GenerationUpdateWithWhereUniqueWithoutUserInput = {
    where: GenerationWhereUniqueInput
    data: XOR<GenerationUpdateWithoutUserInput, GenerationUncheckedUpdateWithoutUserInput>
  }

  export type GenerationUpdateManyWithWhereWithoutUserInput = {
    where: GenerationScalarWhereInput
    data: XOR<GenerationUpdateManyMutationInput, GenerationUncheckedUpdateManyWithoutUserInput>
  }

  export type GenerationScalarWhereInput = {
    AND?: GenerationScalarWhereInput | GenerationScalarWhereInput[]
    OR?: GenerationScalarWhereInput[]
    NOT?: GenerationScalarWhereInput | GenerationScalarWhereInput[]
    id?: UuidFilter<"Generation"> | string
    studentId?: StringNullableFilter<"Generation"> | string | null
    title?: StringNullableFilter<"Generation"> | string | null
    prompt?: StringFilter<"Generation"> | string
    intent?: StringFilter<"Generation"> | string
    relateToDepartment?: BoolNullableFilter<"Generation"> | boolean | null
    formatting?: JsonFilter<"Generation">
    refinementCount?: IntNullableFilter<"Generation"> | number | null
    maxRefinements?: IntNullableFilter<"Generation"> | number | null
    isCurrent?: BoolNullableFilter<"Generation"> | boolean | null
    createdAt?: DateTimeNullableFilter<"Generation"> | Date | string | null
    updatedAt?: DateTimeNullableFilter<"Generation"> | Date | string | null
    generatedContent?: StringFilter<"Generation"> | string
    status?: EnumStatusFilter<"Generation"> | $Enums.Status
    modelId?: StringNullableFilter<"Generation"> | string | null
    evidenceState?: StringNullableFilter<"Generation"> | string | null
    inputTokens?: IntNullableFilter<"Generation"> | number | null
    outputTokens?: IntNullableFilter<"Generation"> | number | null
    costUsd?: DecimalNullableFilter<"Generation"> | Decimal | DecimalJsLike | number | string | null
  }

  export type ConsentRecordUpsertWithWhereUniqueWithoutUserInput = {
    where: ConsentRecordWhereUniqueInput
    update: XOR<ConsentRecordUpdateWithoutUserInput, ConsentRecordUncheckedUpdateWithoutUserInput>
    create: XOR<ConsentRecordCreateWithoutUserInput, ConsentRecordUncheckedCreateWithoutUserInput>
  }

  export type ConsentRecordUpdateWithWhereUniqueWithoutUserInput = {
    where: ConsentRecordWhereUniqueInput
    data: XOR<ConsentRecordUpdateWithoutUserInput, ConsentRecordUncheckedUpdateWithoutUserInput>
  }

  export type ConsentRecordUpdateManyWithWhereWithoutUserInput = {
    where: ConsentRecordScalarWhereInput
    data: XOR<ConsentRecordUpdateManyMutationInput, ConsentRecordUncheckedUpdateManyWithoutUserInput>
  }

  export type ConsentRecordScalarWhereInput = {
    AND?: ConsentRecordScalarWhereInput | ConsentRecordScalarWhereInput[]
    OR?: ConsentRecordScalarWhereInput[]
    NOT?: ConsentRecordScalarWhereInput | ConsentRecordScalarWhereInput[]
    id?: StringFilter<"ConsentRecord"> | string
    userId?: StringNullableFilter<"ConsentRecord"> | string | null
    anonymousId?: StringNullableFilter<"ConsentRecord"> | string | null
    document?: EnumConsentDocumentFilter<"ConsentRecord"> | $Enums.ConsentDocument
    version?: StringFilter<"ConsentRecord"> | string
    accepted?: BoolFilter<"ConsentRecord"> | boolean
    acceptedAt?: DateTimeFilter<"ConsentRecord"> | Date | string
    ipHash?: StringNullableFilter<"ConsentRecord"> | string | null
    userAgent?: StringNullableFilter<"ConsentRecord"> | string | null
  }

  export type GuardianConsentUpsertWithoutUserInput = {
    update: XOR<GuardianConsentUpdateWithoutUserInput, GuardianConsentUncheckedUpdateWithoutUserInput>
    create: XOR<GuardianConsentCreateWithoutUserInput, GuardianConsentUncheckedCreateWithoutUserInput>
    where?: GuardianConsentWhereInput
  }

  export type GuardianConsentUpdateToOneWithWhereWithoutUserInput = {
    where?: GuardianConsentWhereInput
    data: XOR<GuardianConsentUpdateWithoutUserInput, GuardianConsentUncheckedUpdateWithoutUserInput>
  }

  export type GuardianConsentUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    guardianEmail?: StringFieldUpdateOperationsInput | string
    status?: EnumGuardianStatusFieldUpdateOperationsInput | $Enums.GuardianStatus
    tokenHash?: StringFieldUpdateOperationsInput | string
    requestedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    respondedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type GuardianConsentUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    guardianEmail?: StringFieldUpdateOperationsInput | string
    status?: EnumGuardianStatusFieldUpdateOperationsInput | $Enums.GuardianStatus
    tokenHash?: StringFieldUpdateOperationsInput | string
    requestedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    respondedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SourceUpsertWithWhereUniqueWithoutOwnerInput = {
    where: SourceWhereUniqueInput
    update: XOR<SourceUpdateWithoutOwnerInput, SourceUncheckedUpdateWithoutOwnerInput>
    create: XOR<SourceCreateWithoutOwnerInput, SourceUncheckedCreateWithoutOwnerInput>
  }

  export type SourceUpdateWithWhereUniqueWithoutOwnerInput = {
    where: SourceWhereUniqueInput
    data: XOR<SourceUpdateWithoutOwnerInput, SourceUncheckedUpdateWithoutOwnerInput>
  }

  export type SourceUpdateManyWithWhereWithoutOwnerInput = {
    where: SourceScalarWhereInput
    data: XOR<SourceUpdateManyMutationInput, SourceUncheckedUpdateManyWithoutOwnerInput>
  }

  export type SourceScalarWhereInput = {
    AND?: SourceScalarWhereInput | SourceScalarWhereInput[]
    OR?: SourceScalarWhereInput[]
    NOT?: SourceScalarWhereInput | SourceScalarWhereInput[]
    id?: StringFilter<"Source"> | string
    ownerId?: StringNullableFilter<"Source"> | string | null
    title?: StringFilter<"Source"> | string
    origin?: EnumSourceOriginFilter<"Source"> | $Enums.SourceOrigin
    authorityClass?: EnumAuthorityClassFilter<"Source"> | $Enums.AuthorityClass
    reviewStatus?: EnumReviewStatusFilter<"Source"> | $Enums.ReviewStatus
    reviewedBy?: StringNullableFilter<"Source"> | string | null
    reviewedAt?: DateTimeNullableFilter<"Source"> | Date | string | null
    courseCode?: StringNullableFilter<"Source"> | string | null
    instructorName?: StringNullableFilter<"Source"> | string | null
    lectureTitle?: StringNullableFilter<"Source"> | string | null
    weekNumber?: IntNullableFilter<"Source"> | number | null
    academicSession?: StringNullableFilter<"Source"> | string | null
    r2Key?: StringFilter<"Source"> | string
    checksum?: StringFilter<"Source"> | string
    version?: IntFilter<"Source"> | number
    supersededById?: StringNullableFilter<"Source"> | string | null
    indexedAt?: DateTimeNullableFilter<"Source"> | Date | string | null
    createdAt?: DateTimeFilter<"Source"> | Date | string
    updatedAt?: DateTimeFilter<"Source"> | Date | string
  }

  export type ConversationUpsertWithWhereUniqueWithoutUserInput = {
    where: ConversationWhereUniqueInput
    update: XOR<ConversationUpdateWithoutUserInput, ConversationUncheckedUpdateWithoutUserInput>
    create: XOR<ConversationCreateWithoutUserInput, ConversationUncheckedCreateWithoutUserInput>
  }

  export type ConversationUpdateWithWhereUniqueWithoutUserInput = {
    where: ConversationWhereUniqueInput
    data: XOR<ConversationUpdateWithoutUserInput, ConversationUncheckedUpdateWithoutUserInput>
  }

  export type ConversationUpdateManyWithWhereWithoutUserInput = {
    where: ConversationScalarWhereInput
    data: XOR<ConversationUpdateManyMutationInput, ConversationUncheckedUpdateManyWithoutUserInput>
  }

  export type ConversationScalarWhereInput = {
    AND?: ConversationScalarWhereInput | ConversationScalarWhereInput[]
    OR?: ConversationScalarWhereInput[]
    NOT?: ConversationScalarWhereInput | ConversationScalarWhereInput[]
    id?: StringFilter<"Conversation"> | string
    userId?: StringFilter<"Conversation"> | string
    title?: StringNullableFilter<"Conversation"> | string | null
    courseCode?: StringNullableFilter<"Conversation"> | string | null
    createdAt?: DateTimeFilter<"Conversation"> | Date | string
    updatedAt?: DateTimeFilter<"Conversation"> | Date | string
  }

  export type UserCreateWithoutGuardianInput = {
    clerkId: string
    email: string
    username: string
    university?: string | null
    department: string
    level: $Enums.AcademicLevel
    levelConfirmedAt?: Date | string | null
    dateOfBirth: Date | string
    ageCategory: $Enums.AgeCategory
    guardianRequired?: boolean
    planTier?: string | null
    generationsUsed?: number
    isWaitlisted?: boolean
    createdAt?: Date | string | null
    levelSession?: AcademicSessionCreateNestedOneWithoutUsersInput
    generations?: GenerationCreateNestedManyWithoutUserInput
    consents?: ConsentRecordCreateNestedManyWithoutUserInput
    sources?: SourceCreateNestedManyWithoutOwnerInput
    conversations?: ConversationCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutGuardianInput = {
    clerkId: string
    email: string
    username: string
    university?: string | null
    department: string
    level: $Enums.AcademicLevel
    levelSessionId?: string | null
    levelConfirmedAt?: Date | string | null
    dateOfBirth: Date | string
    ageCategory: $Enums.AgeCategory
    guardianRequired?: boolean
    planTier?: string | null
    generationsUsed?: number
    isWaitlisted?: boolean
    createdAt?: Date | string | null
    generations?: GenerationUncheckedCreateNestedManyWithoutUserInput
    consents?: ConsentRecordUncheckedCreateNestedManyWithoutUserInput
    sources?: SourceUncheckedCreateNestedManyWithoutOwnerInput
    conversations?: ConversationUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutGuardianInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutGuardianInput, UserUncheckedCreateWithoutGuardianInput>
  }

  export type UserUpsertWithoutGuardianInput = {
    update: XOR<UserUpdateWithoutGuardianInput, UserUncheckedUpdateWithoutGuardianInput>
    create: XOR<UserCreateWithoutGuardianInput, UserUncheckedCreateWithoutGuardianInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutGuardianInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutGuardianInput, UserUncheckedUpdateWithoutGuardianInput>
  }

  export type UserUpdateWithoutGuardianInput = {
    clerkId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    university?: NullableStringFieldUpdateOperationsInput | string | null
    department?: StringFieldUpdateOperationsInput | string
    level?: EnumAcademicLevelFieldUpdateOperationsInput | $Enums.AcademicLevel
    levelConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    ageCategory?: EnumAgeCategoryFieldUpdateOperationsInput | $Enums.AgeCategory
    guardianRequired?: BoolFieldUpdateOperationsInput | boolean
    planTier?: NullableStringFieldUpdateOperationsInput | string | null
    generationsUsed?: IntFieldUpdateOperationsInput | number
    isWaitlisted?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    levelSession?: AcademicSessionUpdateOneWithoutUsersNestedInput
    generations?: GenerationUpdateManyWithoutUserNestedInput
    consents?: ConsentRecordUpdateManyWithoutUserNestedInput
    sources?: SourceUpdateManyWithoutOwnerNestedInput
    conversations?: ConversationUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutGuardianInput = {
    clerkId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    university?: NullableStringFieldUpdateOperationsInput | string | null
    department?: StringFieldUpdateOperationsInput | string
    level?: EnumAcademicLevelFieldUpdateOperationsInput | $Enums.AcademicLevel
    levelSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    levelConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    ageCategory?: EnumAgeCategoryFieldUpdateOperationsInput | $Enums.AgeCategory
    guardianRequired?: BoolFieldUpdateOperationsInput | boolean
    planTier?: NullableStringFieldUpdateOperationsInput | string | null
    generationsUsed?: IntFieldUpdateOperationsInput | number
    isWaitlisted?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    generations?: GenerationUncheckedUpdateManyWithoutUserNestedInput
    consents?: ConsentRecordUncheckedUpdateManyWithoutUserNestedInput
    sources?: SourceUncheckedUpdateManyWithoutOwnerNestedInput
    conversations?: ConversationUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutConsentsInput = {
    clerkId: string
    email: string
    username: string
    university?: string | null
    department: string
    level: $Enums.AcademicLevel
    levelConfirmedAt?: Date | string | null
    dateOfBirth: Date | string
    ageCategory: $Enums.AgeCategory
    guardianRequired?: boolean
    planTier?: string | null
    generationsUsed?: number
    isWaitlisted?: boolean
    createdAt?: Date | string | null
    levelSession?: AcademicSessionCreateNestedOneWithoutUsersInput
    generations?: GenerationCreateNestedManyWithoutUserInput
    guardian?: GuardianConsentCreateNestedOneWithoutUserInput
    sources?: SourceCreateNestedManyWithoutOwnerInput
    conversations?: ConversationCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutConsentsInput = {
    clerkId: string
    email: string
    username: string
    university?: string | null
    department: string
    level: $Enums.AcademicLevel
    levelSessionId?: string | null
    levelConfirmedAt?: Date | string | null
    dateOfBirth: Date | string
    ageCategory: $Enums.AgeCategory
    guardianRequired?: boolean
    planTier?: string | null
    generationsUsed?: number
    isWaitlisted?: boolean
    createdAt?: Date | string | null
    generations?: GenerationUncheckedCreateNestedManyWithoutUserInput
    guardian?: GuardianConsentUncheckedCreateNestedOneWithoutUserInput
    sources?: SourceUncheckedCreateNestedManyWithoutOwnerInput
    conversations?: ConversationUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutConsentsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutConsentsInput, UserUncheckedCreateWithoutConsentsInput>
  }

  export type UserUpsertWithoutConsentsInput = {
    update: XOR<UserUpdateWithoutConsentsInput, UserUncheckedUpdateWithoutConsentsInput>
    create: XOR<UserCreateWithoutConsentsInput, UserUncheckedCreateWithoutConsentsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutConsentsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutConsentsInput, UserUncheckedUpdateWithoutConsentsInput>
  }

  export type UserUpdateWithoutConsentsInput = {
    clerkId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    university?: NullableStringFieldUpdateOperationsInput | string | null
    department?: StringFieldUpdateOperationsInput | string
    level?: EnumAcademicLevelFieldUpdateOperationsInput | $Enums.AcademicLevel
    levelConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    ageCategory?: EnumAgeCategoryFieldUpdateOperationsInput | $Enums.AgeCategory
    guardianRequired?: BoolFieldUpdateOperationsInput | boolean
    planTier?: NullableStringFieldUpdateOperationsInput | string | null
    generationsUsed?: IntFieldUpdateOperationsInput | number
    isWaitlisted?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    levelSession?: AcademicSessionUpdateOneWithoutUsersNestedInput
    generations?: GenerationUpdateManyWithoutUserNestedInput
    guardian?: GuardianConsentUpdateOneWithoutUserNestedInput
    sources?: SourceUpdateManyWithoutOwnerNestedInput
    conversations?: ConversationUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutConsentsInput = {
    clerkId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    university?: NullableStringFieldUpdateOperationsInput | string | null
    department?: StringFieldUpdateOperationsInput | string
    level?: EnumAcademicLevelFieldUpdateOperationsInput | $Enums.AcademicLevel
    levelSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    levelConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    ageCategory?: EnumAgeCategoryFieldUpdateOperationsInput | $Enums.AgeCategory
    guardianRequired?: BoolFieldUpdateOperationsInput | boolean
    planTier?: NullableStringFieldUpdateOperationsInput | string | null
    generationsUsed?: IntFieldUpdateOperationsInput | number
    isWaitlisted?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    generations?: GenerationUncheckedUpdateManyWithoutUserNestedInput
    guardian?: GuardianConsentUncheckedUpdateOneWithoutUserNestedInput
    sources?: SourceUncheckedUpdateManyWithoutOwnerNestedInput
    conversations?: ConversationUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutGenerationsInput = {
    clerkId: string
    email: string
    username: string
    university?: string | null
    department: string
    level: $Enums.AcademicLevel
    levelConfirmedAt?: Date | string | null
    dateOfBirth: Date | string
    ageCategory: $Enums.AgeCategory
    guardianRequired?: boolean
    planTier?: string | null
    generationsUsed?: number
    isWaitlisted?: boolean
    createdAt?: Date | string | null
    levelSession?: AcademicSessionCreateNestedOneWithoutUsersInput
    consents?: ConsentRecordCreateNestedManyWithoutUserInput
    guardian?: GuardianConsentCreateNestedOneWithoutUserInput
    sources?: SourceCreateNestedManyWithoutOwnerInput
    conversations?: ConversationCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutGenerationsInput = {
    clerkId: string
    email: string
    username: string
    university?: string | null
    department: string
    level: $Enums.AcademicLevel
    levelSessionId?: string | null
    levelConfirmedAt?: Date | string | null
    dateOfBirth: Date | string
    ageCategory: $Enums.AgeCategory
    guardianRequired?: boolean
    planTier?: string | null
    generationsUsed?: number
    isWaitlisted?: boolean
    createdAt?: Date | string | null
    consents?: ConsentRecordUncheckedCreateNestedManyWithoutUserInput
    guardian?: GuardianConsentUncheckedCreateNestedOneWithoutUserInput
    sources?: SourceUncheckedCreateNestedManyWithoutOwnerInput
    conversations?: ConversationUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutGenerationsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutGenerationsInput, UserUncheckedCreateWithoutGenerationsInput>
  }

  export type ResponseProvenanceCreateWithoutGenerationInput = {
    id?: string
    sectionPath?: string | null
    claim: string
    authorityClass: $Enums.AuthorityClass
    chunkRef?: string | null
    supportingQuote?: string | null
    verification?: $Enums.VerificationStatus
    overlapScore?: number | null
    conflictGroupId?: string | null
    userVisibleLabel: string
    createdAt?: Date | string
    source?: SourceCreateNestedOneWithoutProvenanceInput
    message?: MessageCreateNestedOneWithoutProvenanceInput
  }

  export type ResponseProvenanceUncheckedCreateWithoutGenerationInput = {
    id?: string
    sectionPath?: string | null
    claim: string
    authorityClass: $Enums.AuthorityClass
    sourceId?: string | null
    chunkRef?: string | null
    supportingQuote?: string | null
    verification?: $Enums.VerificationStatus
    overlapScore?: number | null
    conflictGroupId?: string | null
    userVisibleLabel: string
    createdAt?: Date | string
    messageId?: string | null
  }

  export type ResponseProvenanceCreateOrConnectWithoutGenerationInput = {
    where: ResponseProvenanceWhereUniqueInput
    create: XOR<ResponseProvenanceCreateWithoutGenerationInput, ResponseProvenanceUncheckedCreateWithoutGenerationInput>
  }

  export type ResponseProvenanceCreateManyGenerationInputEnvelope = {
    data: ResponseProvenanceCreateManyGenerationInput | ResponseProvenanceCreateManyGenerationInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutGenerationsInput = {
    update: XOR<UserUpdateWithoutGenerationsInput, UserUncheckedUpdateWithoutGenerationsInput>
    create: XOR<UserCreateWithoutGenerationsInput, UserUncheckedCreateWithoutGenerationsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutGenerationsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutGenerationsInput, UserUncheckedUpdateWithoutGenerationsInput>
  }

  export type UserUpdateWithoutGenerationsInput = {
    clerkId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    university?: NullableStringFieldUpdateOperationsInput | string | null
    department?: StringFieldUpdateOperationsInput | string
    level?: EnumAcademicLevelFieldUpdateOperationsInput | $Enums.AcademicLevel
    levelConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    ageCategory?: EnumAgeCategoryFieldUpdateOperationsInput | $Enums.AgeCategory
    guardianRequired?: BoolFieldUpdateOperationsInput | boolean
    planTier?: NullableStringFieldUpdateOperationsInput | string | null
    generationsUsed?: IntFieldUpdateOperationsInput | number
    isWaitlisted?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    levelSession?: AcademicSessionUpdateOneWithoutUsersNestedInput
    consents?: ConsentRecordUpdateManyWithoutUserNestedInput
    guardian?: GuardianConsentUpdateOneWithoutUserNestedInput
    sources?: SourceUpdateManyWithoutOwnerNestedInput
    conversations?: ConversationUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutGenerationsInput = {
    clerkId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    university?: NullableStringFieldUpdateOperationsInput | string | null
    department?: StringFieldUpdateOperationsInput | string
    level?: EnumAcademicLevelFieldUpdateOperationsInput | $Enums.AcademicLevel
    levelSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    levelConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    ageCategory?: EnumAgeCategoryFieldUpdateOperationsInput | $Enums.AgeCategory
    guardianRequired?: BoolFieldUpdateOperationsInput | boolean
    planTier?: NullableStringFieldUpdateOperationsInput | string | null
    generationsUsed?: IntFieldUpdateOperationsInput | number
    isWaitlisted?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    consents?: ConsentRecordUncheckedUpdateManyWithoutUserNestedInput
    guardian?: GuardianConsentUncheckedUpdateOneWithoutUserNestedInput
    sources?: SourceUncheckedUpdateManyWithoutOwnerNestedInput
    conversations?: ConversationUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ResponseProvenanceUpsertWithWhereUniqueWithoutGenerationInput = {
    where: ResponseProvenanceWhereUniqueInput
    update: XOR<ResponseProvenanceUpdateWithoutGenerationInput, ResponseProvenanceUncheckedUpdateWithoutGenerationInput>
    create: XOR<ResponseProvenanceCreateWithoutGenerationInput, ResponseProvenanceUncheckedCreateWithoutGenerationInput>
  }

  export type ResponseProvenanceUpdateWithWhereUniqueWithoutGenerationInput = {
    where: ResponseProvenanceWhereUniqueInput
    data: XOR<ResponseProvenanceUpdateWithoutGenerationInput, ResponseProvenanceUncheckedUpdateWithoutGenerationInput>
  }

  export type ResponseProvenanceUpdateManyWithWhereWithoutGenerationInput = {
    where: ResponseProvenanceScalarWhereInput
    data: XOR<ResponseProvenanceUpdateManyMutationInput, ResponseProvenanceUncheckedUpdateManyWithoutGenerationInput>
  }

  export type ResponseProvenanceScalarWhereInput = {
    AND?: ResponseProvenanceScalarWhereInput | ResponseProvenanceScalarWhereInput[]
    OR?: ResponseProvenanceScalarWhereInput[]
    NOT?: ResponseProvenanceScalarWhereInput | ResponseProvenanceScalarWhereInput[]
    id?: StringFilter<"ResponseProvenance"> | string
    generationId?: UuidFilter<"ResponseProvenance"> | string
    sectionPath?: StringNullableFilter<"ResponseProvenance"> | string | null
    claim?: StringFilter<"ResponseProvenance"> | string
    authorityClass?: EnumAuthorityClassFilter<"ResponseProvenance"> | $Enums.AuthorityClass
    sourceId?: StringNullableFilter<"ResponseProvenance"> | string | null
    chunkRef?: StringNullableFilter<"ResponseProvenance"> | string | null
    supportingQuote?: StringNullableFilter<"ResponseProvenance"> | string | null
    verification?: EnumVerificationStatusFilter<"ResponseProvenance"> | $Enums.VerificationStatus
    overlapScore?: FloatNullableFilter<"ResponseProvenance"> | number | null
    conflictGroupId?: StringNullableFilter<"ResponseProvenance"> | string | null
    userVisibleLabel?: StringFilter<"ResponseProvenance"> | string
    createdAt?: DateTimeFilter<"ResponseProvenance"> | Date | string
    messageId?: StringNullableFilter<"ResponseProvenance"> | string | null
  }

  export type UserCreateWithoutSourcesInput = {
    clerkId: string
    email: string
    username: string
    university?: string | null
    department: string
    level: $Enums.AcademicLevel
    levelConfirmedAt?: Date | string | null
    dateOfBirth: Date | string
    ageCategory: $Enums.AgeCategory
    guardianRequired?: boolean
    planTier?: string | null
    generationsUsed?: number
    isWaitlisted?: boolean
    createdAt?: Date | string | null
    levelSession?: AcademicSessionCreateNestedOneWithoutUsersInput
    generations?: GenerationCreateNestedManyWithoutUserInput
    consents?: ConsentRecordCreateNestedManyWithoutUserInput
    guardian?: GuardianConsentCreateNestedOneWithoutUserInput
    conversations?: ConversationCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutSourcesInput = {
    clerkId: string
    email: string
    username: string
    university?: string | null
    department: string
    level: $Enums.AcademicLevel
    levelSessionId?: string | null
    levelConfirmedAt?: Date | string | null
    dateOfBirth: Date | string
    ageCategory: $Enums.AgeCategory
    guardianRequired?: boolean
    planTier?: string | null
    generationsUsed?: number
    isWaitlisted?: boolean
    createdAt?: Date | string | null
    generations?: GenerationUncheckedCreateNestedManyWithoutUserInput
    consents?: ConsentRecordUncheckedCreateNestedManyWithoutUserInput
    guardian?: GuardianConsentUncheckedCreateNestedOneWithoutUserInput
    conversations?: ConversationUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutSourcesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSourcesInput, UserUncheckedCreateWithoutSourcesInput>
  }

  export type ResponseProvenanceCreateWithoutSourceInput = {
    id?: string
    sectionPath?: string | null
    claim: string
    authorityClass: $Enums.AuthorityClass
    chunkRef?: string | null
    supportingQuote?: string | null
    verification?: $Enums.VerificationStatus
    overlapScore?: number | null
    conflictGroupId?: string | null
    userVisibleLabel: string
    createdAt?: Date | string
    generation: GenerationCreateNestedOneWithoutProvenanceInput
    message?: MessageCreateNestedOneWithoutProvenanceInput
  }

  export type ResponseProvenanceUncheckedCreateWithoutSourceInput = {
    id?: string
    generationId: string
    sectionPath?: string | null
    claim: string
    authorityClass: $Enums.AuthorityClass
    chunkRef?: string | null
    supportingQuote?: string | null
    verification?: $Enums.VerificationStatus
    overlapScore?: number | null
    conflictGroupId?: string | null
    userVisibleLabel: string
    createdAt?: Date | string
    messageId?: string | null
  }

  export type ResponseProvenanceCreateOrConnectWithoutSourceInput = {
    where: ResponseProvenanceWhereUniqueInput
    create: XOR<ResponseProvenanceCreateWithoutSourceInput, ResponseProvenanceUncheckedCreateWithoutSourceInput>
  }

  export type ResponseProvenanceCreateManySourceInputEnvelope = {
    data: ResponseProvenanceCreateManySourceInput | ResponseProvenanceCreateManySourceInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutSourcesInput = {
    update: XOR<UserUpdateWithoutSourcesInput, UserUncheckedUpdateWithoutSourcesInput>
    create: XOR<UserCreateWithoutSourcesInput, UserUncheckedCreateWithoutSourcesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSourcesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSourcesInput, UserUncheckedUpdateWithoutSourcesInput>
  }

  export type UserUpdateWithoutSourcesInput = {
    clerkId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    university?: NullableStringFieldUpdateOperationsInput | string | null
    department?: StringFieldUpdateOperationsInput | string
    level?: EnumAcademicLevelFieldUpdateOperationsInput | $Enums.AcademicLevel
    levelConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    ageCategory?: EnumAgeCategoryFieldUpdateOperationsInput | $Enums.AgeCategory
    guardianRequired?: BoolFieldUpdateOperationsInput | boolean
    planTier?: NullableStringFieldUpdateOperationsInput | string | null
    generationsUsed?: IntFieldUpdateOperationsInput | number
    isWaitlisted?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    levelSession?: AcademicSessionUpdateOneWithoutUsersNestedInput
    generations?: GenerationUpdateManyWithoutUserNestedInput
    consents?: ConsentRecordUpdateManyWithoutUserNestedInput
    guardian?: GuardianConsentUpdateOneWithoutUserNestedInput
    conversations?: ConversationUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutSourcesInput = {
    clerkId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    university?: NullableStringFieldUpdateOperationsInput | string | null
    department?: StringFieldUpdateOperationsInput | string
    level?: EnumAcademicLevelFieldUpdateOperationsInput | $Enums.AcademicLevel
    levelSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    levelConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    ageCategory?: EnumAgeCategoryFieldUpdateOperationsInput | $Enums.AgeCategory
    guardianRequired?: BoolFieldUpdateOperationsInput | boolean
    planTier?: NullableStringFieldUpdateOperationsInput | string | null
    generationsUsed?: IntFieldUpdateOperationsInput | number
    isWaitlisted?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    generations?: GenerationUncheckedUpdateManyWithoutUserNestedInput
    consents?: ConsentRecordUncheckedUpdateManyWithoutUserNestedInput
    guardian?: GuardianConsentUncheckedUpdateOneWithoutUserNestedInput
    conversations?: ConversationUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ResponseProvenanceUpsertWithWhereUniqueWithoutSourceInput = {
    where: ResponseProvenanceWhereUniqueInput
    update: XOR<ResponseProvenanceUpdateWithoutSourceInput, ResponseProvenanceUncheckedUpdateWithoutSourceInput>
    create: XOR<ResponseProvenanceCreateWithoutSourceInput, ResponseProvenanceUncheckedCreateWithoutSourceInput>
  }

  export type ResponseProvenanceUpdateWithWhereUniqueWithoutSourceInput = {
    where: ResponseProvenanceWhereUniqueInput
    data: XOR<ResponseProvenanceUpdateWithoutSourceInput, ResponseProvenanceUncheckedUpdateWithoutSourceInput>
  }

  export type ResponseProvenanceUpdateManyWithWhereWithoutSourceInput = {
    where: ResponseProvenanceScalarWhereInput
    data: XOR<ResponseProvenanceUpdateManyMutationInput, ResponseProvenanceUncheckedUpdateManyWithoutSourceInput>
  }

  export type GenerationCreateWithoutProvenanceInput = {
    id?: string
    title?: string | null
    prompt: string
    intent: string
    relateToDepartment?: boolean | null
    formatting: JsonNullValueInput | InputJsonValue
    refinementCount?: number | null
    maxRefinements?: number | null
    isCurrent?: boolean | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    generatedContent: string
    status?: $Enums.Status
    modelId?: string | null
    evidenceState?: string | null
    inputTokens?: number | null
    outputTokens?: number | null
    costUsd?: Decimal | DecimalJsLike | number | string | null
    user?: UserCreateNestedOneWithoutGenerationsInput
  }

  export type GenerationUncheckedCreateWithoutProvenanceInput = {
    id?: string
    studentId?: string | null
    title?: string | null
    prompt: string
    intent: string
    relateToDepartment?: boolean | null
    formatting: JsonNullValueInput | InputJsonValue
    refinementCount?: number | null
    maxRefinements?: number | null
    isCurrent?: boolean | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    generatedContent: string
    status?: $Enums.Status
    modelId?: string | null
    evidenceState?: string | null
    inputTokens?: number | null
    outputTokens?: number | null
    costUsd?: Decimal | DecimalJsLike | number | string | null
  }

  export type GenerationCreateOrConnectWithoutProvenanceInput = {
    where: GenerationWhereUniqueInput
    create: XOR<GenerationCreateWithoutProvenanceInput, GenerationUncheckedCreateWithoutProvenanceInput>
  }

  export type SourceCreateWithoutProvenanceInput = {
    id?: string
    title: string
    origin: $Enums.SourceOrigin
    authorityClass?: $Enums.AuthorityClass
    reviewStatus?: $Enums.ReviewStatus
    reviewedBy?: string | null
    reviewedAt?: Date | string | null
    courseCode?: string | null
    instructorName?: string | null
    lectureTitle?: string | null
    weekNumber?: number | null
    academicSession?: string | null
    r2Key: string
    checksum: string
    version?: number
    supersededById?: string | null
    indexedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    owner?: UserCreateNestedOneWithoutSourcesInput
  }

  export type SourceUncheckedCreateWithoutProvenanceInput = {
    id?: string
    ownerId?: string | null
    title: string
    origin: $Enums.SourceOrigin
    authorityClass?: $Enums.AuthorityClass
    reviewStatus?: $Enums.ReviewStatus
    reviewedBy?: string | null
    reviewedAt?: Date | string | null
    courseCode?: string | null
    instructorName?: string | null
    lectureTitle?: string | null
    weekNumber?: number | null
    academicSession?: string | null
    r2Key: string
    checksum: string
    version?: number
    supersededById?: string | null
    indexedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SourceCreateOrConnectWithoutProvenanceInput = {
    where: SourceWhereUniqueInput
    create: XOR<SourceCreateWithoutProvenanceInput, SourceUncheckedCreateWithoutProvenanceInput>
  }

  export type MessageCreateWithoutProvenanceInput = {
    id?: string
    role: string
    content: string
    status?: $Enums.Status
    evidenceState?: string | null
    modelId?: string | null
    inputTokens?: number | null
    outputTokens?: number | null
    costUsd?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    conversation: ConversationCreateNestedOneWithoutMessagesInput
  }

  export type MessageUncheckedCreateWithoutProvenanceInput = {
    id?: string
    conversationId: string
    role: string
    content: string
    status?: $Enums.Status
    evidenceState?: string | null
    modelId?: string | null
    inputTokens?: number | null
    outputTokens?: number | null
    costUsd?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
  }

  export type MessageCreateOrConnectWithoutProvenanceInput = {
    where: MessageWhereUniqueInput
    create: XOR<MessageCreateWithoutProvenanceInput, MessageUncheckedCreateWithoutProvenanceInput>
  }

  export type GenerationUpsertWithoutProvenanceInput = {
    update: XOR<GenerationUpdateWithoutProvenanceInput, GenerationUncheckedUpdateWithoutProvenanceInput>
    create: XOR<GenerationCreateWithoutProvenanceInput, GenerationUncheckedCreateWithoutProvenanceInput>
    where?: GenerationWhereInput
  }

  export type GenerationUpdateToOneWithWhereWithoutProvenanceInput = {
    where?: GenerationWhereInput
    data: XOR<GenerationUpdateWithoutProvenanceInput, GenerationUncheckedUpdateWithoutProvenanceInput>
  }

  export type GenerationUpdateWithoutProvenanceInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    prompt?: StringFieldUpdateOperationsInput | string
    intent?: StringFieldUpdateOperationsInput | string
    relateToDepartment?: NullableBoolFieldUpdateOperationsInput | boolean | null
    formatting?: JsonNullValueInput | InputJsonValue
    refinementCount?: NullableIntFieldUpdateOperationsInput | number | null
    maxRefinements?: NullableIntFieldUpdateOperationsInput | number | null
    isCurrent?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    generatedContent?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    user?: UserUpdateOneWithoutGenerationsNestedInput
  }

  export type GenerationUncheckedUpdateWithoutProvenanceInput = {
    id?: StringFieldUpdateOperationsInput | string
    studentId?: NullableStringFieldUpdateOperationsInput | string | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    prompt?: StringFieldUpdateOperationsInput | string
    intent?: StringFieldUpdateOperationsInput | string
    relateToDepartment?: NullableBoolFieldUpdateOperationsInput | boolean | null
    formatting?: JsonNullValueInput | InputJsonValue
    refinementCount?: NullableIntFieldUpdateOperationsInput | number | null
    maxRefinements?: NullableIntFieldUpdateOperationsInput | number | null
    isCurrent?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    generatedContent?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type SourceUpsertWithoutProvenanceInput = {
    update: XOR<SourceUpdateWithoutProvenanceInput, SourceUncheckedUpdateWithoutProvenanceInput>
    create: XOR<SourceCreateWithoutProvenanceInput, SourceUncheckedCreateWithoutProvenanceInput>
    where?: SourceWhereInput
  }

  export type SourceUpdateToOneWithWhereWithoutProvenanceInput = {
    where?: SourceWhereInput
    data: XOR<SourceUpdateWithoutProvenanceInput, SourceUncheckedUpdateWithoutProvenanceInput>
  }

  export type SourceUpdateWithoutProvenanceInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    origin?: EnumSourceOriginFieldUpdateOperationsInput | $Enums.SourceOrigin
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    reviewStatus?: EnumReviewStatusFieldUpdateOperationsInput | $Enums.ReviewStatus
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    instructorName?: NullableStringFieldUpdateOperationsInput | string | null
    lectureTitle?: NullableStringFieldUpdateOperationsInput | string | null
    weekNumber?: NullableIntFieldUpdateOperationsInput | number | null
    academicSession?: NullableStringFieldUpdateOperationsInput | string | null
    r2Key?: StringFieldUpdateOperationsInput | string
    checksum?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    supersededById?: NullableStringFieldUpdateOperationsInput | string | null
    indexedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    owner?: UserUpdateOneWithoutSourcesNestedInput
  }

  export type SourceUncheckedUpdateWithoutProvenanceInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerId?: NullableStringFieldUpdateOperationsInput | string | null
    title?: StringFieldUpdateOperationsInput | string
    origin?: EnumSourceOriginFieldUpdateOperationsInput | $Enums.SourceOrigin
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    reviewStatus?: EnumReviewStatusFieldUpdateOperationsInput | $Enums.ReviewStatus
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    instructorName?: NullableStringFieldUpdateOperationsInput | string | null
    lectureTitle?: NullableStringFieldUpdateOperationsInput | string | null
    weekNumber?: NullableIntFieldUpdateOperationsInput | number | null
    academicSession?: NullableStringFieldUpdateOperationsInput | string | null
    r2Key?: StringFieldUpdateOperationsInput | string
    checksum?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    supersededById?: NullableStringFieldUpdateOperationsInput | string | null
    indexedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MessageUpsertWithoutProvenanceInput = {
    update: XOR<MessageUpdateWithoutProvenanceInput, MessageUncheckedUpdateWithoutProvenanceInput>
    create: XOR<MessageCreateWithoutProvenanceInput, MessageUncheckedCreateWithoutProvenanceInput>
    where?: MessageWhereInput
  }

  export type MessageUpdateToOneWithWhereWithoutProvenanceInput = {
    where?: MessageWhereInput
    data: XOR<MessageUpdateWithoutProvenanceInput, MessageUncheckedUpdateWithoutProvenanceInput>
  }

  export type MessageUpdateWithoutProvenanceInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    conversation?: ConversationUpdateOneRequiredWithoutMessagesNestedInput
  }

  export type MessageUncheckedUpdateWithoutProvenanceInput = {
    id?: StringFieldUpdateOperationsInput | string
    conversationId?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateWithoutConversationsInput = {
    clerkId: string
    email: string
    username: string
    university?: string | null
    department: string
    level: $Enums.AcademicLevel
    levelConfirmedAt?: Date | string | null
    dateOfBirth: Date | string
    ageCategory: $Enums.AgeCategory
    guardianRequired?: boolean
    planTier?: string | null
    generationsUsed?: number
    isWaitlisted?: boolean
    createdAt?: Date | string | null
    levelSession?: AcademicSessionCreateNestedOneWithoutUsersInput
    generations?: GenerationCreateNestedManyWithoutUserInput
    consents?: ConsentRecordCreateNestedManyWithoutUserInput
    guardian?: GuardianConsentCreateNestedOneWithoutUserInput
    sources?: SourceCreateNestedManyWithoutOwnerInput
  }

  export type UserUncheckedCreateWithoutConversationsInput = {
    clerkId: string
    email: string
    username: string
    university?: string | null
    department: string
    level: $Enums.AcademicLevel
    levelSessionId?: string | null
    levelConfirmedAt?: Date | string | null
    dateOfBirth: Date | string
    ageCategory: $Enums.AgeCategory
    guardianRequired?: boolean
    planTier?: string | null
    generationsUsed?: number
    isWaitlisted?: boolean
    createdAt?: Date | string | null
    generations?: GenerationUncheckedCreateNestedManyWithoutUserInput
    consents?: ConsentRecordUncheckedCreateNestedManyWithoutUserInput
    guardian?: GuardianConsentUncheckedCreateNestedOneWithoutUserInput
    sources?: SourceUncheckedCreateNestedManyWithoutOwnerInput
  }

  export type UserCreateOrConnectWithoutConversationsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutConversationsInput, UserUncheckedCreateWithoutConversationsInput>
  }

  export type MessageCreateWithoutConversationInput = {
    id?: string
    role: string
    content: string
    status?: $Enums.Status
    evidenceState?: string | null
    modelId?: string | null
    inputTokens?: number | null
    outputTokens?: number | null
    costUsd?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    provenance?: ResponseProvenanceCreateNestedManyWithoutMessageInput
  }

  export type MessageUncheckedCreateWithoutConversationInput = {
    id?: string
    role: string
    content: string
    status?: $Enums.Status
    evidenceState?: string | null
    modelId?: string | null
    inputTokens?: number | null
    outputTokens?: number | null
    costUsd?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    provenance?: ResponseProvenanceUncheckedCreateNestedManyWithoutMessageInput
  }

  export type MessageCreateOrConnectWithoutConversationInput = {
    where: MessageWhereUniqueInput
    create: XOR<MessageCreateWithoutConversationInput, MessageUncheckedCreateWithoutConversationInput>
  }

  export type MessageCreateManyConversationInputEnvelope = {
    data: MessageCreateManyConversationInput | MessageCreateManyConversationInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutConversationsInput = {
    update: XOR<UserUpdateWithoutConversationsInput, UserUncheckedUpdateWithoutConversationsInput>
    create: XOR<UserCreateWithoutConversationsInput, UserUncheckedCreateWithoutConversationsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutConversationsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutConversationsInput, UserUncheckedUpdateWithoutConversationsInput>
  }

  export type UserUpdateWithoutConversationsInput = {
    clerkId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    university?: NullableStringFieldUpdateOperationsInput | string | null
    department?: StringFieldUpdateOperationsInput | string
    level?: EnumAcademicLevelFieldUpdateOperationsInput | $Enums.AcademicLevel
    levelConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    ageCategory?: EnumAgeCategoryFieldUpdateOperationsInput | $Enums.AgeCategory
    guardianRequired?: BoolFieldUpdateOperationsInput | boolean
    planTier?: NullableStringFieldUpdateOperationsInput | string | null
    generationsUsed?: IntFieldUpdateOperationsInput | number
    isWaitlisted?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    levelSession?: AcademicSessionUpdateOneWithoutUsersNestedInput
    generations?: GenerationUpdateManyWithoutUserNestedInput
    consents?: ConsentRecordUpdateManyWithoutUserNestedInput
    guardian?: GuardianConsentUpdateOneWithoutUserNestedInput
    sources?: SourceUpdateManyWithoutOwnerNestedInput
  }

  export type UserUncheckedUpdateWithoutConversationsInput = {
    clerkId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    university?: NullableStringFieldUpdateOperationsInput | string | null
    department?: StringFieldUpdateOperationsInput | string
    level?: EnumAcademicLevelFieldUpdateOperationsInput | $Enums.AcademicLevel
    levelSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    levelConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    ageCategory?: EnumAgeCategoryFieldUpdateOperationsInput | $Enums.AgeCategory
    guardianRequired?: BoolFieldUpdateOperationsInput | boolean
    planTier?: NullableStringFieldUpdateOperationsInput | string | null
    generationsUsed?: IntFieldUpdateOperationsInput | number
    isWaitlisted?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    generations?: GenerationUncheckedUpdateManyWithoutUserNestedInput
    consents?: ConsentRecordUncheckedUpdateManyWithoutUserNestedInput
    guardian?: GuardianConsentUncheckedUpdateOneWithoutUserNestedInput
    sources?: SourceUncheckedUpdateManyWithoutOwnerNestedInput
  }

  export type MessageUpsertWithWhereUniqueWithoutConversationInput = {
    where: MessageWhereUniqueInput
    update: XOR<MessageUpdateWithoutConversationInput, MessageUncheckedUpdateWithoutConversationInput>
    create: XOR<MessageCreateWithoutConversationInput, MessageUncheckedCreateWithoutConversationInput>
  }

  export type MessageUpdateWithWhereUniqueWithoutConversationInput = {
    where: MessageWhereUniqueInput
    data: XOR<MessageUpdateWithoutConversationInput, MessageUncheckedUpdateWithoutConversationInput>
  }

  export type MessageUpdateManyWithWhereWithoutConversationInput = {
    where: MessageScalarWhereInput
    data: XOR<MessageUpdateManyMutationInput, MessageUncheckedUpdateManyWithoutConversationInput>
  }

  export type MessageScalarWhereInput = {
    AND?: MessageScalarWhereInput | MessageScalarWhereInput[]
    OR?: MessageScalarWhereInput[]
    NOT?: MessageScalarWhereInput | MessageScalarWhereInput[]
    id?: StringFilter<"Message"> | string
    conversationId?: StringFilter<"Message"> | string
    role?: StringFilter<"Message"> | string
    content?: StringFilter<"Message"> | string
    status?: EnumStatusFilter<"Message"> | $Enums.Status
    evidenceState?: StringNullableFilter<"Message"> | string | null
    modelId?: StringNullableFilter<"Message"> | string | null
    inputTokens?: IntNullableFilter<"Message"> | number | null
    outputTokens?: IntNullableFilter<"Message"> | number | null
    costUsd?: DecimalNullableFilter<"Message"> | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFilter<"Message"> | Date | string
  }

  export type ConversationCreateWithoutMessagesInput = {
    id?: string
    title?: string | null
    courseCode?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutConversationsInput
  }

  export type ConversationUncheckedCreateWithoutMessagesInput = {
    id?: string
    userId: string
    title?: string | null
    courseCode?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ConversationCreateOrConnectWithoutMessagesInput = {
    where: ConversationWhereUniqueInput
    create: XOR<ConversationCreateWithoutMessagesInput, ConversationUncheckedCreateWithoutMessagesInput>
  }

  export type ResponseProvenanceCreateWithoutMessageInput = {
    id?: string
    sectionPath?: string | null
    claim: string
    authorityClass: $Enums.AuthorityClass
    chunkRef?: string | null
    supportingQuote?: string | null
    verification?: $Enums.VerificationStatus
    overlapScore?: number | null
    conflictGroupId?: string | null
    userVisibleLabel: string
    createdAt?: Date | string
    generation: GenerationCreateNestedOneWithoutProvenanceInput
    source?: SourceCreateNestedOneWithoutProvenanceInput
  }

  export type ResponseProvenanceUncheckedCreateWithoutMessageInput = {
    id?: string
    generationId: string
    sectionPath?: string | null
    claim: string
    authorityClass: $Enums.AuthorityClass
    sourceId?: string | null
    chunkRef?: string | null
    supportingQuote?: string | null
    verification?: $Enums.VerificationStatus
    overlapScore?: number | null
    conflictGroupId?: string | null
    userVisibleLabel: string
    createdAt?: Date | string
  }

  export type ResponseProvenanceCreateOrConnectWithoutMessageInput = {
    where: ResponseProvenanceWhereUniqueInput
    create: XOR<ResponseProvenanceCreateWithoutMessageInput, ResponseProvenanceUncheckedCreateWithoutMessageInput>
  }

  export type ResponseProvenanceCreateManyMessageInputEnvelope = {
    data: ResponseProvenanceCreateManyMessageInput | ResponseProvenanceCreateManyMessageInput[]
    skipDuplicates?: boolean
  }

  export type ConversationUpsertWithoutMessagesInput = {
    update: XOR<ConversationUpdateWithoutMessagesInput, ConversationUncheckedUpdateWithoutMessagesInput>
    create: XOR<ConversationCreateWithoutMessagesInput, ConversationUncheckedCreateWithoutMessagesInput>
    where?: ConversationWhereInput
  }

  export type ConversationUpdateToOneWithWhereWithoutMessagesInput = {
    where?: ConversationWhereInput
    data: XOR<ConversationUpdateWithoutMessagesInput, ConversationUncheckedUpdateWithoutMessagesInput>
  }

  export type ConversationUpdateWithoutMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutConversationsNestedInput
  }

  export type ConversationUncheckedUpdateWithoutMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResponseProvenanceUpsertWithWhereUniqueWithoutMessageInput = {
    where: ResponseProvenanceWhereUniqueInput
    update: XOR<ResponseProvenanceUpdateWithoutMessageInput, ResponseProvenanceUncheckedUpdateWithoutMessageInput>
    create: XOR<ResponseProvenanceCreateWithoutMessageInput, ResponseProvenanceUncheckedCreateWithoutMessageInput>
  }

  export type ResponseProvenanceUpdateWithWhereUniqueWithoutMessageInput = {
    where: ResponseProvenanceWhereUniqueInput
    data: XOR<ResponseProvenanceUpdateWithoutMessageInput, ResponseProvenanceUncheckedUpdateWithoutMessageInput>
  }

  export type ResponseProvenanceUpdateManyWithWhereWithoutMessageInput = {
    where: ResponseProvenanceScalarWhereInput
    data: XOR<ResponseProvenanceUpdateManyMutationInput, ResponseProvenanceUncheckedUpdateManyWithoutMessageInput>
  }

  export type UserCreateManyLevelSessionInput = {
    clerkId: string
    email: string
    username: string
    university?: string | null
    department: string
    level: $Enums.AcademicLevel
    levelConfirmedAt?: Date | string | null
    dateOfBirth: Date | string
    ageCategory: $Enums.AgeCategory
    guardianRequired?: boolean
    planTier?: string | null
    generationsUsed?: number
    isWaitlisted?: boolean
    createdAt?: Date | string | null
  }

  export type UserUpdateWithoutLevelSessionInput = {
    clerkId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    university?: NullableStringFieldUpdateOperationsInput | string | null
    department?: StringFieldUpdateOperationsInput | string
    level?: EnumAcademicLevelFieldUpdateOperationsInput | $Enums.AcademicLevel
    levelConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    ageCategory?: EnumAgeCategoryFieldUpdateOperationsInput | $Enums.AgeCategory
    guardianRequired?: BoolFieldUpdateOperationsInput | boolean
    planTier?: NullableStringFieldUpdateOperationsInput | string | null
    generationsUsed?: IntFieldUpdateOperationsInput | number
    isWaitlisted?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    generations?: GenerationUpdateManyWithoutUserNestedInput
    consents?: ConsentRecordUpdateManyWithoutUserNestedInput
    guardian?: GuardianConsentUpdateOneWithoutUserNestedInput
    sources?: SourceUpdateManyWithoutOwnerNestedInput
    conversations?: ConversationUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutLevelSessionInput = {
    clerkId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    university?: NullableStringFieldUpdateOperationsInput | string | null
    department?: StringFieldUpdateOperationsInput | string
    level?: EnumAcademicLevelFieldUpdateOperationsInput | $Enums.AcademicLevel
    levelConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    ageCategory?: EnumAgeCategoryFieldUpdateOperationsInput | $Enums.AgeCategory
    guardianRequired?: BoolFieldUpdateOperationsInput | boolean
    planTier?: NullableStringFieldUpdateOperationsInput | string | null
    generationsUsed?: IntFieldUpdateOperationsInput | number
    isWaitlisted?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    generations?: GenerationUncheckedUpdateManyWithoutUserNestedInput
    consents?: ConsentRecordUncheckedUpdateManyWithoutUserNestedInput
    guardian?: GuardianConsentUncheckedUpdateOneWithoutUserNestedInput
    sources?: SourceUncheckedUpdateManyWithoutOwnerNestedInput
    conversations?: ConversationUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateManyWithoutLevelSessionInput = {
    clerkId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    university?: NullableStringFieldUpdateOperationsInput | string | null
    department?: StringFieldUpdateOperationsInput | string
    level?: EnumAcademicLevelFieldUpdateOperationsInput | $Enums.AcademicLevel
    levelConfirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    ageCategory?: EnumAgeCategoryFieldUpdateOperationsInput | $Enums.AgeCategory
    guardianRequired?: BoolFieldUpdateOperationsInput | boolean
    planTier?: NullableStringFieldUpdateOperationsInput | string | null
    generationsUsed?: IntFieldUpdateOperationsInput | number
    isWaitlisted?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type GenerationCreateManyUserInput = {
    id?: string
    title?: string | null
    prompt: string
    intent: string
    relateToDepartment?: boolean | null
    formatting: JsonNullValueInput | InputJsonValue
    refinementCount?: number | null
    maxRefinements?: number | null
    isCurrent?: boolean | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    generatedContent: string
    status?: $Enums.Status
    modelId?: string | null
    evidenceState?: string | null
    inputTokens?: number | null
    outputTokens?: number | null
    costUsd?: Decimal | DecimalJsLike | number | string | null
  }

  export type ConsentRecordCreateManyUserInput = {
    id?: string
    anonymousId?: string | null
    document: $Enums.ConsentDocument
    version: string
    accepted: boolean
    acceptedAt?: Date | string
    ipHash?: string | null
    userAgent?: string | null
  }

  export type SourceCreateManyOwnerInput = {
    id?: string
    title: string
    origin: $Enums.SourceOrigin
    authorityClass?: $Enums.AuthorityClass
    reviewStatus?: $Enums.ReviewStatus
    reviewedBy?: string | null
    reviewedAt?: Date | string | null
    courseCode?: string | null
    instructorName?: string | null
    lectureTitle?: string | null
    weekNumber?: number | null
    academicSession?: string | null
    r2Key: string
    checksum: string
    version?: number
    supersededById?: string | null
    indexedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ConversationCreateManyUserInput = {
    id?: string
    title?: string | null
    courseCode?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type GenerationUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    prompt?: StringFieldUpdateOperationsInput | string
    intent?: StringFieldUpdateOperationsInput | string
    relateToDepartment?: NullableBoolFieldUpdateOperationsInput | boolean | null
    formatting?: JsonNullValueInput | InputJsonValue
    refinementCount?: NullableIntFieldUpdateOperationsInput | number | null
    maxRefinements?: NullableIntFieldUpdateOperationsInput | number | null
    isCurrent?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    generatedContent?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    provenance?: ResponseProvenanceUpdateManyWithoutGenerationNestedInput
  }

  export type GenerationUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    prompt?: StringFieldUpdateOperationsInput | string
    intent?: StringFieldUpdateOperationsInput | string
    relateToDepartment?: NullableBoolFieldUpdateOperationsInput | boolean | null
    formatting?: JsonNullValueInput | InputJsonValue
    refinementCount?: NullableIntFieldUpdateOperationsInput | number | null
    maxRefinements?: NullableIntFieldUpdateOperationsInput | number | null
    isCurrent?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    generatedContent?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    provenance?: ResponseProvenanceUncheckedUpdateManyWithoutGenerationNestedInput
  }

  export type GenerationUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    prompt?: StringFieldUpdateOperationsInput | string
    intent?: StringFieldUpdateOperationsInput | string
    relateToDepartment?: NullableBoolFieldUpdateOperationsInput | boolean | null
    formatting?: JsonNullValueInput | InputJsonValue
    refinementCount?: NullableIntFieldUpdateOperationsInput | number | null
    maxRefinements?: NullableIntFieldUpdateOperationsInput | number | null
    isCurrent?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    generatedContent?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type ConsentRecordUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    anonymousId?: NullableStringFieldUpdateOperationsInput | string | null
    document?: EnumConsentDocumentFieldUpdateOperationsInput | $Enums.ConsentDocument
    version?: StringFieldUpdateOperationsInput | string
    accepted?: BoolFieldUpdateOperationsInput | boolean
    acceptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipHash?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ConsentRecordUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    anonymousId?: NullableStringFieldUpdateOperationsInput | string | null
    document?: EnumConsentDocumentFieldUpdateOperationsInput | $Enums.ConsentDocument
    version?: StringFieldUpdateOperationsInput | string
    accepted?: BoolFieldUpdateOperationsInput | boolean
    acceptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipHash?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ConsentRecordUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    anonymousId?: NullableStringFieldUpdateOperationsInput | string | null
    document?: EnumConsentDocumentFieldUpdateOperationsInput | $Enums.ConsentDocument
    version?: StringFieldUpdateOperationsInput | string
    accepted?: BoolFieldUpdateOperationsInput | boolean
    acceptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipHash?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SourceUpdateWithoutOwnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    origin?: EnumSourceOriginFieldUpdateOperationsInput | $Enums.SourceOrigin
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    reviewStatus?: EnumReviewStatusFieldUpdateOperationsInput | $Enums.ReviewStatus
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    instructorName?: NullableStringFieldUpdateOperationsInput | string | null
    lectureTitle?: NullableStringFieldUpdateOperationsInput | string | null
    weekNumber?: NullableIntFieldUpdateOperationsInput | number | null
    academicSession?: NullableStringFieldUpdateOperationsInput | string | null
    r2Key?: StringFieldUpdateOperationsInput | string
    checksum?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    supersededById?: NullableStringFieldUpdateOperationsInput | string | null
    indexedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    provenance?: ResponseProvenanceUpdateManyWithoutSourceNestedInput
  }

  export type SourceUncheckedUpdateWithoutOwnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    origin?: EnumSourceOriginFieldUpdateOperationsInput | $Enums.SourceOrigin
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    reviewStatus?: EnumReviewStatusFieldUpdateOperationsInput | $Enums.ReviewStatus
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    instructorName?: NullableStringFieldUpdateOperationsInput | string | null
    lectureTitle?: NullableStringFieldUpdateOperationsInput | string | null
    weekNumber?: NullableIntFieldUpdateOperationsInput | number | null
    academicSession?: NullableStringFieldUpdateOperationsInput | string | null
    r2Key?: StringFieldUpdateOperationsInput | string
    checksum?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    supersededById?: NullableStringFieldUpdateOperationsInput | string | null
    indexedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    provenance?: ResponseProvenanceUncheckedUpdateManyWithoutSourceNestedInput
  }

  export type SourceUncheckedUpdateManyWithoutOwnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    origin?: EnumSourceOriginFieldUpdateOperationsInput | $Enums.SourceOrigin
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    reviewStatus?: EnumReviewStatusFieldUpdateOperationsInput | $Enums.ReviewStatus
    reviewedBy?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    instructorName?: NullableStringFieldUpdateOperationsInput | string | null
    lectureTitle?: NullableStringFieldUpdateOperationsInput | string | null
    weekNumber?: NullableIntFieldUpdateOperationsInput | number | null
    academicSession?: NullableStringFieldUpdateOperationsInput | string | null
    r2Key?: StringFieldUpdateOperationsInput | string
    checksum?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    supersededById?: NullableStringFieldUpdateOperationsInput | string | null
    indexedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ConversationUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: MessageUpdateManyWithoutConversationNestedInput
  }

  export type ConversationUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: MessageUncheckedUpdateManyWithoutConversationNestedInput
  }

  export type ConversationUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    courseCode?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResponseProvenanceCreateManyGenerationInput = {
    id?: string
    sectionPath?: string | null
    claim: string
    authorityClass: $Enums.AuthorityClass
    sourceId?: string | null
    chunkRef?: string | null
    supportingQuote?: string | null
    verification?: $Enums.VerificationStatus
    overlapScore?: number | null
    conflictGroupId?: string | null
    userVisibleLabel: string
    createdAt?: Date | string
    messageId?: string | null
  }

  export type ResponseProvenanceUpdateWithoutGenerationInput = {
    id?: StringFieldUpdateOperationsInput | string
    sectionPath?: NullableStringFieldUpdateOperationsInput | string | null
    claim?: StringFieldUpdateOperationsInput | string
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    chunkRef?: NullableStringFieldUpdateOperationsInput | string | null
    supportingQuote?: NullableStringFieldUpdateOperationsInput | string | null
    verification?: EnumVerificationStatusFieldUpdateOperationsInput | $Enums.VerificationStatus
    overlapScore?: NullableFloatFieldUpdateOperationsInput | number | null
    conflictGroupId?: NullableStringFieldUpdateOperationsInput | string | null
    userVisibleLabel?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: SourceUpdateOneWithoutProvenanceNestedInput
    message?: MessageUpdateOneWithoutProvenanceNestedInput
  }

  export type ResponseProvenanceUncheckedUpdateWithoutGenerationInput = {
    id?: StringFieldUpdateOperationsInput | string
    sectionPath?: NullableStringFieldUpdateOperationsInput | string | null
    claim?: StringFieldUpdateOperationsInput | string
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    sourceId?: NullableStringFieldUpdateOperationsInput | string | null
    chunkRef?: NullableStringFieldUpdateOperationsInput | string | null
    supportingQuote?: NullableStringFieldUpdateOperationsInput | string | null
    verification?: EnumVerificationStatusFieldUpdateOperationsInput | $Enums.VerificationStatus
    overlapScore?: NullableFloatFieldUpdateOperationsInput | number | null
    conflictGroupId?: NullableStringFieldUpdateOperationsInput | string | null
    userVisibleLabel?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ResponseProvenanceUncheckedUpdateManyWithoutGenerationInput = {
    id?: StringFieldUpdateOperationsInput | string
    sectionPath?: NullableStringFieldUpdateOperationsInput | string | null
    claim?: StringFieldUpdateOperationsInput | string
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    sourceId?: NullableStringFieldUpdateOperationsInput | string | null
    chunkRef?: NullableStringFieldUpdateOperationsInput | string | null
    supportingQuote?: NullableStringFieldUpdateOperationsInput | string | null
    verification?: EnumVerificationStatusFieldUpdateOperationsInput | $Enums.VerificationStatus
    overlapScore?: NullableFloatFieldUpdateOperationsInput | number | null
    conflictGroupId?: NullableStringFieldUpdateOperationsInput | string | null
    userVisibleLabel?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ResponseProvenanceCreateManySourceInput = {
    id?: string
    generationId: string
    sectionPath?: string | null
    claim: string
    authorityClass: $Enums.AuthorityClass
    chunkRef?: string | null
    supportingQuote?: string | null
    verification?: $Enums.VerificationStatus
    overlapScore?: number | null
    conflictGroupId?: string | null
    userVisibleLabel: string
    createdAt?: Date | string
    messageId?: string | null
  }

  export type ResponseProvenanceUpdateWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    sectionPath?: NullableStringFieldUpdateOperationsInput | string | null
    claim?: StringFieldUpdateOperationsInput | string
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    chunkRef?: NullableStringFieldUpdateOperationsInput | string | null
    supportingQuote?: NullableStringFieldUpdateOperationsInput | string | null
    verification?: EnumVerificationStatusFieldUpdateOperationsInput | $Enums.VerificationStatus
    overlapScore?: NullableFloatFieldUpdateOperationsInput | number | null
    conflictGroupId?: NullableStringFieldUpdateOperationsInput | string | null
    userVisibleLabel?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generation?: GenerationUpdateOneRequiredWithoutProvenanceNestedInput
    message?: MessageUpdateOneWithoutProvenanceNestedInput
  }

  export type ResponseProvenanceUncheckedUpdateWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    generationId?: StringFieldUpdateOperationsInput | string
    sectionPath?: NullableStringFieldUpdateOperationsInput | string | null
    claim?: StringFieldUpdateOperationsInput | string
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    chunkRef?: NullableStringFieldUpdateOperationsInput | string | null
    supportingQuote?: NullableStringFieldUpdateOperationsInput | string | null
    verification?: EnumVerificationStatusFieldUpdateOperationsInput | $Enums.VerificationStatus
    overlapScore?: NullableFloatFieldUpdateOperationsInput | number | null
    conflictGroupId?: NullableStringFieldUpdateOperationsInput | string | null
    userVisibleLabel?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ResponseProvenanceUncheckedUpdateManyWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    generationId?: StringFieldUpdateOperationsInput | string
    sectionPath?: NullableStringFieldUpdateOperationsInput | string | null
    claim?: StringFieldUpdateOperationsInput | string
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    chunkRef?: NullableStringFieldUpdateOperationsInput | string | null
    supportingQuote?: NullableStringFieldUpdateOperationsInput | string | null
    verification?: EnumVerificationStatusFieldUpdateOperationsInput | $Enums.VerificationStatus
    overlapScore?: NullableFloatFieldUpdateOperationsInput | number | null
    conflictGroupId?: NullableStringFieldUpdateOperationsInput | string | null
    userVisibleLabel?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MessageCreateManyConversationInput = {
    id?: string
    role: string
    content: string
    status?: $Enums.Status
    evidenceState?: string | null
    modelId?: string | null
    inputTokens?: number | null
    outputTokens?: number | null
    costUsd?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
  }

  export type MessageUpdateWithoutConversationInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    provenance?: ResponseProvenanceUpdateManyWithoutMessageNestedInput
  }

  export type MessageUncheckedUpdateWithoutConversationInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    provenance?: ResponseProvenanceUncheckedUpdateManyWithoutMessageNestedInput
  }

  export type MessageUncheckedUpdateManyWithoutConversationInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusFieldUpdateOperationsInput | $Enums.Status
    evidenceState?: NullableStringFieldUpdateOperationsInput | string | null
    modelId?: NullableStringFieldUpdateOperationsInput | string | null
    inputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    outputTokens?: NullableIntFieldUpdateOperationsInput | number | null
    costUsd?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResponseProvenanceCreateManyMessageInput = {
    id?: string
    generationId: string
    sectionPath?: string | null
    claim: string
    authorityClass: $Enums.AuthorityClass
    sourceId?: string | null
    chunkRef?: string | null
    supportingQuote?: string | null
    verification?: $Enums.VerificationStatus
    overlapScore?: number | null
    conflictGroupId?: string | null
    userVisibleLabel: string
    createdAt?: Date | string
  }

  export type ResponseProvenanceUpdateWithoutMessageInput = {
    id?: StringFieldUpdateOperationsInput | string
    sectionPath?: NullableStringFieldUpdateOperationsInput | string | null
    claim?: StringFieldUpdateOperationsInput | string
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    chunkRef?: NullableStringFieldUpdateOperationsInput | string | null
    supportingQuote?: NullableStringFieldUpdateOperationsInput | string | null
    verification?: EnumVerificationStatusFieldUpdateOperationsInput | $Enums.VerificationStatus
    overlapScore?: NullableFloatFieldUpdateOperationsInput | number | null
    conflictGroupId?: NullableStringFieldUpdateOperationsInput | string | null
    userVisibleLabel?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generation?: GenerationUpdateOneRequiredWithoutProvenanceNestedInput
    source?: SourceUpdateOneWithoutProvenanceNestedInput
  }

  export type ResponseProvenanceUncheckedUpdateWithoutMessageInput = {
    id?: StringFieldUpdateOperationsInput | string
    generationId?: StringFieldUpdateOperationsInput | string
    sectionPath?: NullableStringFieldUpdateOperationsInput | string | null
    claim?: StringFieldUpdateOperationsInput | string
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    sourceId?: NullableStringFieldUpdateOperationsInput | string | null
    chunkRef?: NullableStringFieldUpdateOperationsInput | string | null
    supportingQuote?: NullableStringFieldUpdateOperationsInput | string | null
    verification?: EnumVerificationStatusFieldUpdateOperationsInput | $Enums.VerificationStatus
    overlapScore?: NullableFloatFieldUpdateOperationsInput | number | null
    conflictGroupId?: NullableStringFieldUpdateOperationsInput | string | null
    userVisibleLabel?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResponseProvenanceUncheckedUpdateManyWithoutMessageInput = {
    id?: StringFieldUpdateOperationsInput | string
    generationId?: StringFieldUpdateOperationsInput | string
    sectionPath?: NullableStringFieldUpdateOperationsInput | string | null
    claim?: StringFieldUpdateOperationsInput | string
    authorityClass?: EnumAuthorityClassFieldUpdateOperationsInput | $Enums.AuthorityClass
    sourceId?: NullableStringFieldUpdateOperationsInput | string | null
    chunkRef?: NullableStringFieldUpdateOperationsInput | string | null
    supportingQuote?: NullableStringFieldUpdateOperationsInput | string | null
    verification?: EnumVerificationStatusFieldUpdateOperationsInput | $Enums.VerificationStatus
    overlapScore?: NullableFloatFieldUpdateOperationsInput | number | null
    conflictGroupId?: NullableStringFieldUpdateOperationsInput | string | null
    userVisibleLabel?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}