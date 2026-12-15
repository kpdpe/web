# Compact staff organization summary

The dashboard requests one aggregate contact response after resolving the existing
organization profile and timezone. It receives daily counts and five recent names,
not thousands of contact records. Switching reporting periods recalculates locally;
switching organizations clears and cancels prior requests. Missing or malformed
summary data is unavailable, never zero.

Financial rows retain the existing report contract but exclude explicit transaction
runways other than the active environment. Organization account runway alone was
insufficient because DEV payments exist under production organization IDs.

The financial $0 issue also required repairing the staging loader: a successful
December 1 production donation existed in DynamoDB/staging but not the reporting
table. Its actual supporter coverage is zero; Fees Saved must remain zero for that
payment even after donation volume and effective transaction cost are corrected.

This is a justified targeted extension of the existing dashboard data contract.
No UI redesign, route change, new authorization model, or state framework is added.
