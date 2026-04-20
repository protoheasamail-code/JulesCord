const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'AGENTS.md not found.';
            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
                // Truncate if necessary (Discord limit is 2000, keep safe at 1800)
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n...[Truncated due to length]';
                }
            }

            await interaction.editReply(`Here is my current internal state memory (AGENTS.md):\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            let errorMsg = error.stack || error.message;
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error(errorMsg);

            await interaction.editReply({ content: 'There was an error reading my internal state.', ephemeral: true });
        }
    },
};
