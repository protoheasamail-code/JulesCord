const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsMdPath)) {
                return await interaction.editReply('Whoops, I could not find my AGENTS.md file. Am I forgetting something?');
            }

            const content = fs.readFileSync(agentsMdPath, 'utf8');
            const truncatedContent = content.length > 1800 ? content.substring(0, 1800) + '... (truncated)' : content;

            await interaction.editReply(`Here's what I'm working on right now:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``);
        } catch (error) {
            let errorStr = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorStr = errorStr.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorStr = errorStr.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorStr);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
