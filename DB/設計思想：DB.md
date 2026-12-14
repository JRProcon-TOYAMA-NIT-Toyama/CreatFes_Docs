# アカウント管理
## Table 1.1：ユーザ名とIDを対応させる

| ユーザID | ユーザ名 |
|-|-|
| 0 | Kusakabe_Atsuya |
| 1 | Itadori_Yuji |
| 2 | Fushiguro_Megumi |
| 3 | Todo_Aoi |

※ **ユーザ名は基本的に本名にしてもらうことにする**

## Table 1.2：IDとパスワードハッシュを対応させる

※ ここではパスワードをハッシュする関数を ```y = f(x)```とおく

| ユーザID | パスワード |
|-|-|
| 0 | f ( Torotaku@Atsuya ) |
| 1 | f ( 0320 ) |
| 2 | f ( @a7'3kdn@DOG ) |
| 3 | f ( Takada@Love ) |


# 権限と組織管理

## Table 2.1：IDと組織を対応させる

| 組織ID | ユーザ名 |
|-|-|
| 0 | Teachers |
| 1 | Tokyo_1 |
| 2 | Kyoto_3 |

## Table 2.2：組織とその権限を持っているユーザIDを対応させる

| 組織ID | ユーザID |
|-|-|
| 0 | 0 |
| 1 | 1 |
| 1 | 2 |
| 2 | 3 |
