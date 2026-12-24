# Expected coverage: Data / platform / infrastructure

Load after Q5 is answered. Use this list as the starting point and extend it with your reasoning for this feature (SKILL.md, Mode A, Step 2).


**Backwards compatibility**
- [ ] Breaking changes are identified and flagged
- [ ] Migration path for consumers of deprecated interfaces
- [ ] Versioning strategy stated

**Data integrity**
- [ ] Data validation at ingestion is defined
- [ ] Handling for malformed, duplicate, or late-arriving data
- [ ] Schema migration: forward and backward compatibility

**Failure handling**
- [ ] Pipeline failure: detection, alerting, replay behaviour
- [ ] Partial failure: what data is safe to use, what is not
- [ ] SLA and recovery time objective (RTO) stated

**Operational**
- [ ] Monitoring and alerting requirements stated
- [ ] On-call runbook requirements identified
- [ ] Rollback mechanism exists and is tested
