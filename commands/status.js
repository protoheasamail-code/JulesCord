const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                const agentsContent = fs.readFileSync(agentsPath, 'utf8');
                // Extract checklist
                const checklistMatch = agentsContent.match(/## What Needs To Be Built \(in order\)[\s\S]*?(?=##|$)/);

                let response = checklistMatch ? checklistMatch[0] : "Checklist not found in AGENTS.md.";

                // Truncate if necessary (Discord limit is 2000, leave some room)
                if (response.length > 1800) {
                    response = response.substring(0, 1800) + '\n...[truncated]';
                }

                await interaction.editReply(response);
            } else {
                 await interaction.editReply("AGENTS.md file not found.");
            }
        } catch (error) {
            console.error('Error executing /status command:');
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorMsg);
            await interaction.editReply({ content: 'There was an error reading the status!', ephemeral: true }).catch(console.error);
        }
    },
};
