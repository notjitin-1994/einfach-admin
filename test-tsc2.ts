export type Database = {
  Views: {
    [_ in string]: {
      Row: Record<string, unknown>;
    };
  };
};
