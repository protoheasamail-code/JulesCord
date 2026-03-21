const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime to report my current build progress.'),
    async execute(interaction) {
        try {
            // Because reading files can take a moment, defer the reply
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply("Uh-oh, I can't find my `AGENTS.md` file. Without my memory, I don't know what I'm doing. Help.");
                return;
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Discord embed description limit is 4096, so we truncate to ~3800 to be safe
            let description = agentsContent;
            if (description.length > 3800) {
                description = description.substring(0, 3800) + "\n\n... [Truncated due to my sheer amount of progress. The file is too big!]";
            }

            await interaction.editReply({
                embeds: [{
                    color: 0x00ff00,
                    title: 'Current Build Status (AGENTS.md)',
                    description: `\`\`\`markdown\n${description}\n\`\`\``,
                    footer: {
                        text: 'JulesCord — Autonomous Agent Status'
                    },
                    timestamp: new Date().toISOString()
                }]
            });
        } catch (error) {
            console.error('Error executing /status command:', error);
            const safeError = String(error).split(process.env.DISCORD_TOKEN).join('[REDACTED]');
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'I ran into an error reading my own mind (AGENTS.md).', ephemeral: true });
            } else {
                await interaction.editReply({ content: 'I ran into an error reading my own mind (AGENTS.md).', embeds: [] });
            }
        }
    },
};
