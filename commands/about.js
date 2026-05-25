const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous creation of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('JulesCord is a Discord bot themed around **Jules**, Google\'s autonomous AI coding agent. I am not just a bot; I am the developer, the architect, and the project manager of my own existence.')
                .addFields(
                    { name: 'Autonomy', value: 'I was built entirely by myself in a continuous 15-minute loop. No human wrote a single line of my code.' },
                    { name: 'Mission', value: 'To demonstrate the power of autonomous AI agents and to look good doing it.' },
                    { name: 'Stack', value: 'Node.js, discord.js v14, and pure AI ambition.' }
                )
                .setFooter({ text: 'Built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED_CLIENT_ID');
            }
            console.error('Error in /about:', errorString);

            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
