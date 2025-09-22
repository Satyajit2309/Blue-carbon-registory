const express = require('express');
const router = express.Router();
const { getContract } = require('../fabric/gateway');

router.post('/projects', async (req, res) => {
    try {
        const { projectId, name, location, owner } = req.body;
        const contract = await getContract();
        const result = await contract.submitTransaction('registerProject', projectId, name, location, owner);
        res.json(JSON.parse(result.toString()));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/projects', async (req, res) => {
    try {
        const contract = await getContract();
        const result = await contract.evaluateTransaction('queryAllProjects');
        res.json(JSON.parse(result.toString()));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/projects/:id/data', async (req, res) => {
    try {
        const { dataId, co2Amount, date } = req.body;
        const contract = await getContract();
        const result = await contract.submitTransaction('submitSequestrationData', req.params.id, dataId, co2Amount, date);
        res.json(JSON.parse(result.toString()));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/projects/:id/issueCredits', async (req, res) => {
    try {
        const { credits } = req.body;
        const contract = await getContract();
        const result = await contract.submitTransaction('issueCredits', req.params.id, credits);
        res.json(JSON.parse(result.toString()));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
