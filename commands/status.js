const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by dynamically reading AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                const agentsContent = fs.readFileSync(agentsPath, 'utf8');
                let truncatedContent = agentsContent.substring(0, 1800);
                if (agentsContent.length > 1800) {
                    truncatedContent += '\n...[TRUNCATED]';
                }
                await interaction.editReply(`Here's my current progress:\n\`\`\`markdown\n${truncatedContent}\n\`\`\``);
            } else {
                 await interaction.editReply("Could not find AGENTS.md.");
            }
        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorString);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'There was an error executing this command!', ephemeral: true });
            } else {
                await interaction.editReply({ content: 'There was an error executing this command!'});
            }
        }
    },
};
