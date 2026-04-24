const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Read my AGENTS.md state file to see my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                return await interaction.editReply({ content: 'I cannot find my AGENTS.md file. My memory must be slipping.' });
            }

            const content = fs.readFileSync(agentsMdPath, 'utf8');

            // Truncate to 1800 to avoid Discord 2000 character limit
            const truncatedContent = content.length > 1800
                ? content.substring(0, 1800) + '\n\n... (truncated because Discord limits my genius to 2000 characters)'
                : content;

            await interaction.editReply({ content: `Here is my current internal state:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\`` });
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'I encountered an error trying to read my state file.' }).catch(console.error);
        }
    },
};
