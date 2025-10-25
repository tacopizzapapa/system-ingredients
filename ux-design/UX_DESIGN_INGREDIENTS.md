# UX Design System – Enhanced Catalogue

**Version:** `2025-10-23`

Enhanced UX Design System Component Catalogue for agentic page generation. Adds purpose tags, inputs, constraints, composition hints, and templates.

## Enums

### type

- `container`
- `composite`
- `atomic`
- `interactive`
- `utility`
- `navigation`
- `layout`

### purpose

- `navigation`
- `wayfinding`
- `organization`
- `information`
- `education`
- `conversion`
- `exploration`
- `trust`
- `feedback`
- `status`
- `input`
- `data_display`
- `media`
- `announcement`

### visualWeight

- `light`
- `medium`
- `heavy`

## Design Tokens

### breakpoints

- `sm`
- `md`
- `lg`
- `xl`

### containerMaxWidthsPx

| Token | Value |
| --- | --- |
| sm | 640 |
| md | 768 |
| lg | 1024 |
| xl | 1280 |

### spacingScale

- `space-2`
- `space-4`
- `space-6`
- `space-8`
- `space-12`
- `space-16`
- `space-24`

### radiusScale

- `r-0`
- `r-2`
- `r-4`
- `r-8`
- `r-12`
- `r-16`
- `r-24`

### typography

| Token | Value |
| --- | --- |
| scale | xs, sm, base, lg, xl, 2xl, 3xl, 4xl |
| lineLengthCh | {"article":68,"default":80} |

### colorRoles

- `background`
- `surface`
- `primary`
- `secondary`
- `accent`
- `info`
- `success`
- `warning`
- `danger`

### motion

- `none`
- `hover`
- `animated`

## Components

### content_display

#### Accordion

**Type:** `interactive`  
**Purpose:** `organization`, `exploration`  
**Attention Priority:** `2`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| items | collection<accordionItem> | yes |  |

##### Constraints

- **minItems:** `3`
- **cannotBeNestedIn:** `Accordion`

##### Composition

- **useCases:** `FAQ`, `tech specs`

#### Article Content

**Type:** `composite`  
**Purpose:** `education`, `information`  
**Attention Priority:** `2`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| body | rich_text | yes |  |

##### Constraints

- **lineLengthCh:** `70`
- **cannotBeNestedIn:** `Cards`, `Sidebars`

#### Content Card

**Type:** `composite`  
**Purpose:** `information`, `exploration`, `conversion`  
**Attention Priority:** `2`  
**Visual Weight:** `medium`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| title | string | yes |  |
| image | image | no |  |
| description | string | no |  |
| meta | object | no |  |
| cta | object | no |  |

##### Constraints

- **consistency:** `use uniform aspect ratios in a set`
- **cannotBeNestedIn:** `Content Card`

##### Composition

- **commonNext:** `Pagination`, `CTA Block`

#### Data Table

**Type:** `composite`  
**Purpose:** `data_display`, `information`  
**Attention Priority:** `3`  
**Visual Weight:** `medium`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| columns | collection<column> | yes |  |
| rows | collection<object> | yes |  |
| sortable | boolean | default: true | default: true |

##### Constraints

- **responsiveStrategy:** `stacked cards on mobile if wide`
- **paginateOverRows:** `50`
- **cannotBeNestedIn:** `Small Cards`, `Modals (complex tables)`

#### Hero Banner

**Type:** `composite`  
**Purpose:** `information`, `conversion`  
**Attention Priority:** `5`  
**Visual Weight:** `heavy`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| headline | string | yes |  |
| subheading | string | no |  |
| background | image_or_video | no |  |
| cta | object | no | shape: {"label":"string","href":"url"} |
| height | enum | default: medium | values: short, medium, tall; default: "medium" |

##### Constraints

- **maxPerPage:** `1`
- **mustBeFirstMajorElement:** ✅
- **cannotBeNestedIn:** `Card`, `Hero Banner`

##### Composition

- **commonNext:** `CTA Block`, `Content Card`, `Testimonials`

#### Modal/Dialog

**Type:** `composite`  
**Purpose:** `feedback`, `input`, `information`  
**Attention Priority:** `4`  
**Visual Weight:** `heavy`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| title | string | yes |  |
| content | rich | yes |  |

##### Constraints

