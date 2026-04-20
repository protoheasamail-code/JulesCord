const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Reports on what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return interaction.editReply('I seem to have misplaced my brain. `AGENTS.md` is missing.');
            }

            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Discord has a 2000 character limit, let's play it safe
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n... [Truncated for brevity, I have a lot going on!]';
            }

            await interaction.editReply(`Here is my current internal state (AGENTS.md):\n\n\`\`\`md\n${agentsContent}\n\`\`\``);
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error('Error executing /task:', errorMsg);

            await interaction.editReply({ content: 'There was an error while executing this command!' }).catch(() => {});
        }
    },
};
