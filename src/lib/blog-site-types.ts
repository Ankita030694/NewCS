// The settings each site gives to the shared blog system.
export interface SitePage {
    url: string; // site path, e.g. /blog/some-post
    title: string;
}

/** Used by the post page, the admin form and the generator. Values are in blog-site.ts. */
export interface BlogSite {
    name: string;
    domain: string; // without www, e.g. example.com
    blogPath: string; // e.g. /blog
    outsideRel: string; // rel of links that leave the site
    disclaimer: string; // small print under every post
    cta: {
        label: string;
        title: string;
        sideTitle: string;
        text: string;
        button: string;
        href: string;
        second: { label: string; href: string };
    };
    theme: { page: string; dark: string; accent: string; accentDark: string; accentText: string; tint: string; line: string };
    infographic: { page: string; header: string; headerText: string; accent: string; accentText: string; accentDark: string; ink: string; body: string; card: string; line: string };
    coverSize: { width: number; height: number };
    authors: string[]; // the first one is the default
    topicHint: string; // second line of the help text in the topic box
}

/** Used by the generator only, so it never reaches the browser. Values are in blog-writer.ts. */
export interface BlogWriter {
    about: string; // "<name>, <what the company does>"
    reader: string; // who reads the blog and what they want
    ending: string; // what the last paragraph does
    rules: string[]; // facts and limits that only apply to this site
    researchNotes: string[]; // extra instructions for the research step
    officialSites: Record<string, string>; // government sites a reader may always be sent to
    alwaysLink: string[]; // paths of the service pages offered for every topic
    servicePages: SitePage[];
    title: { max: number };
    metaTitle: { min: number; max: number; note: string };
    metaDescription: { min: number; max: number };
    maxOutsidePages?: number; // most outside pages one article may link to
    /** Topics that belong elsewhere. `block` refuses them, otherwise the editor gets a warning. */
    topicGuard?: { pattern: RegExp; message: string; block: boolean };
    cover: {
        look: string; // colours and materials
        layouts: Record<string, string>;
        accent: string; // colour name of the highlighted headline words
        strip: string; // the caption strip at the bottom
        people: string; // who may be in the photo
        examples: string;
        avoid: string;
    };
}