- **trapFocus:** ✅
- **escToClose:** ✅
- **cannotBeNestedIn:** `Modal/Dialog`

#### Stats Display

**Type:** `composite`  
**Purpose:** `information`, `trust`  
**Attention Priority:** `3`  
**Visual Weight:** `medium`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| value | number_or_string | yes |  |
| label | string | no |  |
| trend | enum | no | values: up, down, flat |

##### Constraints

- **suggestedSetSize:** `3`, `4`
- **cannotBeNestedIn:** `Small Cards`

### feedback

#### Alert/Notification

**Type:** `composite`  
**Purpose:** `feedback`, `status`  
**Attention Priority:** `3`  
**Visual Weight:** `medium`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| message | string | yes |  |
| severity | enum | yes | values: error, warning, success, info |

##### Constraints

- **autoDismissSeconds:** `6`
- **cannotBeNestedIn:** `Cards`

#### Empty State

**Type:** `composite`  
**Purpose:** `information`, `guidance`  
**Attention Priority:** `2`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| title | string | no |  |
| message | string | yes |  |
| action | link | no |  |

#### Loading Indicator

**Type:** `atomic`  
**Purpose:** `status`  
**Attention Priority:** `1`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| kind | enum | yes | values: spinner, progress, skeleton |

##### Constraints

- **avoidBlockingWholeUI:** ✅
- **cannotBeNestedIn:** `Small Buttons`

#### Tooltip

**Type:** `atomic`  
**Purpose:** `information`  
**Attention Priority:** `1`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| text | string | yes |  |

##### Constraints

- **brief:** ✅
- **cannotBeNestedIn:** `Tooltip`
- **avoidCriticalInfo:** ✅

### forms

#### Checkbox/Radio Group

**Type:** `atomic`  
**Purpose:** `input`  
**Attention Priority:** `2`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| options | collection<option> | yes |  |
| multiple | boolean | default: false | default: false |

#### Form Group

**Type:** `composite`  
**Purpose:** `input`, `conversion`  
**Attention Priority:** `3`  
**Visual Weight:** `medium`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| fields | collection<formField> | yes |  |

##### Constraints

- **includeValidation:** ✅
- **cannotBeNestedIn:** `Form Group`

#### Input Field

**Type:** `atomic`  
**Purpose:** `input`  
**Attention Priority:** `2`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| label | string | yes |  |
| type | enum | — | values: text, email, password, number, search |

##### Constraints

- **showValidationStates:** ✅

#### Search Bar

**Type:** `composite`  
**Purpose:** `input`, `exploration`  
**Attention Priority:** `3`  
**Visual Weight:** `medium`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| placeholder | string | yes |  |
| filters | collection<filter> | no |  |
| autocomplete | boolean | default: false | default: false |

##### Constraints

- **showLoadingState:** ✅
- **displayResultsCount:** ✅
- **cannotBeNestedIn:** `Cards`

#### Select Dropdown

**Type:** `atomic`  
**Purpose:** `input`  
**Attention Priority:** `2`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| options | collection<option> | yes |  |
| searchable | boolean | no |  |

##### Constraints

- **useWhen:** `5–15 options`
- **alternatives:**
  - **<5:** `Radio Group`
  - **>15:** `Searchable Dropdown`

### layout_and_structure

#### Container

**Type:** `layout`  
**Purpose:** `organization`  
**Attention Priority:** `1`  
**Visual Weight:** `light`

##### Constraints

- **topLevelOnly:** ✅
- **canContain:** `*`
- **cannotBeNestedIn:** 

##### Composition

- **commonNext:** `Grid System`, `Section`
- **positioning:**
  - **recommended:** `wraps entire page root`

#### Grid System

**Type:** `layout`  
**Purpose:** `organization`  
**Attention Priority:** `1`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| columns | integer | default: 12 | default: 12 |
| gap | token.spacing | no |  |

##### Constraints

- **topLevelOnly:** ❌
- **canContain:** `*`
- **cannotBeNestedIn:** `Container`
- **notes:** `Nested grids allowed but discourage deep nesting.`

##### Composition

- **commonNext:** `Section`, `Content Card`, `Data Table`

#### Section

**Type:** `layout`  
**Purpose:** `organization`, `information`, `conversion`  
**Attention Priority:** `2`  
**Visual Weight:** `medium`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| semanticTag | enum | — | values: header, main, section, footer |
| verticalPadding | token.spacing | default: space-12 | default: "space-12" |
| background | enum | no | values: default, alt, brand, image |

