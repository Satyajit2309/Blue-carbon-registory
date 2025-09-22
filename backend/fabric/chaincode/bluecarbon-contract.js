'use strict';

const { Contract } = require('fabric-contract-api');

class BlueCarbonContract extends Contract {
    async initLedger(ctx) {
        console.log('Ledger initialized');
    }

    async registerProject(ctx, projectId, name, location, owner) {
        const project = {
            projectId,
            name,
            location,
            owner,
            sequestrationData: [],
            creditsIssued: 0,
            docType: 'project'
        };
        await ctx.stub.putState(projectId, Buffer.from(JSON.stringify(project)));
        return JSON.stringify(project);
    }

    async submitSequestrationData(ctx, projectId, dataId, co2Amount, date) {
        const projectBytes = await ctx.stub.getState(projectId);
        if (!projectBytes || projectBytes.length === 0) {
            throw new Error(`Project ${projectId} does not exist`);
        }
        const project = JSON.parse(projectBytes.toString());
        project.sequestrationData.push({ dataId, co2Amount, date });
        await ctx.stub.putState(projectId, Buffer.from(JSON.stringify(project)));
        return JSON.stringify(project);
    }

    async issueCredits(ctx, projectId, credits) {
        const projectBytes = await ctx.stub.getState(projectId);
        if (!projectBytes || projectBytes.length === 0) {
            throw new Error(`Project ${projectId} does not exist`);
        }
        const project = JSON.parse(projectBytes.toString());
        project.creditsIssued += parseInt(credits);
        await ctx.stub.putState(projectId, Buffer.from(JSON.stringify(project)));
        return JSON.stringify(project);
    }

    async queryProject(ctx, projectId) {
        const projectBytes = await ctx.stub.getState(projectId);
        if (!projectBytes || projectBytes.length === 0) {
            throw new Error(`Project ${projectId} does not exist`);
        }
        return projectBytes.toString();
    }

    async queryAllProjects(ctx) {
        const iterator = await ctx.stub.getStateByRange('', '');
        const allResults = [];
        let res = await iterator.next();
        while (!res.done) {
            const strValue = res.value.value.toString('utf8');
            let record;
            try {
                record = JSON.parse(strValue);
            } catch (err) {
                record = strValue;
            }
            allResults.push(record);
            res = await iterator.next();
        }
        return JSON.stringify(allResults);
    }
}

module.exports = BlueCarbonContract;
