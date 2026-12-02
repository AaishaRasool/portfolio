type TechnologyListProps = {
  items: string[];
  /** `tags` renders header badges; `list` renders the aside card rows. */
  variant?: 'tags' | 'list';
};

/** Technologies actually used, displayed as badges or as a card list. */
export function TechnologyList({ items, variant = 'tags' }: TechnologyListProps) {
  if (variant === 'list') {
    return (
      <ul className="meta-card__list">
        {items.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="tag-list tag-list--lg">
      {items.map((technology) => (
        <li key={technology} className="tag">
          {technology}
        </li>
      ))}
    </ul>
  );
}