##### Constraints

- **topLevelOnly:** ❌
- **canContain:** `*`
- **cannotBeNestedIn:** `Section`

##### Composition

- **commonNext:** `Content Card`, `CTA Block`, `Article Content`, `Stats Display`

#### Spacer

**Type:** `utility`  
**Purpose:** `organization`  
**Attention Priority:** `1`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| size | token.spacing | — |  |

##### Constraints

- **canContain:** 
- **cannotBeNestedIn:** 
- **topLevelOnly:** ❌

##### Composition

- **notes:** `Use sparingly; most components have built-in spacing.`

### media

#### Icon

**Type:** `atomic`  
**Purpose:** `information`, `affordance`  
**Attention Priority:** `1`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| name | string | yes |  |
| ariaLabel | string | yes |  |

#### Image

**Type:** `atomic`  
**Purpose:** `information`, `emotion`  
**Attention Priority:** `2`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| src | image | yes |  |
| alt | string | yes |  |
| caption | string | no |  |

##### Constraints

- **enforceAspectRatios:** ✅

#### Video Player

**Type:** `composite`  
**Purpose:** `information`, `education`, `emotion`  
**Attention Priority:** `3`  
**Visual Weight:** `medium`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| source | video | yes |  |
| captions | file | no |  |

##### Constraints

- **responsive:** ✅
- **maintainAspectRatio:** ✅
- **cannotBeNestedIn:** `Small Cards`

### navigation

#### Breadcrumb Navigation

**Type:** `navigation`  
**Purpose:** `wayfinding`  
**Attention Priority:** `1`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| trail | ordered_collection<link> | yes |  |

##### Constraints

- **shouldUseWhen:** `depth >= 3`
- **cannotBeNestedIn:** `Primary Navigation`, `Sidebar Navigation`
- **maxPerPage:** `1`

##### Composition

- **positioning:**
  - **recommended:** `above page title`

#### Pagination

**Type:** `navigation`  
**Purpose:** `navigation`  
**Attention Priority:** `2`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| totalPages | integer | yes |  |
| currentPage | integer | yes |  |

##### Constraints

- **shouldUseWhen:** `items_count >= 20 OR table_rows >= 50`
- **cannotBeNestedIn:** `Cards`, `Modals`

#### Primary Navigation

**Type:** `navigation`  
**Purpose:** `navigation`, `wayfinding`  
**Attention Priority:** `4`  
**Visual Weight:** `medium`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| items | collection<navItem> | yes |  |
| current | url | no |  |
| hasDropdowns | boolean | default: false | default: false |

##### Constraints

- **topLevelOnly:** ✅
- **maxPerPage:** `1`
- **cannotBeNestedIn:** `Breadcrumb Navigation`, `Sidebar Navigation`

##### Composition

- **positioning:**
  - **recommended:** `Header`

#### Sidebar Navigation

**Type:** `navigation`  
**Purpose:** `navigation`, `wayfinding`  
**Attention Priority:** `2`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| items | tree<navItem> | yes |  |

##### Constraints

- **nestingLevels:**
  - **max:** `3`
- **collapseOnMobile:** ✅
- **cannotBeNestedIn:** `Primary Navigation`

#### Tab Navigation

**Type:** `navigation`  
**Purpose:** `organization`, `exploration`  
**Attention Priority:** `3`  
**Visual Weight:** `medium`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| tabs | collection<tab> | yes |  |

##### Constraints

- **range:**
  - **minTabs:** `2`
  - **maxTabs:** `8`
- **cannotBeNestedIn:** `Tab Navigation`

##### Composition

- **commonNext:** `Article Content`, `Data Table`, `Content Card`

### promotional

#### Call-to-Action (CTA) Block

**Type:** `composite`  
**Purpose:** `conversion`  
**Attention Priority:** `4`  
**Visual Weight:** `heavy`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| heading | string | yes |  |
| supporting | string | no |  |
| cta | link | yes |  |

##### Constraints

- **maxPerPage:** `2`
- **cannotBeNestedIn:** `Cards`, `Sidebars`

#### Carousel

**Type:** `interactive`  
**Purpose:** `exploration`, `information`  
**Attention Priority:** `2`  
**Visual Weight:** `medium`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| slides | collection<slide> | yes |  |

