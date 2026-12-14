// Workers LISTEN on p4_jobs: a committed insert into domain_events wakes them at once instead of
// waiting for the next idle poll. A statement trigger sends one signal per INSERT statement, and
// NOTIFY inside a transaction is only delivered on commit.
module.exports = {
  async up(q) {
    await q.sequelize.transaction(async (transaction) => {
      await q.sequelize.query(
        `CREATE OR REPLACE FUNCTION p4_notify_jobs() RETURNS trigger AS $$
         BEGIN
           PERFORM pg_notify('p4_jobs', '');
           RETURN NULL;
         END;
         $$ LANGUAGE plpgsql`,
        { transaction },
      );
      await q.sequelize.query(
        `CREATE TRIGGER domain_events_notify_jobs
         AFTER INSERT ON domain_events
         FOR EACH STATEMENT EXECUTE FUNCTION p4_notify_jobs()`,
        { transaction },
      );
      // The claim skips aggregates that already have a running event.
      await q.addIndex('domain_events', ['aggregate_type', 'aggregate_id'], {
        name: 'domain_events_processing_aggregate',
        where: { status: 'processing' },
        transaction,
      });
    });
  },
  async down(q) {
    await q.sequelize.transaction(async (transaction) => {
      await q.removeIndex('domain_events', 'domain_events_processing_aggregate', { transaction });
      await q.sequelize.query('DROP TRIGGER IF EXISTS domain_events_notify_jobs ON domain_events', {
        transaction,
      });
      await q.sequelize.query('DROP FUNCTION IF EXISTS p4_notify_jobs()', { transaction });
    });
  },
};
