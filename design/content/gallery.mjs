/**
 * The photo gallery's albums. Photos and album names are COTELCO's, from cotelco.com.ph/photo-gallery/.
 * The old site's photo titles were file names ("image7", "amga12"), so every title and description
 * here is a DRAFT written from what the photo shows: see the memory note `content-to-validate`.
 *
 * The order fits the puzzle's shapes (src/utils/puzzle.ts): crowds in the wide places, one person in
 * the tall ones. Photo: file | title | description for screen readers | side to keep when cropped.
 */
const agma = (n, ...rest) => [`gallery-agma-2018-${n}.webp`, ...rest];
const social = (n, ...rest) => [`gallery-social-${n}.webp`, ...rest];
const team = (n, ...rest) => [`gallery-team-${n}.webp`, ...rest];

export const ALBUMS = [
	{
		slug: "team-in-action",
		name: "COTELCO team in action",
		note: "Our linemen in the field",
		photos: [
			team(2, "Moving a pole by hand", "Five linemen in hard hats push a steel pole through the grass"),
			team(4, "High above the rice field", "Two linemen at the top of a power pole and one at its foot, beside a flooded rice field"),
			team(3, "The boom truck at work", "A COTELCO boom truck lifts a steel pole while linemen guide it"),
			team(1, "On the crossarms", "Two linemen work on the crossarms of a power line, seen from below"),
		],
	},
	{
		slug: "social-responsibility",
		name: "Social responsibility",
		note: "Meetings and outreach, February and March 2018",
		photos: [
			social(5, "Know your electric cooperative", "A speaker presents at the Electrification Awareness Symposium in Kabacan"),
			social(8, "Speaking up at the meeting", "A woman stands and speaks into a microphone at a meeting table"),
			social(4, "Electrification Awareness Symposium", "Participants listen in a hall decorated with flowers"),
			social(6, "Around the table", "A man stands to speak to people seated at a long table"),
			social(7, "Listening in", "People seated around a long table listen to a speaker"),
			social(3, "Signing up under the tents", "A crowd waits at a registration table under colourful tents", "right"),
			social(2, "With the advisory council", "A group stands in front of a banner of the COTELCO Multi-Sectoral Electrification Advisory Council"),
			social(1, "A full tent", "People gather under tents at an outreach event"),
		],
	},
	{
		slug: "agma-2018",
		name: "AGMA 2018",
		note: "36th Annual General Membership Assembly, July 8, 2018",
		photos: [
			agma(8, "A full house", "The assembly hall filled with member-consumers, seen from the stands"),
			agma(2, "A word to the members", "A man in a white shirt speaks into a microphone"),
			agma(1, "Drawing from the raffle drum", "A man reaches into a large green raffle drum"),
			agma(5, "The third prize", "Staff in pink shirts stand with a man behind a refrigerator marked third prize"),
			agma(12, "Before the crowd", "A group wearing medals poses in front of the filled stands", "bottom"),
			agma(16, "Addressing the assembly", "A man wearing a medal speaks into a microphone on stage"),
			agma(7, "Member-consumers fill the hall", "Rows of member-consumers on the floor and in the stands"),
			agma(19, "A plaque of appreciation", "Three men wearing medals, the one in the middle holding a plaque"),
			agma(4, "The team and the prizes", "Staff in pink shirts pose with two motorcycles"),
			agma(30, "Caught laughing", "Two women in assembly shirts laugh in their seats"),
			agma(18, "A duet on stage", "Two women sing on stage in front of a screen"),
			agma(25, "Center stage", "A young man in a checked shirt sings on stage"),
			agma(34, "Cheering from the seats", "A woman laughs and points towards the stage"),
			agma(20, "Recognized on stage", "A woman holds a plaque between two men"),
			agma(6, "Together on the floor", "A group in white shirts and medals stands in front of the filled stands"),
			agma(9, "The hall from above", "The crowd and the stage seen from the upper stands"),
			agma(15, "One for the record", "A group on stage around a man holding a plaque"),
			agma(23, "Singing for the hall", "A young man in a checked shirt sings beside a screen showing the crowd"),
			agma(31, "Enjoying the show", "Member-consumers laugh in their seats"),
			agma(10, "Row after row", "Member-consumers seated on the floor and in the stands of the hall"),
			agma(3, "Staff with the motorcycles", "Staff in pink shirts pose around two motorcycles with ribbons"),
			agma(14, "Presenting a plaque", "A group wearing medals on stage, a man in the middle holding a plaque", "bottom"),
			agma(29, "Sharing a laugh", "A woman laughs out loud among other member-consumers"),
			agma(40, "Waiting for a turn", "A man in a pink shirt holds a microphone beside two men in assembly shirts"),
			agma(33, "Members join in", "Two men dance on stage beside two people with microphones"),
			agma(36, "Front-row smiles", "Member-consumers smile from red chairs, the stands behind them"),
			agma(26, "Packed to the stands", "A crowd fills the floor and the upper stands of the hall"),
			agma(22, "A song on stage", "A young man in a checked shirt sings with one leg forward", "right"),
			agma(17, "A speech from the stage", "A man wearing a medal speaks in front of a screen"),
			agma(13, "All together", "A group wearing medals stands in front of the filled stands"),
			agma(21, "With thanks", "A woman holds a plaque between two men on stage"),
			agma(27, "Side by side on stage", "A woman and a man in pink shirts speak into microphones"),
			agma(39, "Everybody dances", "A row of people dances across the stage", "bottom"),
			agma(38, "Dance moves", "Five people in assembly shirts dance on stage"),
			agma(11, "The view from the head table", "The filled hall seen from behind the long table at the front", "bottom"),
		],
	},
];