##### Constraints

- **accessibility:** `keyboard navigable`, `pause on hover`, `dots and arrows`
- **minSlides:** `3`
- **maxSlides:** `7`
- **cannotBeNestedIn:** `Cards`, `Modals`

#### Promo Banner

**Type:** `composite`  
**Purpose:** `announcement`, `conversion`  
**Attention Priority:** `3`  
**Visual Weight:** `medium`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| message | string | yes |  |
| cta | link | no |  |

##### Constraints

- **dismissible:** ✅
- **cannotBeNestedIn:** 

##### Composition

- **positioning:**
  - **recommended:** `top of page or sticky bottom`

#### Testimonial

**Type:** `composite`  
**Purpose:** `trust`, `conversion`  
**Attention Priority:** `2`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| quote | string | yes |  |
| author | object | no | shape: {"name":"string","title":"string","company":"string","photo":"image"} |
| rating | number | no |  |

##### Constraints

- **schemaMarkupRecommended:** ✅
- **cannotBeNestedIn:** `Testimonial`

### utility

#### Badge/Label

**Type:** `atomic`  
**Purpose:** `information`, `status`  
**Attention Priority:** `1`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| text | string | yes |  |
| kind | enum | default: neutral | values: neutral, info, success, warning, danger; default: "neutral" |

#### Button

**Type:** `atomic`  
**Purpose:** `conversion`, `input`  
**Attention Priority:** `3`  
**Visual Weight:** `medium`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| label | string | yes |  |
| variant | enum | default: primary | values: primary, secondary, tertiary, destructive; default: "primary" |

##### Constraints

- **onePrimaryPerSection:** ✅
- **states:** `default`, `hover`, `active`, `disabled`, `loading`

#### Divider

**Type:** `atomic`  
**Purpose:** `organization`  
**Attention Priority:** `1`  
**Visual Weight:** `light`

#### Link

**Type:** `atomic`  
**Purpose:** `navigation`  
**Attention Priority:** `1`  
**Visual Weight:** `light`

| Input | Type | Required | Details |
| --- | --- | --- | --- |
| href | url | yes |  |
| text | string | yes |  |
| external | boolean | no |  |

## Assembly Templates

### LandingPage

**Journey Stage:** `awareness_or_conversion`

**Tone:** `professional`, `trustworthy`

#### Structure

- `Container > Primary Navigation`
- `Container > Section(Hero Banner)`
- `Container > Section(Content Card Grid)`
- `Container > Section(Stats Display | Testimonials)`
- `Container > Section(Call-to-Action (CTA) Block)`
- `Container > Footer`

#### Required Components

- `Primary Navigation`
- `Hero Banner`
- `CTA Block`

#### Optional Components

- `Testimonials`
- `Stats Display`
- `Promo Banner`

#### Substitutions

- **Content Card Grid:** `Carousel`

### ArticlePage

**Journey Stage:** `education`

**Tone:** `informational`, `credible`

#### Structure

- `Container > Breadcrumb Navigation`
- `Container > Section(Article Content)`
- `Container > Section(Accordion for FAQs)`
- `Container > Section(CTA Block)`

#### Required Components

- `Article Content`

#### Optional Components

- `Breadcrumb Navigation`
- `Accordion`
- `CTA Block`

#### Notes

Constrain line length and emphasize typographic hierarchy.

### DashboardPage

**Journey Stage:** `retention`

**Tone:** `efficient`, `data-centric`

#### Structure

- `Container > Primary Navigation`
- `Container > Grid System(Stats Display x4)`
- `Container > Section(Data Table)`
- `Container > Modal/Dialog (contextual)`

#### Required Components

- `Stats Display`
- `Data Table`

#### Optional Components

- `Tab Navigation`
- `Sidebar Navigation`

## Composition Rules

### Sequencing

| If Component | Then Recommend |
| --- | --- |
| Hero Banner | CTA Block, Content Card, Testimonials |
| Data Table | Pagination |
| Primary Navigation | Breadcrumb Navigation (if depth>=3) |

### Exclusivity

| Component | Rule |
| --- | --- |
| Hero Banner | maxPerPage=1 |
| CTA Block | maxPerPage<=2 |

### Fallbacks

| Component | Condition | Fallback |
| --- | --- | --- |
| Content Card | If missing image | render text-only variant |
| Hero Banner | If missing background | use solid brand surface |

