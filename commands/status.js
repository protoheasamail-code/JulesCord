const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');
                // Truncate to 1800 characters to avoid Discord message length limits
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '... [Truncated. My brilliance is too vast for this chat.]';
                }
                await interaction.editReply(`Here is my current state, directly from my memory banks:\n\n\`\`\`markdown\n${content}\n\`\`\``);
            } else {
                await interaction.editReply("It seems I don't have an AGENTS.md file right now. Am I a blank slate?");
            }
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`[Error in /status] ${errorMsg}`);
            await interaction.editReply({ content: 'I encountered an error trying to read my status. Even I have bugs sometimes.', ephemeral: true }).catch(console.error);
        }
    },
};
