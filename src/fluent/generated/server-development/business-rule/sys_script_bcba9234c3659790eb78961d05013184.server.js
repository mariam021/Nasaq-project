(function executeRule(current, previous /*null when async*/) {
    var reqId = current.getValue('request');
    var entId = current.getValue('entity');
    var round = current.getValue('approval_round');

    if (!reqId || !entId || gs.nil(round)) {
        return;
    }

    var gr = new GlideRecord('x_2226902_nasaq_request_approval');
    gr.addQuery('request', reqId);
    gr.addQuery('entity', entId);
    gr.addQuery('approval_round', round);
    if (!current.isNewRecord()) {
        gr.addQuery('sys_id', '!=', current.getUniqueValue());
    }
    gr.setLimit(1);
    gr.query();

    if (gr.next()) {
        gs.addErrorMessage(
            'An approval record already exists for this Excavation Request, Approving Entity, and Approval Round (' + round + ').'
        );
        current.setAbortAction(true);
    }
})(current, previous);