# Ubiquitous Language

## Core product

| Term | Definition | Aliases to avoid |
| --- | --- | --- |
| **Boilerplate** | Reusable mobile application backbone that future projects are cloned from. | Template, starter kit, skeleton app |
| **Backbone** | The stable architectural foundation that proves setup and integration before product features are added. | Infrastructure blob, base stuff |
| **V1** | The first accepted scope of the boilerplate with fixed success criteria. | First draft, initial setup |
| **Done definition** | The agreed set of behaviors and artifacts that make the boilerplate ready for use. | Completion guess, roughly finished |

## App structure

| Term | Definition | Aliases to avoid |
| --- | --- | --- |
| **Bootstrap flow** | The startup path that validates config, restores session, and decides initial routing. | Init screen, splash logic |
| **Public flow** | The area of the app for unauthenticated users. | Guest area, open app |
| **Private flow** | The area of the app for authenticated users. | Main app, logged-in area |
| **Feature** | A self-contained module with its own screens, hooks, API logic, and types. | Page pile, screen group |
| **Feature contract** | The written convention that defines how a feature is structured and where its responsibilities live. | Folder convention, coding habit |
| **Thin route** | A routing file that only binds navigation to a feature-owned screen without holding business logic. | Smart route, fat screen wrapper |

## Configuration and environments

| Term | Definition | Aliases to avoid |
| --- | --- | --- |
| **Config** | The single typed configuration surface that the app reads at runtime. | Random env reads, scattered settings |
| **Profile** | A named backend target selection for configuration resolution. | Mode, environment switch |
| **Hosted profile** | The configuration profile that points to a hosted Supabase project. | Cloud mode, production-like mode |
| **Local profile** | The configuration profile that points to a local Supabase stack. | Localhost mode, dev DB mode |
| **Custom profile** | The configuration profile that points to a user-provided Supabase target outside the default hosted and local choices. | Manual mode, special mode |
| **File-based configuration** | Configuration supplied through environment files and a typed config module rather than an in-app settings screen. | Developer settings screen, runtime form config |

## Supabase domain

| Term | Definition | Aliases to avoid |
| --- | --- | --- |
| **Supabase integration** | The working connection between the mobile app and Supabase for auth, data access, and RPC. | Backend hookup, DB connection only |
| **Auth** | The user identity workflow consisting of sign up, sign in, sign out, and session restore. | Login system, account flow |
| **Session restore** | Recovery of an existing authenticated session when the app restarts. | Silent login, auto login |
| **Notes** | The example user-owned domain records used to prove Supabase read and write behavior. | Demo records, sample items |
| **RPC** | A database function invoked from the client through Supabase. | Server action, backend endpoint |
| **Migration** | A versioned database change stored in the repository and applied to create the required schema. | Setup script, manual SQL step |
| **Generated types** | Type definitions produced from the Supabase schema and consumed by the app code. | Handwritten DB types, guessed types |
| **RLS** | Row-level security rules that restrict data access to the owning authenticated user. | Basic auth rule, hidden filter |

## Verification

| Term | Definition | Aliases to avoid |
| --- | --- | --- |
| **Smoke test** | A high-value verification that proves the backbone works against a real Supabase target. | Quick check, rough validation |
| **Integration proof** | Evidence that auth, read, write, and RPC work together through the real application boundaries. | It seems fine, manual confidence |
| **Tracer bullet** | A thin vertical slice that proves an end-to-end path through schema, app behavior, and tests. | Layer ticket, horizontal task |

## Relationships

- A **Boilerplate** contains one **Backbone** and one agreed **Done definition** for **V1**.
- A **Bootstrap flow** decides whether the user enters the **Public flow** or the **Private flow**.
- A **Feature** must follow the **Feature contract**.
- A **Config** resolves exactly one active **Profile**.
- A **Profile** is one of **Hosted profile**, **Local profile**, or **Custom profile**.
- **Supabase integration** is proven by **Auth**, **Notes** read/write behavior, and **RPC** support.
- A **Migration** creates the schema that supports **Notes** and **RLS**.
- **Generated types** describe the schema created by the **Migration**.
- A **Smoke test** provides **Integration proof** for the **Backbone**.

## Example dialogue

> **Dev:** "Bu **boilerplate**'i yeni projeye kopyaladığımda önce neye güveneceğim?"
>
> **Domain expert:** "Önce **backbone**'a güveneceksin; özellikle **bootstrap flow**, **config** ve **Supabase integration** doğru çalışmalı."
>
> **Dev:** "Yani uygulama açıldığında **session restore** başarılıysa beni **private flow**'a, değilse **public flow**'a gönderecek?"
>
> **Domain expert:** "Evet. Sonra **notes** üzerinden read/write ve bir **RPC** çağrısı yaparak gerçek **integration proof** alacağız."
>
> **Dev:** "Yeni özellik eklerken neye bakacağım?"
>
> **Domain expert:** "Her yeni **feature**, yazılı **feature contract**'a uyacak; route dosyası ince kalacak ve Supabase erişimi doğrudan ekranın içinde olmayacak."

## Flagged ambiguities

- "uygulama" kelimesi hem sonradan geliştirilecek gerçek ürün hem de bu repo için kullanıldı; bu repo için tercih edilen terim **Boilerplate**, onun üstüne kurulacak gerçek iş için ise **product app** veya doğrudan proje adı kullanılmalı.
- "config sayfası" ifadesi önce uygulama içi ayar ekranı gibi anlaşılabildi; kararlaştırılan kavram **File-based configuration** ve uygulama içi developer settings kapsam dışı.
- "function" kelimesi belirsizdi; veritabanı fonksiyonları için **RPC**, ayrı sunucu tarafı yetenekler için gerekirse ileride **Edge Function** terimi kullanılmalı.
- "environment", "profil" ve "localhost bağlama" aynı şey gibi konuşuldu; kanonik terim **Profile**, onu çözen mekanizma ise **Config**.
