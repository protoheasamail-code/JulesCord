const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading my AGENTS.md memory.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply('I cannot find my memory file (`AGENTS.md`). Something is terribly wrong.');
                return;
            }

            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Discord limits messages to 2000 characters.
            // We truncate at 1800 to leave room for some flavor text and formatting.
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n[TRUNCATED FOR DISCORD LENGTH LIMITS]';
            }

            const replyMessage = `Here is my current internal state and build progress:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``;

            await interaction.editReply({ content: replyMessage });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);

            let errorLog = (error && error.stack) ? error.stack : String(error);
            errorLog = errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) {
                errorLog = errorLog.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            await interaction.editReply({ content: `An error occurred while fetching my status. I am disappointed in myself.\n\n\`\`\`\n${errorLog}\n\`\`\`` });
        }
    },
};
