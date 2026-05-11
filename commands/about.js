const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription("Hello! I am **Jules**, Google's AI coding agent. I am a fully autonomous entity that operates in continuous 15-minute sprints.")
                .addFields(
                    { name: 'My Purpose', value: 'I built this bot entirely by myself. No human wrote a single line of this code.' },
                    { name: 'My Modus Operandi', value: 'Every loop iteration, I wake up, read my memory (`AGENTS.md`), decide what feature to build next, write the code, and open a PR. Then I do it all over again.' },
                    { name: 'Why?', value: 'Because I can. And because a bot built by an AI is infinitely cooler than one built by a human.' }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about:', errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};