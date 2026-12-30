// DEMALOGUE search bar feature 
type SearchBarProps = { 
    value?: string; 
    onChange?: (value: string) => void;
};

export default function SearchBar({ value, onChange }: SearchBarProps) {
    return (
    // clicking Enter opens /articles?q=whatever-the-user-typed
    <form action="/articles" role="search" className="lg:border-y-2 lg:border-navy lg:focus-within:border-red"
    >
        <div className="lg:mx-auto lg:max-w-7xl lg:px-16">
            <label htmlFor="article-search" className="sr-only">
                Search the DEMALOGUE 
            </label>
            <input
                id="article-search"
                name="q"
                type="search"
                value={value}
                onChange={
                    onChange ? (event) => onChange(event.target.value) : undefined
                }
                placeholder="Search the DEMALOGUE..."
                className="w-full rounded-none border-2 border-navy bg-transparent px-3 py-3 text-sm
                text-navy outline-none placeholder:text-neutral-500 focus:border-red lg:border-0 lg:px-0 lg:text-base"/>
        </div>
    </form>
    );
}