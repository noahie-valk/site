// js/fs.js
export const FS = {
  "/": ["projects", "contacts", "about", "blogroll",],
  "/projects": ["blog.txt", "link-log.txt", "somnia.txt",],
  "/contacts": ["email.txt", "discord.txt", "github.txt"],
  "/about": ["bio.txt", "uses.txt", "reading.txt", "colophon.txt", "my-politics.txt"],
  "/blogroll": ["mtk.txt", "didntask.txt"],
  "/projects/blog.txt": "My blogging projects.|I write mostly diary entries, short stories, and essays.|Type 'go to blog' to go there.",
  "/projects/link-log.txt": "My Link Log.|I post different links I find every week.|Type 'go to link log' to go there.",
  "/projects/somnia.txt": "A serialized novel (unfinished).|Type 'go to somnia' to go there.",
  "/contacts/email.txt": "Email me at noahie@fastmail.com|Send me a message! I'd love to hear from you.",
  "/contacts/discord.txt": "My Discord handle is nvalk1.|I spend way too much time on here.",
  "/contacts/github.txt": "I keep a backup of my Zola stuff on here. Free backup storage, yay!|Type 'go to github' to go there.",
  "/about/bio.txt": "I'm a writer.|My name is pronounced No-e.|I like reading and enjoy cycling.|I play the saxophone.|I'm a Christian, and a catechumen in the Orthodox Catholic Church.|I have Bipolar I Disorder with psychotic features.|I try to treat others the way I want to be treated.|I pray for mercy every day.",
  "/about/uses.txt": "I use an Acer Nitro V15-51 laptop.|OS is Linux Mint XFCE Edition.|Shell is zsh.|Terminal emulator is Kitty.|Text editor is Micro.|Browser is Ungoogled Chromium.|I use a Google Pixel 6A with GrapheneOS.|Supplement stack is lion's mane, ashwagandha, bacopa monnieri, fish oils, vitamin D, and a multivitamin.|I use pocket notebooks.|I use a purse (don't call it a man purse, we're taking it back).|I use sensory toys.",
  "/about/reading.txt": "Most of the stuff I read these days is from my RSS feed, but I read big boy books too.|In the Rogue Blood by James Carlos Blake|Tropicalia by Harold Rogers",
  "/about/colophon.txt": "Site is hosted on Neocities|Writing projects are generated with Zola|DNS is managed by Namecheap",
  "/about/my-politics.txt": "Trust your government, but hold them accountable where you can.|God put them in charge of you for a reason.|Money has no owners, only spenders.|Poverty is awesome.|It makes you take stock of what you really have.|Freedom can only be found inward.",
  "/blogroll/mtk.txt": "Makes Black Fog Zine.|Has a personal blog to show off photography and short poems.|Type 'go to mtk' to go there.",
  "/blogroll/didntask.txt": "Fellow prolific writer.|Funny Christian futurism.|Type 'go to didntask' to go there."
};

export function isDir(path) {
  return Array.isArray(FS[path]);
}

export function isFile(path) {
  return typeof FS[path] === "string";
}

export function list(path) {
  return isDir(path) ? FS[path] : null;
}

export function read(path) {
    const content = FS[path];
    if (isFile(path) && path.endsWith('.txt')) {
        return content.split('|');
    }
    return content;
}
