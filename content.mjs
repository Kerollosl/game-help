// The words on every page. {app} becomes the game's name from config.json, so a rename never
// touches this file. Every privacy sentence describes what the game's code does: if a game starts
// storing or sending something new, change its text here and inside the game together.

const NOTHING_SENT =
  'There are no accounts, ads, analytics or tracking, and we don’t sell or share personal information.';

export const games = {
  arcade: {
    about: 'Coptic and Bible trivia, quick games and party games on one device.',
    supportBox: 'Settings, or the bottom of Trophies',
    short: `Playing {app} sends us nothing. Your progress stays on your device. ${NOTHING_SENT}`,
    privacy: [
      [
        'What stays on your device',
        'Your nickname, settings, progress and best scores, the questions and cards you’ve seen recently, the questions you missed, how hard your questions should be, and unfinished games that can be picked up again. Those include the names of everyone playing. For the party games, your choices and best scores are saved, but never drawings, unfinished rounds or names typed for the bluffing game.',
      ],
      [
        'Motion',
        'If you allow it, the forehead game reads how your phone is tilted during a round so you can tip it for Correct or Pass. The readings are used at that moment and never saved or sent. You can play with the buttons instead.',
      ],
      [
        'When you share a result',
        'The result goes only to the app or person you choose. It can include the winner’s name. A copy of the picture may stay in the app’s temporary files on your device.',
      ],
    ],
    remove: 'Delete the app and its saved data goes with it.',
    help: [
      ['There’s no sound', 'Sound starts off. Turn it on in Settings, then check your volume and silent mode. The pass-the-phone game has its own switch, Beeps and buzzer, on its start page.'],
      [
        'Tilting doesn’t work',
        'Check that Tilt to answer is on when you open the forehead game, and allow motion if your phone asks. Hold the phone sideways at your forehead with the screen facing your friends, tip it toward the floor for Correct and toward the ceiling to Pass, then come back upright. You can always tap Correct and Pass instead.',
      ],
      ['I left in the middle of a game', 'Open the app again. Trivia and the question board pick up where you left off. Party game rounds end when you leave them.'],
      [
        'It says my game isn’t being saved',
        'Your device is out of space or is blocking storage. Free up some space and reopen the game. You can keep playing, but that game may be lost when you close the app.',
      ],
      ['My progress is gone', 'Progress lives only on your device. We don’t have a copy, so we can’t bring it back after the app is deleted.'],
      ['A question or card looks wrong', 'Tell us which one and what it should say. A source helps a lot.'],
    ],
  },

  village: {
    about: 'A party game of secret roles, for one phone or everyone’s.',
    supportBox: 'Settings',
    short: `Playing {app} needs no internet and sends us nothing. ${NOTHING_SENT}`,
    privacy: [
      [
        'What stays on your phone',
        'Your name, character and settings, the names and characters from your last one-phone table, unfinished games, your place at a nearby table, and your last 20 finished games with their players’ names, roles and choices. Saved games are encrypted with a key that stays on your phone.',
      ],
      [
        'What other players see',
        'Players in your room see your name, your character, and whether you’re ready and connected. The app keeps roles secret during the game, except where the rules reveal them. When the game ends, everyone sees every role and choice, and each player’s phone keeps that game in its history.',
      ],
      [
        'When everyone uses their own phone',
        'Phones talk to the host’s phone over Wi-Fi or Bluetooth, not over the internet, and game messages are encrypted. The host’s phone and one backup phone hold every role, though the app never shows them early. A phone that drops out may keep its last copy. Nearby devices can see the room code. When a phone starts to join, it and the host’s phone see each other’s player name before anyone approves.',
      ],
      [
        'Permissions',
        'The camera is used only to scan a table’s QR code, and no pictures are kept. Bluetooth and local network are used only to find and connect nearby phones. Android 11 and older ask for location before allowing Bluetooth searches, but the app doesn’t read where you are.',
      ],
      [
        'When you share something',
        'An invitation, result or connection report goes only to the app or person you choose. The report has app, phone and connection details, but no names or roles.',
      ],
    ],
    remove:
      'Game nights has a button that clears finished games, and the × next to a saved game forgets it. Deleting the app removes the rest. An iPhone may keep a few random keys in its keychain; they hold no name and no game. Games already saved on other players’ phones stay there.',
    help: [
      [
        'I can’t find my friend’s table',
        'Put both phones on the same Wi-Fi or hotspot and keep the game open on both. On iPhone, open the Settings app, find {app}, and check that Local Network is on. Guest Wi-Fi often blocks phones from seeing each other, so a hotspot is a good backup.',
      ],
      ['Joining over Bluetooth', 'Bluetooth tables hold up to 4 players. Turn on Bluetooth on every phone, and turn on “Bluetooth too” when you look for a table.'],
      ['The camera won’t scan the code', 'Allow the camera for {app} in your phone’s Settings app, or type the room code instead.'],
      ['Someone dropped out', 'Have them reopen the game on the same Wi-Fi and tap Rejoin your table.'],
      ['I can’t take a screenshot', 'That’s on purpose. Screenshots are blocked during a live game so roles stay secret.'],
    ],
  },
};
